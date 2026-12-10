# YSV — pending site update (post-transfer discussion)

Target: https://ysv-website-review.cyborgonacid.chatgpt.site/ (existing Site, last recorded version 107). **No live files have been changed by this package.** The original source tree and publishing controls were not accessible. This is an integration bundle and a standalone local design review, not a full-site export or a new hosted website.

## 1. Site-wide links

The latest instruction supersedes all earlier link preferences: every hyperlink, internal or external, opens in the current tab. Remove the version-107 global link rewriting script/build transform and any `target="_blank"` on anchor or area elements, including dynamic markup. Remove any non-self `<base target>` and replace custom link-click handlers using `window.open` with ordinary anchors or same-tab navigation. Do not change form controls, downloads, menu toggles, same-page anchors or the user's native modifier-click behavior. `components/same-tab-policy.js` provides an optional defensive runtime enhancement after the source fix. `python3 audit_same_tab.py dist` audits rendered HTML. Also manually test dynamically rendered links, ticket destinations, social profiles, blog links, partner logos, and mobile navigation.

Do not revert the whole site to version 106; retain the Resources-style Contact Us hero from version 107 and the rest of the previously approved site.

## 2. Investors page

Use `components/InvestorsPageContent.astro`, `investors.css`, `investors.js`, and `audiences.json` as a starting implementation within the existing Astro repository. The new page has precisely this order:
1. Hero, with Get Your Ticket CTA.
2. Informative Content & Top-Tier Speakers (full-width 16:9 click-to-load YouTube embed, no playback on initial load).
3. Who Is It For? (four investor audiences, no European fund or LP content).
4. Apply to Speak, with CTA to the form anchor.
5. Investor testimonials, slow continuous movement, pause/resume and reduced-motion support.
6. Speaker application form.
7. Existing newsletter and footer unchanged in the shared site layout.

Bind the component props to the existing route constants, verified source assets and actual testimonials. Use the existing site ticket route if present; the official registration URL is https://youngstartup.com/events/vsw27/registration. The local preview uses this official URL. The video is https://www.youtube.com/watch?v=RnGcaDW2o7w, published by Youngstartup Ventures Inc on July 7, 2026. Confirm playback permission and site consent policy on the deployed domain; the local test verifies only the click-to-embed behavior.

Use distinct authentic YSV photographs for the four audience sections and an authentic speaking/panel image for Apply to Speak. The local preview has only two supplied networking photographs, with cropped reuse for illustrative layout and a networking rather than speaking image in the speaking section. Do not treat these as evidence of specific attendee roles. The component accepts all those assets as props. Use the actual official video thumbnail or an authorized YSV image as poster. Replace the three local testimonial excerpts with the existing complete approved testimonials and their verified portraits. Do not invent portraits. The official quotes used for the preview are attributed to Chenoa Farnsworth (Blue Startups), Sonali Vijayavargiya (Augment Ventures) and Dan Burstein (Millennium Technology).

### Speaker form integration

The Astro component intentionally requires the existing `speaker-form` named slot so that form field names, actual category options, validation, backend handlers, privacy behavior and the existing form component are preserved. Ensure precisely 11 controls in the following order (eight required):
- First name* and Last name* (side by side at desktop width, stacked on mobile)
- Job title*
- Corporate email*
- Company name*
- Website URL*
- Category* (use existing verified dropdown options)
- LinkedIn profile
- Previous speaking experience* (textarea)
- Bio (textarea)
- Topic suggestions

Use the scoped `yi-form`, `yi-field` and `yi-full` classes to achieve the established dark background, white inputs and red button; keep the existing form behavior. The preview dropdown choices are illustrative because the original category list could not be retrieved; use the actual category options when integrating. The preview is a local validation demo and sends no data. Do not claim live reCAPTCHA or application delivery.

## 3. Partners hero

Insert `components/PartnerHeroCTA.astro` in the existing “Thank You 2026 Partners” hero beneath its copy. Pass the actual ID of the existing Partnership Enquiry form (or add a stable ID such as `partnership-enquiry` if absent). The red Become a Partner CTA must scroll to the form in the same tab. Preserve all partner logos, published partner categories, tier colors, three filters, and the eight-field form. Do not replace the partner roster or form.

## 4. Integration and QA

Inspect the existing code before merging. Preserve global styles and shared header, newsletter and footer. Avoid introducing duplicate `main` landmarks or heading IDs: adapt the new component wrapper if the layout already provides a `main`. Check typecheck/build/test scripts using the existing lockfile. Test 390px, 768px and desktop widths, link navigation in both desktop and mobile menus, video embed, carousel motion/pause/reduced motion, form validity, and Partners CTA destination. Review the actual page images and portrait mappings. Publish only to the existing ChatGPT Site when the source and publishing controls are available.

## References

- https://www.bitsandpretzels.com/investors (audience structure, adapted without copying their statistics or claims)
- https://youngstartup.com/events/vsw27/ (event context)
- https://youngstartup.com/events/vsw27/registration (official ticket destination)
- https://www.youtube.com/watch?v=RnGcaDW2o7w (official highlights)
- https://youngstartup.com/events/nyvs26/ and https://youngstartup.com/events/vsw26/ (official testimonial excerpts)
- The user's 11-field speaker-form screenshot and two supplied YSV event photographs.
