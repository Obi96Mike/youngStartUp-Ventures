# Contact page redesign

## Brief and sources

The user requested a simple Contact Us page with the same hero treatment as Resources. Their subsequent screenshot clarified that the form should be centred in one column over a darkened event photograph.

- Design reference, inspected December 10, 2026: https://www.ventureatlanta.org/contact-us/ — a large event photograph beside a straightforward form on white.
- Official content reference, inspected December 10, 2026: https://youngstartup.com/contact-us — a contact form with name, email, company details, industry, message and optional update interests. No telephone number or physical office address was supplied by that page.
- Hero reference: the existing `src/components/ResourceHub.astro` introduction, including its charcoal/red background, centred title, typography, spacing and mobile breakpoint.
- Current photograph: the existing, verified YSV event-hall photograph in `src/data/verified-assets.json`, `/images/startups-banner-desktop-B1huye5A.webp`. Its original source is https://youngstartup.com/events/nyvs26/assets/startups-banner-desktop-B1huye5A.png. This is authentic YSV imagery; it is not the exact photograph visible in the supplied screenshot.

## Design decisions

- A single “Contact Us” hero with one short introduction; no breadcrumbs or added promotional labels.
- A full-panel event photograph behind a single centred form, with a dark overlay, white labels, red field outlines and a thin red outer border, matching the user's latest layout reference.
- Four visible fields: full name, email address, enquiry type and message. Enquiry type uses the existing routing values; the event defaults to general.
- The previous participation links, account guidance and travel sections are removed. The `#enquiry` and `#contact-support` destinations remain valid and lead to the form.
- All four fields remain stacked at every width. The centred form column is at most 440px wide, with responsive side gutters. The photograph covers the whole panel on desktop and mobile.
- Visible labels and controls use 18px type; controls are at least 52px high. The red Send Message button is centred below the fields. Native autocomplete, email keyboard, required-field validation, error hooks and clear keyboard focus are retained.
- The form's heading remains available to assistive technology without repeating the hero visually. No personal information from the screenshot is copied into the form.

## Implementation and behaviour

The page opts into a contact-only variant of the existing `LeadForm`. Shared sponsor, investor, media and subscription forms retain their previous presentation and fields. No validation schema, endpoint or delivery integration changed.

The public review site remains validation-only. Its existing export transforms the preview notice to explain that entries are not saved or sent. The notice is placed below the button, and the successful response continues to describe the actual preview behaviour. Production email delivery is not implied by the button label.

## Verification scope

The centring revision changes layout and presentation only. Field names, validators, the endpoint and preview submission behaviour remain unchanged. Its review checks the centred single-column geometry, image coverage, readable controls, keyboard focus, document overflow and the production export/integration gate.
