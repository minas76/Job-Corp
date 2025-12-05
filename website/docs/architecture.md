# Architecture

- Static site (Eleventy) for marketing and student-facing flows.
- Sanity CMS for content: events, resources, authors, memberProfile.
- Zapier/Make automations: onboarding -> CRM (HubSpot/Airtable/Notion) + personalized email + Discord intro.
- Analytics: Plausible (implemented) — evaluated Google Analytics vs Plausible in README.
- CI: GitHub Actions running build, Playwright tests and Lighthouse CI.
