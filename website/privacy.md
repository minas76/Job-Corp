# Privacy & Data Use (NJIT Job Club)

This document describes how student data is collected, stored, used, and deleted. It is intended to help meet GDPR-like requirements and provide transparency to students.

Data collected during onboarding:
- Name, NJIT email, LinkedIn, GitHub, portfolio URL, Calendly (optional), notes.

Purpose of collection:
- To create a `memberProfile` in Sanity to manage mentoring, events, and personalized checklists.
- To add contacts to a CRM (HubSpot/Airtable/Notion) for outreach and program tracking.

Data sharing and automations:
- Onboarding triggers automations that may add students to a CRM, send a welcome email, and post an introduction to a Discord channel. All third-party integrations require secure webhooks and must be configured to respect data minimization.

Storage and retention:
- Profiles are stored in Sanity. Retention policies should be defined (e.g., delete profiles after X years of inactivity) and enforced via admin processes or automated jobs.

User rights and data deletion:
- Students can request deletion or export of their data via a contact email for the Job Club admin. Implement a deletion webhook or admin UI in Sanity to remove records.

Security:
- Use secure server-side tokens (e.g., `SANITY_WRITE_TOKEN`) stored as environment secrets; never expose tokens in client-side code.
- Use HTTPS for all webhook endpoints and rotate secrets periodically.

Analytics & consent:
- Analytics is disabled by default until explicit consent via the cookie banner. Plausible is used by default for privacy-friendly tracking; it can be replaced with another provider if required.

Contact:
- For data requests, contact the NJIT Job Club admin (provide email/contact point here).
# Privacy & Data Use

This page documents the project's GDPR-compliant approach:

- Consent required before analytics or tracking scripts are loaded.
- Personal data collected through onboarding is stored in Sanity CMS as `memberProfile`.
- Automations (Zapier/Make) are documented and use secure webhook endpoints.
- Users can request deletion of their `memberProfile` by contacting the Job Club admin.

Data collected on onboarding: `name`, `email`, `linkedin`, `github`, `portfolio`, `calendly`.
