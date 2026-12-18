# APES Consulting — Funnel

Two-step Meta Ads funnel for SARL creation (client brief of 14 Dec 2026):

1. **Form**: name, WhatsApp, email, city (+ optional contact language). Sends the lead to GoHighLevel.
2. **Video + reviews + packs**: unlocked only by a successful form. « Réserver mon rendez-vous gratuit » tells GoHighLevel the lead wants a call, and the page then shows the confirmation in place.

Built on Next.js 16 App Router, React 19, Tailwind CSS v4, TypeScript, Netlify.

## URLs

| | French | Arabic (for Arabic ads) |
|---|---|---|
| Step 1 (form) | `/` | `/ar` |
| Step 2 (video + packs) | `/video` | `/ar/video` |

- Each language is server-rendered (`<html lang dir>`, `<title>`, text), so Arabic is RTL from the first byte.
- The **FR | AR** switch (top right) goes to the same step in the other language and keeps the query string (`utm_*`, `fbclid`).
- The language is also stored in `localStorage` (`apes_lang`). The URL always wins: landing on `/ar` stores `ar`, landing on `/` stores `fr`.
- The packs section is always French, as the brief asks.
- Step 2 without a lead in this tab (`sessionStorage`) sends the visitor back to step 1. A reload of step 2 keeps working.

Point Arabic ads to `/ar?utm_source=…&utm_campaign=…&utm_content=…`. Meta appends `fbclid` itself.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev                  # http://localhost:3040
```

## Environment variables

| Variable | Where | What it does |
|---|---|---|
| `GHL_WEBHOOK_URL` | server | GHL inbound webhook (workflow trigger). Preferred way leads reach GHL. |
| `GHL_KEY` | server | Fallback when there is no webhook: GoHighLevel API key. A Private Integration Token (`pit-…`) uses the v2 API; a legacy location API key uses v1. |
| `LOCATION_ID` | server | Fallback: the APES sub-account (location) ID. |
| `NEXT_PUBLIC_VSL_EMBED_URL` | browser | Iframe `src` of the hosted VSL (Wistia, unlisted YouTube). Never autoplays. |
| `NEXT_PUBLIC_META_PIXEL_ID` | browser | Meta Pixel. Empty: no pixel. |
| `NEXT_PUBLIC_GA_ID` | browser | GA4 measurement ID. Empty: no GA4. |

Set them in Netlify → Site configuration → Environment variables. `NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing one.

**No GHL destination at all:** in development the funnel still advances and logs a warning in the server console. The lead is *not* sent. In production the visitor sees an error instead, so a lead is never silently dropped.

**Without `NEXT_PUBLIC_VSL_EMBED_URL`:** the page plays `public/videos/vsl.mp4`. That file is gitignored (local preview only), so production must have the embed URL set.

## How a lead reaches GoHighLevel

Both calls are server actions (`src/app/actions.ts`), so the webhook URL and API key never reach the browser.

**Call 1, form submitted** (`submitLead`): JSON POST to `GHL_WEBHOOK_URL`:

```json
{
  "type": "lead", "event_name": "Lead",
  "submission_id": "uuid", "event_id": "uuid",
  "name": "…", "first_name": "…", "last_name": "…",
  "phone": "+2126…", "email": "…", "city": "Rabat",
  "langue": "fr | ar", "langue_contact": "Français | Arabe", "langue_interface": "fr | ar",
  "utm_source": "…", "utm_campaign": "…", "utm_content": "…", "fbclid": "…",
  "source": "meta-vsl",
  "tags": ["meta-creation", "source-meta-vsl", "ville-rabat", "langue-fr", "<utm_campaign>", "<utm_content>"],
  "tags_csv": "meta-creation, source-meta-vsl, …",
  "submitted_at": "ISO date"
}
```

**Call 2, « Réserver mon rendez-vous gratuit »** (`requestAppointment`):

```json
{
  "type": "rdv_demande", "event_name": "Schedule",
  "submission_id": "uuid", "lead_submission_id": "uuid", "event_id": "uuid",
  "first_name": "…", "phone": "+2126…", "email": "…", "langue": "fr | ar",
  "tags": ["RDV demandé"], "tags_csv": "RDV demandé", "submitted_at": "ISO date"
}
```

Map these fields in the GHL workflow: phone/email identify the contact, and `langue_contact` goes to the custom field « Langue ». Use `type` to tell the two calls apart.

### Tags

| Tag | When |
|---|---|
| `meta-creation` | every funnel lead (starts the « Entrée du lead » workflow) |
| `source-meta-vsl` | every funnel lead |
| `ville-casablanca`, `ville-rabat`, `ville-marrakech`, `ville-autre-ville` | the city chosen |
| `langue-fr` / `langue-ar` | the « Langue de contact » choice (defaults to the page language) |
| the `utm_campaign` value, the `utm_content` value | when present in the landing URL |
| `RDV demandé` | call 2 |

### Send once

- The browser locks the button on the first click. Each form fill and each booking click gets a `submission_id` (UUID). Retries reuse it.
- The server posts a given `submission_id` once: duplicates in flight wait for the first, and duplicates after a success get that success back. Failed attempts can be retried. This memory is per server instance, so it catches double clicks and resubmits but is not a durable store.
- A hidden honeypot field (`website`) filters bots: if it is filled, the server answers "OK" and sends nothing.

### API fallback

When `GHL_WEBHOOK_URL` is empty but `GHL_KEY` + `LOCATION_ID` are set, call 1 upserts the contact (source `apes_funnel_meta_vsl`) and then adds the same tags. Call 2 upserts by phone/email and adds `RDV demandé`. Tags are *added*, so a returning contact keeps its existing ones.

## Tracking

| Event | Meta Pixel | GA4 | When |
|---|---|---|---|
| Page view | `PageView` | automatic `page_view` | each step |
| Lead | `Lead` + `eventID` | `generate_lead` + `event_id` | arrival on step 2, once per form submission (not on reload) |
| Schedule | `Schedule` + `eventID` | `schedule` + `event_id` | once the booking request has reached GHL |

The `event_id` of Lead and Schedule is the one sent to GHL in the same step, so the Conversions API (through GHL) can deduplicate against the browser pixel.

## Project layout

```
src/
  app/
    (fr)/           French root layout: / and /video
    (ar)/ar/        Arabic root layout: /ar and /ar/video
    actions.ts      server actions: submitLead, requestAppointment
  core/components   Button, Footer, RootDocument (<html>, fonts, metadata)
  features/funnel   step components + content.ts (all copy, fr/ar) + language/session stores
  lib/              site.ts (phone, video, tracking IDs), lead.ts (shared types),
                    lead-delivery.ts + ghl-webhook.ts + ghl.ts (GoHighLevel), send-once.ts,
                    phone.ts (E.164), tracking.ts (Pixel + GA4)
public/
  images/           logo
  videos/           poster image (+ local-only vsl.mp4)
```

To change wording, edit `src/features/funnel/content.ts` (`COPY.fr` / `COPY.ar`; packs in `PACKS`). Strings the mockups only gave in French are grouped in `FR_ONLY` there. To change the phone number or video, edit `src/lib/site.ts`.
