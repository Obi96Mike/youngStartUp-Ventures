# Contact page redesign

## Brief and sources

The user requested a simple Contact Us page with the same hero treatment as Resources and an image-and-form body inspired by Venture Atlanta.

- Design reference, inspected December 10, 2026: https://www.ventureatlanta.org/contact-us/ — a large event photograph beside a straightforward form on white.
- Official content reference, inspected December 10, 2026: https://youngstartup.com/contact-us — a contact form with name, email, company details, industry, message and optional update interests. No telephone number or physical office address was supplied by that page.
- Hero reference: the existing `src/components/ResourceHub.astro` introduction, including its charcoal/red background, centred title, typography, spacing and mobile breakpoint.
- Photograph: the existing, verified YSV networking photograph in `src/data/verified-assets.json`, `/images/matchmaking-D3nMfirn.webp`. Its original source is https://youngstartup.com/events/nyvs26/assets/matchmaking-D3nMfirn.png.

## Design decisions

- A single “Contact Us” hero with one short introduction; no breadcrumbs or added promotional labels.
- A full-height photograph on the left and a white form on the right, using YSV typography and brand red.
- Four visible fields: full name, email address, enquiry type and message. Enquiry type uses the existing routing values; the event defaults to general.
- The previous participation links, account guidance and travel sections are removed. The `#enquiry` and `#contact-support` destinations remain valid and lead to the form.
- At smaller widths, the form comes first in a single-column layout, followed by the photograph. Fields stack on phones and narrow form containers.
- Visible labels and controls use 18px type; controls are at least 54px high. Native autocomplete, email keyboard, required-field validation, error hooks and clear keyboard focus are retained.

## Implementation and behaviour

The page opts into a contact-only variant of the existing `LeadForm`. Shared sponsor, investor, media and subscription forms retain their previous presentation and fields. No validation schema, endpoint or delivery integration changed.

The public review site remains validation-only. Its existing export transforms the preview notice to explain that entries are not saved or sent. The notice is placed below the button, and the successful response continues to describe the actual preview behaviour. Production email delivery is not implied by the button label.

## Preview verification

- Desktop review confirmed the centred hero, two-column photograph/form composition, readable labels and no horizontal document overflow.
- The name/email fields appear side by side at desktop width. Controls measured 55px high with 18px text; the message area measured 170px high.
- Submitting the empty form stopped at the required name field, displayed its native validation message and focused the field. No submission was made during this check.
- Existing published-preview form tests passed: 11/11.
