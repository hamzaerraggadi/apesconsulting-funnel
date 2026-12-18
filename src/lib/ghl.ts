import "server-only";

/**
 * GoHighLevel API client — the fallback used when GHL_WEBHOOK_URL is not set.
 * Server-side only: it reads GHL_KEY, which must never reach the browser.
 *
 * Two key types are supported so the funnel works with whatever the APES
 * sub-account can issue:
 *   - Private Integration Token ("pit-…") -> v2 API (services.leadconnectorhq.com)
 *   - legacy location API key             -> v1 API (rest.gohighlevel.com)
 *
 * Tags are added with the dedicated "add tags" endpoint after the upsert, so a
 * returning contact keeps the tags it already has.
 */

export type GHLContactInput = {
  firstName?: string;
  lastName?: string;
  email: string;
  phone: string;
  /** Shown in GHL as the contact's source. */
  source?: string;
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

function apiConfig() {
  const key = process.env.GHL_KEY || "";
  const isV2 = key.startsWith("pit-");
  const headers: Record<string, string> = {
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (isV2) headers.Version = "2021-07-28";
  return {
    headers,
    base: isV2 ? "https://services.leadconnectorhq.com" : "https://rest.gohighlevel.com/v1",
  };
}

/** POST JSON and turn any outcome into a GHLResult-friendly shape. Never throws. */
async function post(
  url: string,
  body: unknown
): Promise<{ ok: true; data: unknown } | { ok: false; reason: "rejected" | "network"; detail: string }> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: apiConfig().headers,
      body: JSON.stringify(body),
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
    return { ok: true, data };
  } catch (error: unknown) {
    return { ok: false, reason: "network", detail: describe(error) };
  }
}

/**
 * Create the contact, or update it if the email/phone already exists in the
 * location, then add `tags` to it. Never throws: callers get a result they
 * can branch on.
 */
export async function upsertGHLContact(input: GHLContactInput): Promise<GHLResult> {
  const locationId = process.env.LOCATION_ID || "";
  if (!isGHLConfigured()) {
    return { ok: false, reason: "not_configured", detail: "GHL_KEY or LOCATION_ID is not set" };
  }

  const { base } = apiConfig();
  const isV2 = base.includes("leadconnectorhq");
  const name = [input.firstName, input.lastName].filter(Boolean).join(" ");

  const upsert = await post(isV2 ? `${base}/contacts/upsert` : `${base}/contacts/`, {
    ...(input.firstName ? { firstName: input.firstName } : {}),
    ...(input.lastName ? { lastName: input.lastName } : {}),
    ...(name ? { name } : {}),
    email: input.email,
    phone: input.phone,
    locationId,
    ...(input.source ? { source: input.source } : {}),
  });
  if (!upsert.ok) return upsert;

  const contactId =
    (upsert.data as { contact?: { id?: string } } | null)?.contact?.id ?? null;

  if (input.tags?.length) {
    if (!contactId) {
      return { ok: false, reason: "rejected", detail: "Upsert returned no contact id; tags not added" };
    }
    const tagged = await post(`${base}/contacts/${contactId}/tags${isV2 ? "" : "/"}`, {
      tags: input.tags,
    });
    if (!tagged.ok) return tagged;
  }

  return { ok: true, contactId };
}
