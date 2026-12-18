import "server-only";

/**
 * GoHighLevel inbound webhook — the primary way leads reach GHL.
 *
 * GHL_WEBHOOK_URL is the "Inbound Webhook" trigger URL of the APES workflow.
 * It is a secret (anyone holding it can create contacts), so it is read here,
 * server-side only, and never prefixed with NEXT_PUBLIC_.
 */

export type WebhookResult =
  | { ok: true }
  | { ok: false; reason: "rejected" | "network"; detail: string };

export function isWebhookConfigured(): boolean {
  return Boolean(process.env.GHL_WEBHOOK_URL);
}

/** POST one JSON payload to the webhook. Never throws. */
export async function postToGHLWebhook(payload: Record<string, unknown>): Promise<WebhookResult> {
  const url = process.env.GHL_WEBHOOK_URL || "";
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      // A stuck webhook must not leave the visitor staring at a spinner.
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      const text = await response.text().catch(() => "");
      return { ok: false, reason: "rejected", detail: `${response.status}: ${text.slice(0, 300)}` };
    }
    return { ok: true };
  } catch (error: unknown) {
    return {
      ok: false,
      reason: "network",
      detail: error instanceof Error ? error.message : String(error),
    };
  }
}
