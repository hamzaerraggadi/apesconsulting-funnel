import { useMemo } from "react";
import { ATTRIBUTION_KEYS, type Attribution, type Language } from "@/lib/lead";
import { readItem, useStoredItem, writeItem } from "./storage";

/*
 * What the funnel remembers for this browser tab (sessionStorage): the lead
 * that unlocked step 2, so a reload of /video still works, and the ad
 * attribution captured on landing.
 */

const LEAD_KEY = "apes_funnel_lead";
const ATTRIBUTION_KEY = "apes_funnel_attribution";

export type LeadSession = {
  leadSubmissionId: string;
  /** event_id of the Meta Lead event (also sent to GHL). */
  leadEventId: string;
  /** True once Lead has fired, so a reload of step 2 does not fire it again. */
  leadTracked: boolean;
  firstName: string;
  phone: string;
  email: string;
  langue: Language;
  /** Set on the first booking click and reused on retries (send-once). */
  booking?: { submissionId: string; eventId: string; done: boolean };
};

function parse(raw: string | null): LeadSession | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as LeadSession;
    return value && typeof value.leadSubmissionId === "string" ? value : null;
  } catch {
    return null;
  }
}

/** `undefined` until hydrated, then the stored lead or null. */
export function useLeadSession(): LeadSession | null | undefined {
  const raw = useStoredItem("session", LEAD_KEY);
  return useMemo(() => (raw === undefined ? undefined : parse(raw)), [raw]);
}

export function saveLeadSession(session: LeadSession) {
  writeItem("session", LEAD_KEY, JSON.stringify(session));
}

export function updateLeadSession(patch: Partial<LeadSession>) {
  const current = parse(readItem("session", LEAD_KEY));
  if (current) saveLeadSession({ ...current, ...patch });
}

function attributionFromUrl(): Attribution {
  const params = new URLSearchParams(window.location.search);
  const found: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key);
    if (value) found[key] = value;
  }
  return found;
}

/** Keep utm_* / fbclid from the landing URL for the rest of the visit. */
export function rememberAttribution() {
  const found = attributionFromUrl();
  if (Object.keys(found).length) writeItem("session", ATTRIBUTION_KEY, JSON.stringify(found));
}

/** What to send with the form: the landing values, the current URL winning. */
export function readAttribution(): Attribution {
  let stored: Attribution = {};
  try {
    stored = JSON.parse(readItem("session", ATTRIBUTION_KEY) || "{}") as Attribution;
  } catch {
    /* ignore a corrupt value */
  }
  return { ...stored, ...attributionFromUrl() };
}
