# Local verification

- `npm ci` and `npm run check` passed with 32 tests, generated route types and a production static export. The same checks passed with the gallery folder temporarily removed.
- Reviewed Home, Hearing checks, Hearing aids, Tinnitus, Rebates, Contact and the 404 in Chromium at 390px and 1440px in light and dark. Also checked all routes for horizontal overflow at 360px. The mobile Home illustration, headline and primary action fit in the first 844px with the sample copy.
- Exercised the skip link, keyboard disclosure and FAQ, sound highlights, aid filters, rebate finder, theme persistence, print layout and no-JavaScript content. The primary button’s white text measures 6.35:1 on the light-theme fill and 4.94:1 on the dark-theme fill.
- Checked separate `/preview` static builds with and without the public site ID. Canonicals, social image URLs and the sitemap use the Pages project path. Contact retains the public email in both states, loads as a fresh document in both directions and makes one bootstrap request per configured visit. Browser verification used a local response for the bootstrap and the map frame.
- Rebuilt with a 45-character name, both short and long hero headlines and the phone cleared. Verified the wordmark, title, Home layouts and phone hiding at 390px and 1440px. A separate fee-only rebuild changed the assessment from AUD 165 to AUD 175 on the Home receipt, Hearing checks slip and Rebates schedule. The sample values were restored.
- Checked the source of 19 strings and identity values. Amounts, durations, hours, counts, dates and the availability message include runtime-formatted values.
- The final 1440×900 gallery captures and their hashes passed `node --test jamstacks/config.test.mjs`. The 1200×630 social image contains the original audiogram, quilt and booth artwork.

Remote Pages deployment, live map rendering and hosted enquiry delivery remain to be verified.
