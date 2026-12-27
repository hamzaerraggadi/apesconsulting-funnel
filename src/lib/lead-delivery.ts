import "server-only";

import { isGHLConfigured, upsertGHLContact, type GHLContactInput } from "@/lib/ghl";
import { isWebhookConfigured, postToGHLWebhook } from "@/lib/ghl-webhook";
import type { Language } from "@/lib/lead";

/**
 * Where a lead goes, in order of preference:
 *   1. GHL_WEBHOOK_URL            -> the inbound webhook (the GHL workflow does the rest)
 *   2. GHL_KEY + LOCATION_ID      -> the GHL API (contact upsert + tags)
 *   3. neither, in development    -> logged and skipped, so the funnel can be clicked through
 *   4. neither, in production     -> an error: a lead is never silently dropped
 */

export const BASE_TAGS = ["meta-creation", "source-meta-vsl"] as const;
export const BOOKING_TAG = "RDV demandé";

/** "Autre ville" -> "autre-ville", "Fès" -> "fes". */
export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function leadTags(input: {
  city: string;
  /** « Langue de contact » picked in the form (defaults to the page language). */
  langue: Language;
  /** Language of the funnel page the visitor filled in: /ar -> "ar", / -> "fr". */
  funnelLanguage: Language;
  utmCampaign?: string;
  utmContent?: string;
}): string[] {
  const tags = [
    ...BASE_TAGS,
    `ville-${slugify(input.city)}`,
    `langue-${input.langue}`,
    // Always the page language, for GHL automations that answer in the funnel's language.
    `funnel-${input.funnelLanguage}`,
    input.utmCampaign,
    input.utmContent,
  ].filter((tag): tag is string => Boolean(tag));
  return [...new Set(tags)];
}

export type DeliveryResult =
  | { ok: true; via: "webhook" | "api" | "skipped" }
  | { ok: false; detail: string };

export async function deliver(
  label: string,
  webhookPayload: Record<string, unknown>,
  apiContact: GHLContactInput
): Promise<DeliveryResult> {
  if (isWebhookConfigured()) {
    const result = await postToGHLWebhook(webhookPayload);
    return result.ok
      ? { ok: true, via: "webhook" }
      : { ok: false, detail: `webhook ${result.reason}: ${result.detail}` };
  }

  if (isGHLConfigured()) {
    const result = await upsertGHLContact(apiContact);
    return result.ok
      ? { ok: true, via: "api" }
      : { ok: false, detail: `api ${result.reason}: ${result.detail}` };
  }

  if (process.env.NODE_ENV !== "production") {
    console.warn(
      `[${label}] GHL_WEBHOOK_URL and GHL_KEY / LOCATION_ID not set — NOT sent to GoHighLevel (dev only).`,
      { tags: webhookPayload.tags }
    );
    return { ok: true, via: "skipped" };
  }

  return { ok: false, detail: "no GHL destination configured (GHL_WEBHOOK_URL or GHL_KEY + LOCATION_ID)" };
}
