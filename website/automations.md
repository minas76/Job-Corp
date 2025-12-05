# Automations (Zapier / Make)

This document describes the two required automations and example trigger/action mappings.

1) Onboarding Automation (primary)
  - Trigger: Webhook receives onboarding payload (from site onboarding form).
  - Actions:
    - Create `memberProfile` in Sanity via Sanity API (or store payload directly in Sanity studio).
    - Add contact to CRM (HubSpot / Airtable / Notion) with tags and missing-assets metadata.
    - Send personalized welcome email (use SendGrid/Gmail) with checklist (Zapier template uses missing-assets list to build checklist).
    - Post introduction to Discord channel via Discord webhook: formatted message with name, program year, and ask for mentor assignment.

2) Event Publication Broadcast (secondary)
  - Trigger: New `event` published in Sanity (via webhook to Zapier/Make).
  - Actions:
    - Add event to CRM calendar or marketing list.
    - Post announcement to Discord and Twitter/X (optional).

Security: Use secret keys stored in Zapier/Make and secure webhook endpoints (e.g., Netlify functions). Log all automation runs for auditing.
