# Homepage Newsletter

## Requested Design

The homepage ends with `HomeNewsletter.astro`, immediately before the shared footer. It replaces the former “Your Next Connection Starts Here” participation/event block at the user's request. The hero, audience paths, summit cards, featured speakers, benefits, testimonials and FAQs are preserved.

- Heading: **Join Over 300K Investors and Innovators**, using the established Title Case style and the owner's supplied audience claim.
- Supporting copy: “Sign up now to stay up to date with all our events, news, deals and more!”
- Four fields: first name, last name, audience and corporate email address.
- Audience options: Startup, Investor, Student, Corporate and Consultancy.
- Names and audience are optional; email and newsletter permission are required.
- Clear unsubscribe/privacy copy, an unchecked consent control and a Subscribe button.
- Charcoal background with a subtle red gradient. The numeric emphasis and button use the existing `--brand-red` token, `#d70026`.
- Shared typography roles, visible labels, autocomplete and keyboard focus states. Four columns on wide screens, two on tablets and one on phones.
- `#newsletter` is the main anchor; `#updates` and `#take-part` remain valid aliases.

The current TechBBQ homepage was inspected on 2026-12-10. Its newsletter is a dedicated inline charcoal section above the footer, with the heading, form and consent in one continuous surface. This informed the composition, not its orange palette or exact copy.

## Design-Only Behavior

The owner explicitly requested design only, with no HubSpot connection. The banner therefore uses local browser validation and an honest preview result. Pressing Subscribe does not make a network request, save fields, send an email or activate a subscription. The button is enabled only after its local submit handler is attached; with JavaScript disabled it remains inactive and an explanatory note appears.

The owner’s follow-up requests the standard blue “protected by reCAPTCHA” badge appearance with its white logo panel, and removal of all surrounding preview/inactive wording and separate Google policy links. The badge is a 256 × 60px **visual mockup**, identified as such in its accessible label. No third-party CAPTCHA script is loaded. The logo is served locally from the public asset at https://www.gstatic.com/recaptcha/api2/logo_48.png. All initial visible preview annotations have been removed; the local-only form result is available to assistive technology without adding a visible panel beneath the badge.

If live collection is requested in future, the audience field, consent, mailing-list destination, allowed hostname and bot protection must be connected and verified before treating this design as an operational signup form. The existing original-site HubSpot form was inspected read-only and has names/email but no audience dropdown; it was not embedded or submitted.

## Page-Load Prompt Recommendation

No automatic newsletter modal or slide-in is added. The user asked whether it is advisable, and the recommended default is the permanent inline section. A later experiment could use a small, dismissible desktop invitation after meaningful engagement, without obstructing ticket purchase or application flows. Keep mobile signup inline. Judge any experiment on confirmed subscriptions alongside ticket/application conversion, not email captures alone.

Primary references:

- https://techbbq.dk/
- https://www.nngroup.com/articles/popups/
- https://www.nngroup.com/articles/modal-nonmodal-dialog/
- https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials
- https://knowledge.hubspot.com/forms/how-can-i-share-a-hubspot-form-if-im-using-an-external-site
- https://knowledge.hubspot.com/forms/prevent-spam-form-submissions
- https://developers.google.com/recaptcha/docs/faq

## Verification

- Astro build, 41-route export, inline-script CSP verification and Worker build passed.
- Desktop review confirmed aligned four-column controls and the existing 48px heading role.
- 768px, 390px and 320px framed browser reviews confirmed responsive columns and no horizontal content overflow; phone controls remain 18px text and 58px tall.
- The role menu contains all five requested options. Native validation focuses the required email field; a valid fictional input announces the local-only preview response through its live region.
- The former closing headline is absent. The newsletter is the final homepage section before the shared footer.
- No mailing-list service, CAPTCHA challenge or external submission was invoked.

## Badge Follow-Up

The standard blue/white badge replaces the former text-only reCAPTCHA row. The “design preview” and “not active” copy, the adjacent Google policy links, and the no-JavaScript note are removed from the visible layout at the owner’s explicit request. The unsubscribe/privacy copy above the badge stays in place. No provider connection is added.
