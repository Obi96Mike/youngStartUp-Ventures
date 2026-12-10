# About page redesign

## Refined brief

Rebuild `/about-us/` as a photo-led introduction to youngStartup Ventures using the homepage's typography, ticket-button red, white surfaces and charcoal sections. Lead with a ticket CTA, explain the company story and impact, show a real Venture Summit film, offer clear Attend / Pitch / Sponsor paths, introduce the team and close with a newsletter signup.

Follow TechBBQ's About sequence from the opening statement through the photograph strip before its History section: left-aligned opening and ticket CTA, a wide event photo, centered company introduction, summit film, impact figures, three purpose panels and a horizontally scrolling gallery. Use 4YFN's alternating image-and-copy community bands for Attend / Pitch / Sponsor, and TechBBQ's closely packed complete team cards. Keep youngStartup's own content, photographs, navigation and design tokens.

## Source content and media

- Company description and community impact: https://youngstartup.com/about-us
- Established in 1999: https://www.linkedin.com/company/youngstartup-ventures
- Newsletter headline and CTA: https://youngstartup.com/ — “Join over 300K investors and innovators”; “Subscribe Now”.
- Joe Benjamin's Founder & CEO role: https://www.youngstartup.com/events/newengland2018/ (official historical event source), with current CEO attribution at https://www.youngstartup.com/events/nyvs23/agenda/0.
- Official Joe portrait: https://youngstartup.io/storage/uploads/speaker_headshots/headshot_Joe_Benjamin_2023_02_12_11_13_15.png
- Joe Benjamin's LinkedIn profile: https://www.linkedin.com/in/joe-benjamin — verified through the official youngStartup Ventures company page and the public profile search result.
- Film: https://www.youtube.com/watch?v=RnGcaDW2o7w — Venture Summit West 2026, Youngstartup Ventures Inc, approximately 3 minutes 33 seconds.
- Film poster: https://i.ytimg.com/vi/RnGcaDW2o7w/sddefault.jpg (640×480 source with letterboxing; larger official variants returned 404).
- Existing event photographs reuse the source/provenance already tracked in `src/data/verified-assets.json`.

## References

- https://techbbq.dk/about-us/
- https://techbbq.dk/team/
- https://www.4yfn.com/about
- https://www.ventureatlanta.org/who-we-are/
- https://latitude59.ee/about/

## Decisions

- Eight identical Joe Benjamin cards are intentional temporary layout placeholders explicitly requested by the user: four columns and two rows on desktop; two columns on phones. They do not represent eight different staff members.
- The team section has the site's light blue background. Each color portrait, name and role is inside one black card, with a subtle red gradient rising from the bottom. Hover and keyboard focus increase its opacity slightly, using the same #D70026 brand red as Get Tickets. The redundant introductory sentence is removed.
- Team cards fill their grid tracks, with 12px desktop gaps and 10px phone gaps. Names remain at least 18px on phones and can wrap at narrow widths. A 44px LinkedIn icon link sits to the right of each role and opens the verified profile in a new tab with `noopener noreferrer` and an accessible label. The narrowest phone layout reduces only the gap beside the icon, preserving readable type and the touch target.
- Attend / Pitch / Sponsor now use alternating dark / white / dark full-width bands with an authentic event photograph beside the copy; photographs appear before the copy on phones.
- The gallery uses verified frames from YSV's official montage. Exact photographed event editions are unverified, so the captions and alt text do not assign them a year.
- Body text uses existing shared 18px mobile / 20px desktop tokens. Major headings use the same site type scale. The large `25+` follows the existing homepage treatment.
- The summit video loads its YouTube iframe only after the visitor clicks. Closing removes the iframe and restores focus to the play button. The player has a descriptive title and an optional external fallback.
- Newsletter fields use the site's existing validation-only preview endpoint. The form explicitly says entries are checked but not saved or subscribed. No subscription delivery or storage integration is implied.
- Ticket, pitch and sponsorship destinations are derived from the current featured summit so the page remains consistent with site navigation.

## Team color and profile-link refinement — 2026-12-10

- Astro check: 150 files; zero errors, warnings or hints. Production Astro build and static export completed.
- Browser layout checks at 320, 390, 768, 1024, 1440 and 1920px showed no horizontal document overflow. Team cards retain four desktop columns and two phone/tablet columns.
- After the narrow-phone spacing adjustment, role text fits at 320px and 390px while every LinkedIn target remains 44 × 44px. All eight portraits loaded in the phone review.
- Desktop review confirmed the light blue section, black cards and restrained red gradient. The removed introductory sentence is absent. Every profile link uses the verified destination, opens a new tab and carries `noopener noreferrer`.

## Earlier refinement validation — 2026-12-10

- Astro check: 138 files; zero errors, warnings or hints.
- Browser review of the desktop opening, photo gallery, purpose cards, team and checkout testimonials.
- About layout checked in 768px, 390px and 320px wrappers: no horizontal document overflow; the team remains two columns, with 18px names on phones and no clipped text. All team portraits loaded.
- Desktop team cards measured 301px wide with a 12px gap. The hovered card's gradient was visibly contained, and its pseudo-element opacity reached 1.
- The gallery moved horizontally using the keyboard; document width remained unchanged.
- Four registration testimonial cards use existing complete, verbatim quotations and genuine circular portraits. At 390px and 320px, every quotation has equal scroll/client height, no line clamp and 18px copy. Cards remain equal height at each viewport, and contain no links.

## Previous implementation validation

- Astro check: 135 files; zero errors, warnings or hints.
- Production Astro build completed.
- Eleven existing preview-form tests passed.
- Fourteen existing registration pricing/event-content tests passed for the accompanying Silver / Gold / Platinum naming change.
- Browser layout review at desktop plus 768px, 390px and 320px wrappers: no horizontal document overflow. Phone body copy remains 18px. Team columns switch as intended.
- Reviewed desktop story, impact figures, participation panels, team portraits and newsletter; checked the phone signup layout and 320px Gold heading/badge and Platinum selection dialog.
- Local inline player frame and controls loaded; actual stream remained at zero in the review browser. Closing removes the frame and returns focus correctly. Hosted playback is checked separately after publication; avoid treating iframe load as proof of video playback.
