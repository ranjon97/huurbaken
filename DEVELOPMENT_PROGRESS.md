# Development progress

Last updated: 2026-12-06. Only items with evidence are marked done. "Not done" and "not verified" are listed explicitly at the bottom.

## Architecture review (before building)

- Workspace was empty and not a git repo: greenfield, so there was no existing code, database or dependency to reuse or break.
- Risks identified up front and how each was handled:
  - Lead form silently losing data → API returns 502 when every delivery channel fails; the UI shows the error and keeps the input. Covered by unit test and a browser test.
  - Client/server validation drift → one shared Zod schema.
  - Spam / abuse → honeypot, minimum fill time, per-IP limiter, body-size cap, content-type and origin checks.
  - Translation drift → `en.ts` typed against `nl.ts` (compile-time) plus parity test.
  - Next.js 16 conventions (`proxy.ts` instead of `middleware.ts`, async `params`) → read the bundled docs before coding.
  - Serverless filesystem has no persistent storage → delivery by email/webhook, not by writing files.
- Design decisions are recorded in `docs/superpowers/specs/2026-12-06-huurbaken-website-design.md`.

## Update: UI redesign (v2, 2026-12-06, evening)

Feedback was that the first look was not modern enough. Changed presentation only: no change to routes, content structure, form logic or API.

- Dark dusk hero with gradient, floating glass header pill, pill buttons, larger rounded cards, bento-style "what we buy" cards with icons, connected step cards, comparison table with a highlighted column, lit CTA card, rounded footer, dark "Direct contact" card.
- New palette color: Night `#06222A` (contrast computed, see README).
- Skyline recoloured for dusk: lit windows now glow, lamp has a radial halo.
- Defects found while reviewing screenshots and fixed: invisible form intro text (inherited white), clipped lamp glow, muddy translucent header, bright row lines in the dark table column (translucent borders), see-through mobile menu panel, "Close menu" wrapping, stranded headline word, cramped FAQ link.
- Re-verified after the redesign: `tsc` OK, 52 unit tests pass, production build OK (18/18 pages), 28/28 browser checks pass, axe 0 violations on 14 pages × 2 viewports.

## Done, with evidence

| Area | Status | Evidence |
|---|---|---|
| Brand: logo SVGs, favicon set, icons, OG image | Done | `scripts/build-brand.py` regenerates all; viewed rendered output at logo size and favicon at 16/32 px |
| Colors and fonts defined and documented | Done | README; contrast ratios computed with the WCAG formula, all AA |
| 7 pages × 2 languages (14 routes) | Done | `next build` prerenders 14 pages; all return 200 with correct `<html lang>` and `<title>` (curl) |
| Working language switch | Done | Browser test: nl/over-ons → en/about, `lang` updated, cookie set, `/` then redirects to `/en` |
| `/` language detection | Done | curl with 4 Accept-Language values and a cookie → expected 307 targets; unit tests |
| Lead form (compact on home, full on contact) | Done | Browser test submits for real; success panel, reference code, focus moved to it |
| Lead API validation and abuse controls | Done | 12 API unit tests + live curl: 200 / 422 / 415 / 403 / 405 / honeypot / rate limit 429 |
| Failure handling | Done | Browser tests: 502 shows delivery error and keeps input; aborted request shows network error |
| Responsive | Done | No horizontal overflow on 14 pages × widths 360, 390, 820, 1440 (browser test); reviewed screenshots at 390, 820, 1440 |
| Accessibility | Done | axe-core (WCAG 2.0/2.1/2.2 A+AA + best practices): 0 violations on 14 pages × 2 viewports; skip link, visible focus ring, labelled fields, aria-invalid, error summary names each field |
| Reduced motion | Implemented | CSS `prefers-reduced-motion` rule. Not exercised in a browser test |
| Security headers | Done | CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy present in curl output |
| Dependencies | Done | `npm audit --omit=dev`: 0 vulnerabilities |

## Verification run (clean build, 2026-12-06)

```
npx tsc --noEmit              OK
npx vitest run                4 files, 52 tests passed
npx next build                compiled, 18/18 static pages generated
python3 tests/e2e/e2e.py      28/28 checks passed
python3 tests/e2e/axe.py      0 violations
npm audit --omit=dev          0 vulnerabilities
```

The unit tests were mutation-checked: deliberately breaking the postcode rule and the rate limiter made 2 tests fail, and restoring the code made all pass.

## Bugs found and fixed during verification

1. Home `<title>` lacked the "| Huurbaken" suffix (the layout title template does not apply to a page in the same segment). Fixed with an absolute title.
2. Email and phone inputs were stacked with no gap on the compact form.
3. The lamp glow was clipped flat by the viewBox crop. Added headroom to the viewBox.
4. The skyline sat below the fold on 1440×900. Shortened the form and pulled the skyline up.
5. Error summary listed two identical "Fill in this field." lines. Each entry now names its field.
6. How-it-works page skipped from `h1` to `h3` (axe `heading-order`). Steps accept a heading level.
7. A browser check I had hard-coded to pass ("no request sent when validation fails") was replaced with a real request count.
8. README contrast ratios were first written from memory and were wrong. Replaced with computed values.

## Not done / not verified

- **No live HTTPS URL yet.** Deployment needs a hosting account; none is available in the build sandbox. Ready for `vercel --prod` (see README).
- **No remote Git repository yet.** The GitHub token in the build environment is invalid, so nothing was pushed. The repo is committed locally.
- **Real email delivery is not verified.** The Resend and webhook code paths are covered by unit tests with a mocked `fetch`, not against the real services. Run with test credentials before relying on it.
- **Tested in Chromium only.** No Firefox or Safari run, and no real phone.
- No Lighthouse performance run.
- Rate limiting is per server instance (see README).
- All company details and legal text are fictional and have not had legal review.
