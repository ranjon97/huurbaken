# Huurbaken website: design

Status: calls made by the builder under the brief's delegation (stack, pages, content, hosting are all "you choose"). Not separately approved.

## Intent
Marstark's 24-hour build challenge: a complete bilingual (NL/EN) marketing site for Huurbaken, a fictional German company that buys rented homes and buildings directly from owners. **Primary goal: property owners leave their details so Huurbaken can contact them.**

## Goals
- Lead form reachable in one scroll or one click from every page.
- Dutch and English with a working switch; same content structure in both.
- Responsive (phone, tablet, desktop), accessible (keyboard focus, contrast, reduced motion).
- Distinct brand: logo SVG + favicon set, colors, fonts documented.
- Delivered as git repo + live HTTPS link.

## Non-goals / anti-goals
- No CMS, no database, no user accounts.
- No real company data. Everything is labelled fictional/test data.
- Not a template look: no cream + terracotta, no black + acid-green, no eyebrow-label-on-every-heading, no identical rounded card grids.
- A form that "looks" like it works but silently drops leads is a failure even if the UI is pretty.

## Approaches considered
1. **Astro static + third-party form service.** Fastest, but the lead path depends on an external service and cannot be tested locally.
2. **Next.js App Router + own `/api/lead` handler.** One deployable, server-side validation we can unit test, pluggable delivery (Resend / webhook). Slightly heavier.
3. **Plain HTML/CSS/JS.** Lightest, but i18n, validation and a real endpoint become hand-rolled.

**Chosen: 2.** Single repo, testable lead path, zero-config on Vercel.

## Architecture
- `src/app/[locale]/...` static pages, `generateStaticParams` for `nl` and `en`.
- Localized slugs via one route table (`src/lib/routes.ts`); language switch links to the same page in the other locale.
- Content in typed dictionaries `src/content/nl.ts` and `en.ts`; a test enforces key parity.
- `/` redirects by cookie, then Accept-Language, default `nl`.
- `src/app/api/lead/route.ts`: Zod validation, honeypot, minimum-fill-time, per-IP rate limit (best effort in serverless), body size cap, delivery via `src/lib/deliver.ts`.
- Security headers in `next.config.ts`.

## Brand
- Name idea: a *baken* is the pole that marks a safe line through Dutch tidal waters. Huurbaken marks a clear route out of owning rented property.
- Palette: Deep harbour `#0A2F35`, Harbour `#1E5A5E`, Fog `#EDF1F0`, Signal `#F4C21F`, Slate text `#34494D`, Brick `#9C3F2B` (errors only).
- Type: Familjen Grotesk (headings), Instrument Sans (body), both self-hosted via Fontsource.
- Memorable element: hero skyline of gabled Dutch houses with one lit window; it lights on successful submit.

## Left to the builder
Copy, page layouts, exact form fields (name, email, phone, postcode, house number, property type, tenants, consent).

## Verification plan
Typecheck, unit tests (validation, i18n parity, route table, API handler), production build, live form POST against `next start`, Playwright screenshots at 390/820/1440 px in both languages, keyboard focus check.

## Revision: visual direction v2
First version was a light, restrained editorial look. Feedback: not modern enough. v2 keeps the logo and brand colors, adds Night `#06222A`, and moves to a dusk hero with glowing lit windows, floating glass header, rounded cards and pill buttons. Behavior and content are unchanged.
