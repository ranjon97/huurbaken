import { randomUUID } from "node:crypto";
import type { Lead } from "./lead-schema";

export type DeliveryResult = {
  id: string;
  /** Channels that accepted the lead. Empty means only the server log has it. */
  channels: ("email" | "webhook")[];
  /** True when at least one configured channel failed. */
  failed: boolean;
};

const esc = (s: string) => s.replace(/[\r\n]+/g, " ");

function toText(id: string, lead: Lead): string {
  return [
    `New Huurbaken lead (${id})`,
    "",
    `Name: ${esc(lead.name)}`,
    `Email: ${esc(lead.email)}`,
    `Phone: ${esc(lead.phone) || "-"}`,
    `Address: ${esc(lead.postcode)} ${esc(lead.houseNumber)}`,
    `Property type: ${lead.propertyType}`,
    `Language: ${lead.locale}`,
    "",
    "Message:",
    lead.message || "-",
  ].join("\n");
}

async function sendEmail(id: string, lead: Lead): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  const from = process.env.LEAD_FROM_EMAIL;
  if (!key || !to || !from) return true; // not configured: nothing to fail
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: lead.email,
      subject: `New lead ${lead.postcode} ${lead.houseNumber} (${id.slice(0, 8)})`,
      text: toText(id, lead), // plain text only: no HTML injection surface
    }),
    signal: AbortSignal.timeout(8000),
  });
  return res.ok;
}

async function sendWebhook(id: string, lead: Lead): Promise<boolean> {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return true;
  const { website: _website, startedAt: _startedAt, ...payload } = lead;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, receivedAt: new Date().toISOString(), ...payload }),
    signal: AbortSignal.timeout(8000),
  });
  return res.ok;
}

export async function deliverLead(lead: Lead): Promise<DeliveryResult> {
  const id = randomUUID();
  const channels: DeliveryResult["channels"] = [];
  let failed = false;

  const emailConfigured = !!(process.env.RESEND_API_KEY && process.env.LEAD_TO_EMAIL && process.env.LEAD_FROM_EMAIL);
  const webhookConfigured = !!process.env.LEAD_WEBHOOK_URL;

  if (emailConfigured) {
    try {
      (await sendEmail(id, lead)) ? channels.push("email") : (failed = true);
    } catch {
      failed = true;
    }
  }
  if (webhookConfigured) {
    try {
      (await sendWebhook(id, lead)) ? channels.push("webhook") : (failed = true);
    } catch {
      failed = true;
    }
  }

  if (!emailConfigured && !webhookConfigured) {
    // Demo mode: no sink configured. Log so the lead is not silently lost.
    // This is test data only; configure a channel before using real data.
    console.info("[lead:demo-sink]", JSON.stringify({ id, ...lead, website: undefined, startedAt: undefined }));
  }

  return { id, channels, failed };
}
