/**
 * GoHighLevel client. Server-side only: it reads GHL_KEY, which must never
 * reach the browser. Import it from server actions or route handlers.
 *
 * Two key types are supported so the funnel works with whatever the APES
 * sub-account can issue:
 *   - Private Integration Token ("pit-…") -> v2 API (services.leadconnectorhq.com)
 *   - legacy location API key             -> v1 API (rest.gohighlevel.com)
 */

export type GHLContactInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  /** Shown in GHL as the contact's source. */
  source: string;
  tags?: string[];
};

export type GHLResult =
  | { ok: true; contactId: string | null }
  | { ok: false; reason: "not_configured" | "rejected" | "network"; detail: string };

/** Pull a loggable string out of whatever the API returned. */
function describe(payload: unknown): string {
  if (typeof payload === "string") return payload;
  if (payload instanceof Error) return payload.message;
  if (payload && typeof payload === "object") {
    const p = payload as Record<string, unknown>;
    for (const key of ["msg", "message", "error"]) {
      if (typeof p[key] === "string") return p[key] as string;
    }
    try {
      return JSON.stringify(payload);
    } catch {
      /* fall through */
    }
  }
  return "Unknown error";
}

export function isGHLConfigured(): boolean {
  return Boolean(process.env.GHL_KEY && process.env.LOCATION_ID);
}

/**
 * Create the contact, or update it if the email/phone already exists in the
 * location. Never throws: callers get a result they can branch on.
 */
export async function upsertGHLContact(input: GHLContactInput): Promise<GHLResult> {
  const key = process.env.GHL_KEY || "";
  const locationId = process.env.LOCATION_ID || "";

  if (!key || !locationId) {
    return { ok: false, reason: "not_configured", detail: "GHL_KEY or LOCATION_ID is not set" };
  }

  const isV2 = key.startsWith("pit-");
  const url = isV2
    ? "https://services.leadconnectorhq.com/contacts/upsert"
    : "https://rest.gohighlevel.com/v1/contacts/";

  const headers: Record<string, string> = {
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (isV2) headers.Version = "2021-07-28";

  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        firstName: input.firstName,
        lastName: input.lastName,
        name: `${input.firstName} ${input.lastName}`.trim(),
        email: input.email,
        phone: input.phone,
        locationId,
        source: input.source,
        tags: input.tags ?? [],
      }),
      cache: "no-store",
    });

    // GHL occasionally answers errors with a non-JSON body.
    const text = await response.text();
    let data: unknown = text;
    try {
      data = JSON.parse(text);
    } catch {
      /* keep the raw text */
    }

    if (!response.ok) {
      return { ok: false, reason: "rejected", detail: `${response.status}: ${describe(data)}` };
    }

    const contactId =
      (data as { contact?: { id?: string } } | null)?.contact?.id ?? null;
    return { ok: true, contactId };
  } catch (error: unknown) {
    return { ok: false, reason: "network", detail: describe(error) };
  }
}
