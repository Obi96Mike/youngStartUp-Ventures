# Contact page redesign

## Brief and sources

The user requested a simple Contact Us page with the same hero treatment as Resources and a centred form. The latest revision changes the form section to a clean white background, keeping its established layout and field order.

- Design reference, inspected December 10, 2026: https://www.ventureatlanta.org/contact-us/ — a large event photograph beside a straightforward form on white.
- Official content reference, inspected December 10, 2026: https://youngstartup.com/contact-us — a contact form with name, email, company details, industry, message and optional update interests. No telephone number or physical office address was supplied by that page.
- Hero reference: the existing `src/components/ResourceHub.astro` introduction, including its charcoal/red background, centred title, typography, spacing and mobile breakpoint.
- The prior form background used the verified YSV event-hall photograph `/images/startups-banner-desktop-B1huye5A.webp`. The latest white-background revision removes it from the visible form area; it remains the page's social-sharing image.

## Design decisions

- A single “Contact Us” hero with one short introduction; no breadcrumbs or added promotional labels.
- A white form section with a single centred form, dark labels and entered text, red field outlines and a thin red outer border. The Resources-style hero remains above it.
- The requested fields are first name, last name, email address, company URL, company name, industry and message, in that order. First and last name share a row on larger screens and stack on mobile. All other fields span the full form width. The event and enquiry type default to general in hidden fields.
- The industry choices match the reference: AI, Cleantech, Digital Health, Fintech, Life Sciences/BioTech, Medtech and Tech. Company name and industry remain optional; names, email, company URL and message are required.
- Two unchecked, optional choices follow the message: email updates on upcoming Summits and VC News, and information about presenting at the next Summit. The choices remain independent and are not preselected.
- The previous participation links, account guidance and travel sections are removed. The `#enquiry` and `#contact-support` destinations remain valid and lead to the form.
- The centred form column is at most 440px wide, with responsive side gutters and a white background on desktop and mobile.
- Visible labels and controls use 18px type; controls are at least 52px high. The red Send Message button is centred below the fields. Native autocomplete, email keyboard, required-field validation, error hooks and clear keyboard focus are retained.
- The form's heading remains available to assistive technology without repeating the hero visually. No personal information from the screenshot is copied into the form.

## Implementation and behaviour

The page opts into a contact-only variant of the existing `LeadForm`. Shared sponsor, investor, media and subscription forms retain their previous presentation and fields. Both the Astro validator and the published-preview validator now accept the expanded contact details. First and last names are also combined into the existing name property for downstream compatibility. Company URLs are limited to HTTP/HTTPS URLs without embedded credentials, and industry choices are validated against the specified list.

The new `RecaptchaPreview` component matches the newsletter cards' badge layout using their existing local logo. The newsletter currently has a design-only badge rather than an active integration. At the user's request, the contact badge displays the reCAPTCHA name and logo without the visible “Preview only” subtitle. Its accessible label continues to describe its actual preview status. It does not claim active verification, call Google or simulate a completed CAPTCHA. Live reCAPTCHA verification still requires a production integration.

The public review site remains validation-only. At the user's request, the Contact form no longer displays the preview notice below its button. The successful response continues to describe the actual preview behaviour, and notices elsewhere on the site remain unchanged. Production email delivery is not implied by the button label.

## Verification scope

Verification covers the requested field order, desktop name-pair alignment, independent checkbox handling, supported industry choices, required fields and invalid URL handling. The existing form tests check both expanded contact submissions and legacy forms. The endpoint and preview-only submission behaviour remain unchanged.
