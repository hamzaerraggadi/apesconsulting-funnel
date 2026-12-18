import "server-only";

/**
 * Server-side "send once": the same submission id never reaches GoHighLevel
 * twice. A second call with an id that is in flight waits for the first one;
 * a call after a success gets that success back without posting again. A
 * failed attempt is forgotten, so the visitor can retry.
 *
 * Memory is per server instance. It catches double clicks and resubmits from
 * the same visitor (the browser also locks the button); it is not a durable
 * idempotency store.
 */

const TTL_MS = 6 * 60 * 60 * 1000;
const MAX_ENTRIES = 5000;

type Entry = { promise: Promise<{ ok: boolean }>; at: number };
const seen = new Map<string, Entry>();

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isSubmissionId = (value: unknown): value is string =>
  typeof value === "string" && UUID_RE.test(value);

function prune(now: number) {
  for (const [key, entry] of seen) {
    if (now - entry.at > TTL_MS || seen.size > MAX_ENTRIES) seen.delete(key);
  }
}

export function sendOnce<T extends { ok: boolean }>(key: string, send: () => Promise<T>): Promise<T> {
  const now = Date.now();
  prune(now);

  const existing = seen.get(key);
  if (existing) return existing.promise as Promise<T>;

  const promise = send().then(
    (result) => {
      if (!result.ok) seen.delete(key);
      return result;
    },
    (error: unknown) => {
      seen.delete(key);
      throw error;
    }
  );
  seen.set(key, { promise, at: now });
  return promise;
}
