# Audiology Calm

A static Next.js website for an independent audiology clinic. It includes a hearing-check guide, an interactive example audiogram, a hearing-aid comparison, tinnitus care, a rebate finder and an appointment enquiry page. The supplied clinic, practitioners, prices and contact details are sample content.

## Preview and check

Use Node 24 or later. Run these commands from this checkout.

```sh
npm ci
npm run dev
npm run check
npm start
```

`npm run check` runs the content and behavior tests, generates route types, checks TypeScript and builds the production export to `out/`. `npm start` serves the export locally.

## Make it yours

| File | What to edit |
| --- | --- |
| `site.config.json` | Clinic name, website description, hostname and IANA time zone. The name flows into the wordmark, metadata and clinic schema. |
| `app/page.tsx` | Homepage copy other than the headline and introduction. |
| `app/{hearing-checks,hearing-aids,tinnitus,rebates,contact}/page.tsx` | Page headings, introductions, explanations, FAQs and enquiry framing. |
| `app/not-found.tsx` | Missing-page wording and recovery links. |
| `content/business.ts` | Homepage headline and introduction, public email and phone, postal address, opening schedule, directions, access and message suggestions. Clear `publicPhone`, `postalAddress` or `openingSchedule` to hide the corresponding details. |
| `content/services.ts` | Appointment names, summaries, minutes, whole-dollar fees and optional fee notes. Use `fundingIds` to reference funding paths. `featuredOnHome` controls the receipt. |
| `content/hearing-aids.ts` | Style options and loss ranges, charging, streaming, sound generation and price per pair. Maintain ascending level prices and use loss ranges from `lossScale`. |
| `content/funding.ts` | Funding paths, finder situations and `reviewedOn` in YYYY-MM-DD format. Every path must be reachable from at least one situation. |
| `content/team.ts` | Clinician names, qualifications, focus, languages and days in clinic. Clinic days appear on the homepage when they overlap with published opening hours. |
| `content/sounds.ts` | Example audiogram sound labels, plot coordinates and explanations. |
| `content/navigation.ts` | Shared main navigation labels and routes. |
| `components/clinic.tsx`, `components/site-header.tsx`, `components/site-footer.tsx`, `app/tailwind.input.css` | Shared layouts, the header (wordmark, navigation, light/dark theme toggle and appointment button), footer and accessibility styles, theme tokens and print styles. |

For example, change `comprehensive-hearing-assessment.feeAud` in `content/services.ts` from `165` to `175`, then rebuild. The Home receipt, Hearing checks appointment slip and Rebates fee schedule all show the new fee. Collection identifiers use stable lowercase letters, numbers and hyphens. Use local 24-hour times for `openingSchedule`, such as `Mo-We 08:30–17:30; Fr 09:00–16:00`. Omit closed days. Closing times are exclusive. In `postalAddress`, keep five lines in order and leave any unused region or postcode line empty. Use a two-letter country code.

Prices, durations, hours, current availability, counts and the review date are formatted at runtime or build time. Keep other visible copy as complete text in its owning page or content file. The self-hosted Fraunces and Atkinson Hyperlegible fonts are provided by Fontsource packages under the SIL Open Font License. The design uses inline SVG illustrations and a general-purpose 1200×630 social image in `public/og.png`.

## Appointment enquiries

Contact always displays the public email. A configured website ID adds the hosted Jamstacks support form for name, email and message. The host and its bootstrap belong to Contact, with full document navigation in both directions. The clinic replies separately to arrange appointments. No ID is required for the email fallback.

| Public setting | Purpose |
| --- | --- |
| `JAMSTACKS_SITE` | Website ID override for the hosted form |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | Hosted asset origin, defaulting to the configured CDN |
| `NEXT_PUBLIC_SITE_DOMAIN` | Hostname override |
| `SITE_TIME_ZONE` | IANA zone override |
| `PAGES_BASE_PATH`, `PAGES_BASE_URL` | Pages project path and canonical deployment URL |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Explicit local CDN testing opt-in |

Keep credentials out of `site.config.json` and public environment variables. A local Contact preview verifies the export wiring. Delivery requires a configured website and its live Jamstacks backend. If you set a host CSP, allow the configured Jamstacks CDN and form API, the inline theme bootstrap, and `https://www.google.com` as a frame source for the location map.

## GitHub Pages and gallery assets

The GitHub Actions workflow builds pull requests and publishes main and manual runs when configured for GitHub Pages. The operator selects GitHub Actions as the Pages source and configures the custom domain, DNS and HTTPS. Preserve the `provisioning_id` dispatch input and corresponding workflow run name.

This command previews an export under a GitHub Pages project path.

```sh
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

The optional [gallery assets](jamstacks/README.md) include manifest and homepage previews. When reviewing a gallery release, run `node --test jamstacks/config.test.mjs` after capturing the export.
