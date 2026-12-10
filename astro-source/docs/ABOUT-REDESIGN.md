# About page redesign

## Refined brief

Rebuild `/about-us/` as a photo-led introduction to youngStartup Ventures using the homepage's typography, ticket-button red, white surfaces and charcoal sections. Lead with a ticket CTA, explain the company story and impact, show a real Venture Summit film, offer clear Attend / Pitch / Sponsor paths, introduce the team and close with a newsletter signup.

Borrow the sequence and generous imagery of TechBBQ, the participation-panel structure of Venture Atlanta and the portrait-led team treatment of Latitude59. Keep youngStartup's own content, photographs, navigation and design tokens.

## Source content and media

- Company description and community impact: https://youngstartup.com/about-us
- Established in 1999: https://www.linkedin.com/company/youngstartup-ventures
- Newsletter headline and CTA: https://youngstartup.com/ — “Join over 300K investors and innovators”; “Subscribe Now”.
- Joe Benjamin's Founder & CEO role: https://www.youngstartup.com/events/newengland2018/ (official historical event source), with current CEO attribution at https://www.youngstartup.com/events/nyvs23/agenda/0.
- Official Joe portrait: https://youngstartup.io/storage/uploads/speaker_headshots/headshot_Joe_Benjamin_2023_02_12_11_13_15.png
- Film: https://www.youtube.com/watch?v=RnGcaDW2o7w — Venture Summit West 2026, Youngstartup Ventures Inc, approximately 3 minutes 33 seconds.
- Film poster: https://i.ytimg.com/vi/RnGcaDW2o7w/sddefault.jpg (640×480 source with letterboxing; larger official variants returned 404).
- Existing event photographs reuse the source/provenance already tracked in `src/data/verified-assets.json`.

## References

- https://techbbq.dk/about-us/
- https://www.ventureatlanta.org/who-we-are/
- https://latitude59.ee/about/

## Decisions

- Eight identical Joe Benjamin cards are intentional temporary layout placeholders explicitly requested by the user: four columns and two rows on desktop; two columns on phones. They do not represent eight different staff members.
- Body text uses existing shared 18px mobile / 20px desktop tokens. Major headings use the same site type scale. The large `25+` follows the existing homepage treatment.
- The summit video loads its YouTube iframe only after the visitor clicks. Closing removes the iframe and restores focus to the play button. The player has a descriptive title and an optional external fallback.
- Newsletter fields use the site's existing validation-only preview endpoint. The form explicitly says entries are checked but not saved or subscribed. No subscription delivery or storage integration is implied.
- Ticket, pitch and sponsorship destinations are derived from the current featured summit so the page remains consistent with site navigation.

## Validation

- Astro check: 135 files; zero errors, warnings or hints.
- Production Astro build completed.
- Eleven existing preview-form tests passed.
- Fourteen existing registration pricing/event-content tests passed for the accompanying Silver / Gold / Platinum naming change.
- Browser layout review at desktop plus 768px, 390px and 320px wrappers: no horizontal document overflow. Phone body copy remains 18px. Team columns switch as intended.
- Reviewed desktop story, impact figures, participation panels, team portraits and newsletter; checked the phone signup layout and 320px Gold heading/badge and Platinum selection dialog.
- Local inline player frame and controls loaded; actual stream remained at zero in the review browser. Closing removes the frame and returns focus correctly. Hosted playback is checked separately after publication; avoid treating iframe load as proof of video playback.
