# Investors: Apply to Speak

Updated 10 December 2026 at the user's request. The new form is the final content section on `/investors/`, after the existing investor information, participation enquiry and founder guidance. It does not replace the investor participation enquiry.

## Content and design

The user's screenshot supplies eleven fields: first name, last name, job title, corporate email, company name, website URL, category, LinkedIn profile, previous speaking experience, bio and topic suggestions. The first seven and previous speaking experience are required; LinkedIn, bio and topics are optional. No screenshot values are prefilled.

`SpeakerApplication.astro` follows the form on `/startups/` (`HomeNewsletter.astro`): a dark background with a subtle red gradient, split introduction and form on desktop, white controls, restrained rectangular corners, generous label spacing and a red full-width submit button. First and last name share a desktop row. The section and all fields stack on smaller screens. Error messages, focus outlines, live status, a retry action and native validation are retained. The founder link uses `getApplicationAction()` and currently points to `/events/vsw27/apply/`.

## Category source

The exact options were read from the official live Apply to Speak form at:

https://www.youngstartup.com/events/nyvs23/speakers

Source retrieval: 10 December 2026. The current old-edition page uses the same eleven-field form in the supplied screenshot. Its values are Service Provider, Press (manual), Startup, Investor, and University Venture Fund (manual). The two internal “(manual)” suffixes are removed from the public labels, while the original values remain in the validation allowlist. These values are form categories, not a claim about confirmed speakers or approved eligibility.

## Form contract

The new `speaker` kind uses intent `speaking`. Both source and published-preview validators require all eight mandatory fields and preserve all eleven normalized values. The receiver's `name` is derived from first and last name, and `message` copies previous speaking experience for compatibility. Optional data remains in dedicated properties rather than being collapsed into a message. Company and LinkedIn URLs reject unsafe protocols, embedded credentials and whitespace; LinkedIn URLs must use the actual linkedin.com domain or one of its subdomains. Text limits match the controls.

The existing preview endpoint still only validates entries. It does not store or deliver applications. Success says: “Preview test passed. Nothing was saved or sent to YSV.” The local source backend retains its existing private test storage behavior. No outbound forms were submitted while inspecting the original page. The shared reCAPTCHA component remains a noninteractive design badge, not live verification.

The new concise note (“This preview checks your entries without sending them to YSV.”) is valid for both preview runtimes. The subsequent main Partners form replacement brings the remaining standard notice transformations to nine. The only shared `LeadForm.astro` changes narrow the type of its existing kinds with `Exclude<LeadKind, 'speaker'>`; the separate speaker component owns the new layout.

## Validation

Focused source and preview form suites cover all eleven preserved values, eight required fields, the complete category allowlist, optional empty fields, invalid field types/lengths, URL validation, source storage and preview no-storage/no-delivery behavior. The Worker integration check also submits a fictional speaker payload to the bundled validation endpoint. Root performs the final Astro build, export, browser review and publication with the concurrent Contact and Partners work.
