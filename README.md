# APES Consulting — Funnel

Lead funnel for [apesconsulting.ma](https://apesconsulting.ma): lead form → VSL → booking → thank you. Every lead is pushed to GoHighLevel the moment the form is submitted.

Built on the same stack and layout as the OpsVoid website (Next.js App Router, React 19, Tailwind CSS v4, TypeScript, Netlify), so new pages and custom features slot in the same way.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev                  # http://localhost:3040
```

## Environment variables

| Variable | Where | What it does |
|---|---|---|
| `GHL_KEY` | server | GoHighLevel key for the APES sub-account. A Private Integration Token (`pit-…`) uses the v2 API; a legacy location API key uses v1. |
| `LOCATION_ID` | server | The APES sub-account (location) ID. |
| `NEXT_PUBLIC_BOOKING_URL` | browser | Calendar the "Choisir mon créneau" button opens. |
| `NEXT_PUBLIC_VSL_EMBED_URL` | browser | Iframe `src` of the hosted VSL (Wistia, Vimeo, YouTube…). |

Set the same four in Netlify → Site configuration → Environment variables.

**Without `GHL_KEY` and `LOCATION_ID`:** in development the form still advances and logs a warning in the server console — the lead is *not* sent. In production the form shows an error instead, so a lead is never silently dropped.

**Without `NEXT_PUBLIC_VSL_EMBED_URL`:** the page plays `public/videos/vsl.mp4`. That file is gitignored (it is the 265 MB original, for local preview only), so production must have the embed URL set.

## How a lead reaches GoHighLevel

1. `LeadFormStep` calls the `createLead` server action (`src/app/actions.ts`).
2. The action validates the fields and normalises the phone to E.164 (`06 61…` → `+212661…`).
3. `src/lib/ghl.ts` creates or updates the contact with source `apes_funnel` and tag `funnel-creation-entreprise`.
4. Only on success does the visitor move on to the video.

Build GHL workflows (WhatsApp follow-up, pipeline stage, notifications) off that tag.

## Project layout

```
src/
  app/            routes, layout, global styles, server actions
  core/components shared UI (Button, Footer)
  features/funnel the funnel: step components + content.ts (all copy)
  lib/            site.ts (links, phone, video) and ghl.ts (GoHighLevel client)
public/
  images/         logo
  videos/         poster image (+ local-only vsl.mp4)
```

To change wording, edit `src/features/funnel/content.ts`. To change links or the WhatsApp number, edit `src/lib/site.ts`.
