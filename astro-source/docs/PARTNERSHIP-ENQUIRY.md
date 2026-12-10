# Partnership Enquiry

Updated 10 December 2026 from the user's two reference screenshots. The main `/partners/` enquiry now contains exactly eight visible fields, all required, in the supplied order:

1. Business email
2. First name
3. Last name
4. Job title
5. Phone number
6. Company name
7. Company URL
8. Message

`PartnershipEnquiry.astro` replaces the general sponsor `LeadForm` only on the main Partners page. Business email is full width at the beginning, first and last name share a desktop row, and every other control is full width. At 600px and below the names stack as well. No sample personal details are prefilled. The form matches the SpeakerApplication and Startups newsletter styling: white controls, simple rectangular edges, readable labels, red focus indicators and a full-width red submit button. The surrounding Become a Sponsor section supplies the dark gradient.

The heading is “Partnership Enquiry,” followed by the requested short invitation and a founder application link from `getApplicationAction()`. The 2026 sponsors, their tiers and logos, Become a Sponsor introduction, upcoming summit details and authentic conference photo are retained. The main form no longer includes an event selector or marketing checkbox. Its event and sponsorship intent travel as hidden context. The shared noninteractive reCAPTCHA design badge is consistent with the Investors speaking form. At the user's subsequent request, both the long preview notice and the shorter inline preview note are absent; the Privacy Policy link remains.

## Validation and compatibility

The existing `sponsor` kind now recognizes a split-name partnership enquiry when either first-name or last-name property is present. It requires all eight fields and preserves separate names, job title, phone and company URL alongside the existing receiver properties. A combined `name` remains available for compatibility. Event-page sponsor forms still use their original single-name schema and require none of the new fields.

Phone validation permits international and domestic formats, spaces, parentheses, dots and hyphens, and optional numeric extensions introduced by `ext`, `extension`, `x` or `#`. It checks for seven to fifteen main digits without assuming a country; it does not claim to verify ownership or reachability. Formatting is preserved after trimming outer whitespace. Company URLs require HTTP or HTTPS and reject credentials or whitespace. Both source and published-preview validators share this behavior.

The deployed preview continues to validate only and returns “Preview test passed. Nothing was saved or sent to YSV.” Tests confirm no outbound delivery or storage occurs in that endpoint. The local source backend retains its existing private test-storage behavior.

Replacing the main Partners form removes one standard notice transformation, changing the exporter assertion from ten to nine. The Partners route's integration gate asserts that neither the old preview block nor the short inline note returns. The Worker gate includes a fictional eight-field sponsorship request and confirms the truthful validation-only response. Source and preview unit tests cover all eight required fields, preserved values, diverse phone formats, malformed values and backwards compatibility with the original event sponsor forms.
