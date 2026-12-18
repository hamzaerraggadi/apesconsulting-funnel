/**
 * Meta Pixel + GA4 helpers (browser only). Every call is a no-op when the
 * matching ID is not set, so the funnel runs fine without tracking.
 *
 * The queue stubs below are the same ones the official snippets define: calls
 * made before the real library has loaded are queued and replayed by it.
 */
import { SITE } from "@/lib/site";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: unknown;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const { metaPixelId, gaId } = SITE.tracking;

function loadScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function fbq(...args: unknown[]) {
  if (!metaPixelId || typeof window === "undefined") return;
  if (!window.fbq) {
    const stub = function (...a: unknown[]) {
      if (stub.callMethod) stub.callMethod(...a);
      else stub.queue.push(a);
    } as Fbq;
    stub.queue = [];
    stub.push = stub;
    stub.loaded = true;
    stub.version = "2.0";
    window.fbq = stub;
    window._fbq = stub;
    loadScript("https://connect.facebook.net/en_US/fbevents.js");
    stub("init", metaPixelId);
  }
  window.fbq(...args);
}

/** Defines gtag and sends the config (which records the first page_view). */
function ensureGtag(): boolean {
  if (!gaId || typeof window === "undefined") return false;
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      // gtag.js expects the `arguments` object itself, not an array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`);
    window.gtag("js", new Date());
    window.gtag("config", gaId);
  }
  return true;
}

function gtag(...args: unknown[]) {
  if (ensureGtag()) window.gtag!(...args);
}

/**
 * Random UUID v4. crypto.randomUUID only exists on https / localhost, so a
 * phone testing the dev server over the LAN gets the getRandomValues path.
 */
export function newId(): string {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/** Unique id shared by the browser event and the GHL payload (CAPI dedup). */
export const newEventId = newId;

/**
 * PageView on each step. GA4 records its own page_view: the config sent by
 * ensureGtag() on the first page, then its history-change detection.
 */
export function trackPageView() {
  fbq("track", "PageView");
  ensureGtag();
}

/** Lead: on arrival at step 2, once per form submission. */
export function trackLead(eventId: string) {
  fbq("track", "Lead", {}, { eventID: eventId });
  gtag("event", "generate_lead", { event_id: eventId });
}

/** Schedule: on « Réserver mon rendez-vous gratuit ». */
export function trackSchedule(eventId: string) {
  fbq("track", "Schedule", {}, { eventID: eventId });
  gtag("event", "schedule", { event_id: eventId });
}
