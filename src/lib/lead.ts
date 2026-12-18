/**
 * Lead types and constants shared by the browser (form) and the server
 * actions. Nothing secret lives here.
 */

export const LANGUAGES = ["fr", "ar"] as const;
export type Language = (typeof LANGUAGES)[number];

export const isLanguage = (value: unknown): value is Language =>
  value === "fr" || value === "ar";

/** Stored values (always French), whatever language the form is shown in. */
export const CITIES = ["Casablanca", "Rabat", "Marrakech", "Autre ville"] as const;
export type City = (typeof CITIES)[number];

export const isCity = (value: unknown): value is City =>
  typeof value === "string" && (CITIES as readonly string[]).includes(value);

/** Attribution captured from the landing URL (Meta ads). */
export const ATTRIBUTION_KEYS = ["utm_source", "utm_campaign", "utm_content", "fbclid"] as const;
export type Attribution = Partial<Record<(typeof ATTRIBUTION_KEYS)[number], string>>;

export type LeadInput = {
  /** Client-generated UUID, one per form fill: the server posts each id once. */
  submissionId: string;
  /** Meta event_id of the Lead event, shared with GHL for CAPI deduplication. */
  eventId: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  /** Language the team should use with the contact (form choice, defaults to the UI). */
  langue: Language;
  /** Language the visitor was reading the page in. */
  uiLanguage: Language;
  attribution: Attribution;
  /** Honeypot: humans never see this field, so it must be empty. */
  website?: string;
};

export type LeadErrorCode = "name" | "phone" | "email" | "city" | "invalid" | "delivery";

export type LeadResult =
  | { success: true; firstName: string; phone: string; email: string }
  | { success: false; error: LeadErrorCode };

export type BookingInput = {
  /** Client-generated UUID for this booking click: posted once. */
  submissionId: string;
  /** Submission id of the lead this booking belongs to. */
  leadSubmissionId: string;
  /** Meta event_id of the Schedule event. */
  eventId: string;
  firstName: string;
  phone: string;
  email: string;
  langue: Language;
};

export type BookingResult = { success: true } | { success: false; error: "invalid" | "delivery" };
