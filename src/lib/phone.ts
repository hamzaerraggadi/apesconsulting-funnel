/**
 * Normalise to E.164 so GHL can call / WhatsApp the lead. Local Moroccan
 * numbers (06…, 07…, 05…) get the +212 prefix. Returns null if it cannot be
 * a phone number.
 */
export function normalizePhone(raw: string): string | null {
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
