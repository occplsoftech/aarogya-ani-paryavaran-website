# Aarogya ani Paryavaran Social Welfare Foundation: website

Static, bilingual site. Marathi at `/`, English at `/en/`. No dependencies.

    node build.mjs && node serve.mjs    # http://localhost:8090

- Text: `src/pages.mjs`, each string as `t(Marathi, English)`. Header, footer, last-updated date: `src/layout.mjs`.
- **Deploy:** every push to `main` publishes to GitHub Pages (`.github/workflows/pages.yml`). Once, the repo owner must set Settings > Pages > Source to "GitHub Actions".
- **Own domain:** remove `BASE_PATH` and change `SITE_URL` in the workflow, then set the domain in Settings > Pages. Any other web host works too: upload the contents of `dist/`.

## Rules for public content

1. **SCERT permission.** Condition 8 of the approval letter (30 June 2026) requires SCERT's prior permission before publicity in any medium. The owner chose to publish while this is pending. To hide the site from search engines, remove `SITE_LIVE` from the workflow.
2. Do not add the State Emblem or any government logo without authorisation, or describe the project as a "joint project of the Government of Maharashtra" until an MoU is signed.
3. Never publish Aadhaar numbers, the bank account or cheque scan, or identifiable photos of students without guardians' written consent.

## Search engines

Page titles and descriptions are `seo` / `title` and `desc` in `src/pages.mjs`. Tags and structured data are in `seo()` in `src/layout.mjs`.
Verification codes: repository variables `GOOGLE_VERIFICATION` and `BING_VERIFICATION` (Settings > Secrets and variables > Actions > Variables), then re-run the workflow.
Submit `sitemap.xml` in Google Search Console by hand: on a github.io sub-folder, search engines do not read this site's `robots.txt`.
