'use server';

import { BOOKING_TAG, deliver, leadTags } from "@/lib/lead-delivery";
import {
  ATTRIBUTION_KEYS,
  isCity,
  isLanguage,
  type Attribution,
  type BookingInput,
  type BookingResult,
  type LeadInput,
  type LeadResult,
} from "@/lib/lead";
import { normalizePhone } from "@/lib/phone";
import { isSubmissionId, sendOnce } from "@/lib/send-once";

/*
 * The two calls the funnel makes to GoHighLevel. Both run on the server, so
 * GHL_WEBHOOK_URL / GHL_KEY never reach the browser. Both return error codes,
 * not text: the client shows them in the visitor's language.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Trim, drop control characters and cap the length of a URL-supplied value. */
function clean(value: unknown, max = 150): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max);
}

function cleanAttribution(raw: unknown): Attribution {
  const source = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const out: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = clean(source[key], key === "fbclid" ? 500 : 150);
    if (value) out[key] = value;
  }
  return out;
}

const languageLabel = (langue: "fr" | "ar") => (langue === "ar" ? "Arabe" : "Français");

/** Step 1: the form. Creates the contact in GHL with its tags. */
export async function submitLead(input: LeadInput): Promise<LeadResult> {
  const name = clean(input?.name, 120).replace(/\s+/g, " ");
  const email = clean(input?.email, 200).toLowerCase();
  const phone = normalizePhone(clean(input?.phone, 40));
  const city = input?.city;
  const langue = isLanguage(input?.langue) ? input.langue : "fr";
  const uiLanguage = isLanguage(input?.uiLanguage) ? input.uiLanguage : "fr";

  if (!isSubmissionId(input?.submissionId) || !isSubmissionId(input?.eventId)) {
    return { success: false, error: "invalid" };
  }
  if (!name) return { success: false, error: "name" };
  if (!phone) return { success: false, error: "phone" };
  if (!EMAIL_RE.test(email)) return { success: false, error: "email" };
  if (!isCity(city)) return { success: false, error: "city" };

  const [firstName, ...rest] = name.split(" ");
  const lastName = rest.join(" ");
  const accepted: LeadResult = { success: true, firstName, phone, email };

  // Honeypot filled in: a bot. Look successful, send nothing.
  if (clean(input.website)) {
    console.warn("[lead] honeypot filled — submission ignored");
    return accepted;
  }

  const attribution = cleanAttribution(input.attribution);
  const tags = leadTags({
    city,
    langue,
    funnelLanguage: uiLanguage,
    utmCampaign: attribution.utm_campaign,
    utmContent: attribution.utm_content,
  });

  const result = await sendOnce(`lead:${input.submissionId}`, () =>
    deliver(
      "lead",
      {
        type: "lead",
        submission_id: input.submissionId,
        event_id: input.eventId,
        event_name: "Lead",
        name,
        first_name: firstName,
        last_name: lastName,
        phone,
        email,
        city,
        langue,
        langue_contact: languageLabel(langue),
        langue_interface: uiLanguage,
        utm_source: attribution.utm_source ?? "",
        utm_campaign: attribution.utm_campaign ?? "",
        utm_content: attribution.utm_content ?? "",
        fbclid: attribution.fbclid ?? "",
        source: "meta-vsl",
        tags,
        tags_csv: tags.join(", "),
        submitted_at: new Date().toISOString(),
      },
      { firstName, lastName, email, phone, source: "apes_funnel_meta_vsl", tags }
    )
  );

  if (!result.ok) {
    // Log the real reason for us; the visitor gets a generic message.
    console.error(`[lead] GoHighLevel delivery failed: ${result.detail}`);
    return { success: false, error: "delivery" };
  }
  return accepted;
}

/** Step 2: « Réserver mon rendez-vous gratuit ». Tags the contact « RDV demandé ». */
export async function requestAppointment(input: BookingInput): Promise<BookingResult> {
  const email = clean(input?.email, 200).toLowerCase();
  const phone = normalizePhone(clean(input?.phone, 40));
  const firstName = clean(input?.firstName, 120);
  const langue = isLanguage(input?.langue) ? input.langue : "fr";

  if (
    !isSubmissionId(input?.submissionId) ||
    !isSubmissionId(input?.leadSubmissionId) ||
    !isSubmissionId(input?.eventId) ||
    !phone ||
    !EMAIL_RE.test(email)
  ) {
    return { success: false, error: "invalid" };
  }

  const tags = [BOOKING_TAG];
  const result = await sendOnce(`booking:${input.submissionId}`, () =>
    deliver(
      "booking",
      {
        type: "rdv_demande",
        submission_id: input.submissionId,
        lead_submission_id: input.leadSubmissionId,
        event_id: input.eventId,
        event_name: "Schedule",
        first_name: firstName,
        phone,
        email,
        langue,
        tags,
        tags_csv: tags.join(", "),
        submitted_at: new Date().toISOString(),
      },
      { email, phone, tags }
    )
  );

  if (!result.ok) {
    console.error(`[booking] GoHighLevel delivery failed: ${result.detail}`);
    return { success: false, error: "delivery" };
  }
  return { success: true };
}
