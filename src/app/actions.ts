'use server';

import { isGHLConfigured, upsertGHLContact } from "@/lib/ghl";

/**
 * Always returns this shape. The client renders `error` directly, so it must
 * be a string.
 */
export type LeadResult =
  | { success: true }
  | { success: false; error: string };

const USER_FACING_ERROR =
  "Un problème est survenu. Réessayez dans un instant ou écrivez-nous sur WhatsApp.";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Normalise to E.164 so GHL can call / WhatsApp the lead. Local Moroccan
 * numbers (06…, 07…, 05…) get the +212 prefix. Returns null if it cannot be
 * a phone number.
 */
function normalizePhone(raw: string): string | null {
  const trimmed = raw.trim();
  let digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("+")) {
    // already international
  } else if (digits.startsWith("00")) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 10) {
    digits = `212${digits.slice(1)}`;
  } else if (digits.length === 9 && /^[567]/.test(digits)) {
    digits = `212${digits}`;
  }
  if (digits.length < 8 || digits.length > 15) return null;
  return `+${digits}`;
}

export async function createLead(formData: {
  name: string;
  email: string;
  phone: string;
}): Promise<LeadResult> {
  const name = (formData.name || "").trim().replace(/\s+/g, " ");
  const email = (formData.email || "").trim().toLowerCase();
  const phone = normalizePhone(formData.phone || "");

  if (!name || name.length > 120) {
    return { success: false, error: "Indiquez votre nom complet." };
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return { success: false, error: "Cette adresse email ne semble pas valide." };
  }
  if (!phone) {
    return { success: false, error: "Ce numéro de téléphone ne semble pas valide." };
  }

  // Local development without keys: let the funnel be clicked through, loudly.
  // In production a missing key is an error, never a silent pass.
  if (!isGHLConfigured() && process.env.NODE_ENV !== "production") {
    console.warn(
      `[lead] GHL_KEY / LOCATION_ID not set — lead NOT sent to GoHighLevel (dev only): ${name} <${email}> ${phone}`
    );
    return { success: true };
  }

  const [firstName, ...rest] = name.split(" ");
  const result = await upsertGHLContact({
    firstName,
    lastName: rest.join(" "),
    email,
    phone,
    source: "apes_funnel",
    tags: ["funnel-creation-entreprise"],
  });

  if (!result.ok) {
    // Log the real reason for us; show the visitor something useful instead.
    console.error(`[lead] GoHighLevel sync failed (${result.reason}): ${result.detail}`);
    return { success: false, error: USER_FACING_ERROR };
  }

  return { success: true };
}
