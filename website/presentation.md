# Final Presentation Guide

This document outlines how to demo the NJIT Job Club site and CI results.

1. Launch site locally: `npm ci && npm start` (Eleventy serves on http://localhost:8080)
2. Show onboarding flow: visit `/onboarding/`, submit sample student, explain webhook -> Netlify function -> Sanity profile creation -> Zapier automation (CRM, email, Discord).
3. Show Resources: open two guides and explain SEO & accessibility choices.
4. Show Events: describe event schema and how publishing triggers announcements.
5. Show GDPR: demonstrate cookie banner and analytics disabled until consent.
6. Show CI: point to `.github/workflows/ci.yml` and explain Playwright and Lighthouse steps.
7. Discuss analytics evaluation: Plausible vs Google Analytics and why Plausible was chosen for privacy.
8. Show `ai-usage.md`, `harvest-notes.md`, and `qa-report.md` to satisfy documentation requirements.
