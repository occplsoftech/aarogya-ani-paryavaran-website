# Aarogya ani Paryavaran Social Welfare Foundation: website

Static, bilingual site. Marathi at `/`, English at `/en/`. No dependencies.

    node build.mjs && node serve.mjs    # http://localhost:8090

- Text: `src/pages.mjs`, each string as `t(Marathi, English)`. Header, footer, last-updated date: `src/layout.mjs`.
- **Deploy:** every push to `main` publishes to GitHub Pages (`.github/workflows/pages.yml`). Once, the repo owner must set Settings > Pages > Source to "GitHub Actions".
- **Own domain:** remove `BASE_PATH` and change `SITE_URL` in the workflow, then set the domain in Settings > Pages. Any other web host works too: upload the contents of `dist/`.

## Rules for public content

1. **SCERT permission.** Condition 8 of the approval letter (30 June 2026) requires SCERT's prior permission before publicity in any medium. Until then the build is marked `noindex`. After written permission: `SITE_LIVE=1 node build.mjs` (in the workflow, add `SITE_LIVE: '1'`).
2. Do not add the State Emblem or any government logo without authorisation, or describe the project as a "joint project of the Government of Maharashtra" until an MoU is signed.
3. Never publish Aadhaar numbers, the bank account or cheque scan, or identifiable photos of students without guardians' written consent.
