import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST, GET } from "@/app/api/lead/route";
import { resetRateLimits } from "@/lib/rate-limit";

const good = {
  name: "Jan de Vries",
  email: "jan@example.nl",
  postcode: "1011 AB",
  houseNumber: "12",
  locale: "nl",
  consent: true,
};

function req(body: unknown, headers: Record<string, string> = {}, raw?: string) {
  return new Request("http://localhost:3000/api/lead", {
    method: "POST",
    headers: { "content-type": "application/json", host: "localhost:3000", "x-forwarded-for": "203.0.113.7", ...headers },
    body: raw ?? JSON.stringify(body),
  });
}

beforeEach(() => {
  resetRateLimits();
  delete process.env.RESEND_API_KEY;
  delete process.env.LEAD_WEBHOOK_URL;
  delete process.env.LEAD_TO_EMAIL;
  delete process.env.LEAD_FROM_EMAIL;
  vi.spyOn(console, "info").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

describe("POST /api/lead", () => {
  it("accepts a valid lead (demo sink logs it) and returns an id", async () => {
    const res = await POST(req(good));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.id).toMatch(/^[0-9a-f-]{36}$/);
    expect(console.info).toHaveBeenCalledOnce();
  });

  it("returns field-level error codes for invalid input", async () => {
    const res = await POST(req({ ...good, postcode: "nope", email: "x", consent: false }));
    expect(res.status).toBe(422);
    const json = await res.json();
    expect(json.code).toBe("validation");
    expect(json.fields).toMatchObject({ postcode: "postcode", email: "email", consent: "consent" });
  });

  it("rejects non-JSON content types and malformed or oversized bodies", async () => {
    expect((await POST(req(good, { "content-type": "text/plain" }))).status).toBe(415);
    expect((await POST(req(null, {}, "{not json"))).status).toBe(400);
    expect((await POST(req(null, {}, JSON.stringify({ ...good, message: "x".repeat(20000) })))).status).toBe(413);
  });

  it("rejects cross-origin browser posts but allows same-origin and header-less clients", async () => {
    expect((await POST(req(good, { origin: "https://evil.example" }))).status).toBe(403);
    expect((await POST(req(good, { origin: "not a url" }))).status).toBe(403);
    expect((await POST(req(good, { origin: "http://localhost:3000" }))).status).toBe(200);
  });

  it("silently drops honeypot submissions without delivering", async () => {
    const res = await POST(req({ ...good, website: "http://spam.example" }));
    expect(res.status).toBe(200);
    expect((await res.json()).id).toBe("ignored");
    expect(console.info).not.toHaveBeenCalled();
  });

  it("rejects submissions faster than a human could fill the form", async () => {
    const res = await POST(req({ ...good, startedAt: Date.now() - 100 }));
    expect(res.status).toBe(429);
    expect((await res.json()).code).toBe("tooFast");
    expect((await POST(req({ ...good, startedAt: Date.now() - 20_000 }))).status).toBe(200);
  });

  it("rate limits per IP and sets Retry-After", async () => {
    for (let i = 0; i < 5; i++) expect((await POST(req(good))).status).toBe(200);
    const blocked = await POST(req(good));
    expect(blocked.status).toBe(429);
    expect(Number(blocked.headers.get("retry-after"))).toBeGreaterThan(0);
    // another IP is unaffected
    expect((await POST(req(good, { "x-forwarded-for": "198.51.100.9" }))).status).toBe(200);
  });

  it("delivers to a webhook and strips bot-detection fields", async () => {
    process.env.LEAD_WEBHOOK_URL = "https://hooks.example/lead";
    const fetchMock = vi.fn().mockResolvedValue(new Response("ok", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const res = await POST(req({ ...good, startedAt: Date.now() - 10_000 }));
    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledOnce();
    const sent = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(sent.email).toBe("jan@example.nl");
    expect(sent).not.toHaveProperty("website");
    expect(sent).not.toHaveProperty("startedAt");
    vi.unstubAllGlobals();
  });

  it("returns 502 (not a fake success) when every configured channel fails", async () => {
    process.env.LEAD_WEBHOOK_URL = "https://hooks.example/lead";
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("nope", { status: 500 })));
    const res = await POST(req(good));
    expect(res.status).toBe(502);
    expect((await res.json()).code).toBe("delivery");
    vi.unstubAllGlobals();
  });

  it("still succeeds when one of two channels fails", async () => {
    process.env.LEAD_WEBHOOK_URL = "https://hooks.example/lead";
    process.env.RESEND_API_KEY = "k";
    process.env.LEAD_TO_EMAIL = "to@example.com";
    process.env.LEAD_FROM_EMAIL = "from@example.com";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockImplementation(async (url: string) => (url.includes("resend") ? new Response("{}", { status: 200 }) : new Response("x", { status: 500 }))),
    );
    expect((await POST(req(good))).status).toBe(200);
    vi.unstubAllGlobals();
  });

  it("sends email as plain text with newlines stripped from user fields", async () => {
    process.env.RESEND_API_KEY = "k";
    process.env.LEAD_TO_EMAIL = "to@example.com";
    process.env.LEAD_FROM_EMAIL = "from@example.com";
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    await POST(req({ ...good, name: "Jan<script>alert(1)</script>" }));
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body).toHaveProperty("text");
    expect(body).not.toHaveProperty("html");
    expect(body.reply_to).toBe("jan@example.nl");
    vi.unstubAllGlobals();
  });

  it("GET is not allowed", () => {
    expect(GET().status).toBe(405);
  });
});
