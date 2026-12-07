import { NextResponse } from "next/server";
import { deliverLead } from "@/lib/deliver";
import { fieldErrors, leadSchema } from "@/lib/lead-schema";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 10_000;
const MIN_FILL_MS = 1500;
const RATE = { limit: 5, windowMs: 10 * 60 * 1000 };

type ErrorCode =
  | "unsupportedMediaType"
  | "forbidden"
  | "tooLarge"
  | "badJson"
  | "validation"
  | "rateLimited"
  | "tooFast"
  | "delivery";

function fail(status: number, code: ErrorCode, extra: Record<string, unknown> = {}, headers?: HeadersInit) {
  return NextResponse.json({ ok: false, code, ...extra }, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: Request) {
  if (!(req.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) {
    return fail(415, "unsupportedMediaType");
  }

  // Browsers always send Origin on cross-site POSTs; reject if it is not us.
  const origin = req.headers.get("origin");
  if (origin) {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      /* invalid origin falls through to rejection */
    }
    if (!host || originHost !== host) return fail(403, "forbidden");
  }

  const limited = rateLimit(`lead:${clientIp(req)}`, RATE);
  if (!limited.ok) {
    return fail(429, "rateLimited", {}, { "Retry-After": String(limited.retryAfterSec) });
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return fail(413, "tooLarge");

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return fail(400, "badJson");
  }

  const parsed = leadSchema.safeParse(json);
  if (!parsed.success) return fail(422, "validation", { fields: fieldErrors(parsed.error) });
  const lead = parsed.data;

  // Bots fill every field. Pretend it worked so they do not adapt.
  if (lead.website) {
    return NextResponse.json({ ok: true, id: "ignored" }, { headers: { "Cache-Control": "no-store" } });
  }
  if (lead.startedAt && Date.now() - lead.startedAt < MIN_FILL_MS) return fail(429, "tooFast");

  const result = await deliverLead(lead);
  if (result.failed && result.channels.length === 0) {
    console.error("[lead] all delivery channels failed", result.id);
    return fail(502, "delivery");
  }
  if (result.failed) console.warn("[lead] one delivery channel failed", result.id, result.channels);

  return NextResponse.json({ ok: true, id: result.id }, { headers: { "Cache-Control": "no-store" } });
}

export function GET() {
  return new NextResponse(null, { status: 405, headers: { Allow: "POST" } });
}
