# NJIT Job Club — AI Career Accelerator (prototype)

This repository contains a production-minded Eleventy site scaffold and documentation for the NJIT Job Club project. It includes:

- Onboarding flow (form + webhook placeholder)
- Sanity schemas (`memberProfile`, `event`, `resource`, `author`)
- Events listing and resource pages
- GDPR cookie consent with analytics gating (Plausible implemented client-side)
- CI examples (GitHub Actions + Lighthouse CI) and Playwright tests
- UX deliverables and compliance docs (`privacy.md`, `ai-usage.md`, `qa-report.md`, `harvest-notes.md`)

Quick start

1. Install deps: `npm ci`
2. Local dev: `npm start`
3. Build: `npm run build`

Environment

- `ONBOARD_WEBHOOK_URL` — URL for onboarding webhook (Zapier/Netlify function)
- `SANITY_PROJECT_ID`, `SANITY_DATASET` — for client-side Sanity reads

Next steps

- Hook up Sanity studio with the provided schemas and deploy.
- Create Zapier/Make automations per `harvest-notes.md`.
- Configure CI secrets and enable Playwright in CI.

Deployment

- GitHub Pages (recommended for quick hosting): push to `main`. The provided GitHub Actions workflow `/.github/workflows/deploy-pages.yml` will build the site and publish the `_site` folder to GitHub Pages automatically.

- Netlify: connect this repository in Netlify and set `build command` to `npm run build` and `publish directory` to `_site`. Configure environment variables in Netlify's site settings: `SANITY_PROJECT_ID`, `SANITY_DATASET`, `SANITY_WRITE_TOKEN`.

- Vercel: import the repo in Vercel, set the framework to "Other" or "Eleventy", set build command `npm run build` and output directory `_site`. Add environment variables in the Vercel dashboard.

Notes on secrets and webhooks

- `SANITY_WRITE_TOKEN` must be kept secret and only used by server-side code (Netlify/Vercel functions or GitHub Actions secrets if writing from CI). Do not expose it in client-side JS.
- To enable the onboarding automation, set `ONBOARD_WEBHOOK_URL` in your deployment environment (or point the onboarding form to the Netlify function path `/api/onboard` if deployed on Netlify).

