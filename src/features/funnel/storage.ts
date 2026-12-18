import { useSyncExternalStore } from "react";

/**
 * localStorage / sessionStorage as a React store. The server snapshot is
 * `undefined` ("not known yet"), so server HTML and the first client render
 * match, and components re-render with the stored value right after
 * hydration. Storage can throw (privacy modes): every access is guarded.
 */

type Area = "local" | "session";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getStorage(area: Area): Storage | null {
  try {
    return area === "local" ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

export function readItem(area: Area, key: string): string | null {
  try {
    return getStorage(area)?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

export function writeItem(area: Area, key: string, value: string | null) {
  try {
    const storage = getStorage(area);
    if (value === null) storage?.removeItem(key);
    else storage?.setItem(key, value);
  } catch {
    /* storage full or disabled: the in-memory flow still works this visit */
  }
  listeners.forEach((listener) => listener());
}

/** `undefined` until hydrated, then the stored string or null. */
export function useStoredItem(area: Area, key: string): string | null | undefined {
  return useSyncExternalStore(
    subscribe,
    () => readItem(area, key),
    () => undefined
  );
}
