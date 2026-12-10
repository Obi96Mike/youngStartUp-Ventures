# About page redesign

## Refined brief

Rebuild `/about-us/` as a photo-led introduction to youngStartup Ventures using the homepage's typography, white surfaces and charcoal sections. The hero introduces the company with an authentic event photograph and the user's wording about hosting events, connecting early-stage companies with active investors, and meeting the right people. It contains no buttons or ticket promotion. The rest of the page explains the company story and impact, shows a real Venture Summit film, offers Attend / Pitch / Partner paths, introduces the team and closes with a newsletter signup.

The opening photograph fills the entire hero from edge to edge, with left-aligned company copy over a dark gradient for readability. On smaller screens, the introduction sits below a clear area of the photograph; the image continues behind the text under a darker bottom gradient. The following sequence draws on TechBBQ's About page: centered company introduction, summit film, impact figures, three purpose panels and a horizontally scrolling gallery. Use 4YFN's alternating image-and-copy community bands for Attend / Pitch / Partner and closely packed team cards. Keep youngStartup's own content, photographs, navigation and design tokens.

## Source content and media

- Company description and community impact: https://youngstartup.com/about-us
- Established in 1999: https://www.linkedin.com/company/youngstartup-ventures
- Newsletter headline and CTA: https://youngstartup.com/ — “Join over 300K investors and innovators”; “Subscribe Now”.
- Joe Benjamin's Founder & CEO role: https://www.youngstartup.com/events/newengland2018/ (official historical event source), with current CEO attribution at https://www.youngstartup.com/events/nyvs23/agenda/0.
- Current hero: the user's supplied networking photograph, `NYVS26_1 (161).webp`, copied unchanged to `public/images/about/nyvs26-networking-hero.webp` (1024 × 683 pixels; 41,886 bytes; SHA-256 `26ff13b3a01091139c80c27a8f165cb8c0cb4aa42f88aa461ee13244e327689d`). The About page's social image uses the same asset.
- Current Joe portrait: the user's supplied speaking photograph, `Screenshot 2026-12-10 at 18.58.00.webp`, copied unchanged to `public/images/about/joe-benjamin-speaking.webp` (271 × 299 pixels).
- Previous Joe portrait: https://youngstartup.io/storage/uploads/speaker_headshots/headshot_Joe_Benjamin_2023_02_12_11_13_15.png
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
- The hero heading is “We are youngStartup Ventures.” The supporting introduction starts “We host events.” and retains the user's wording about innovative early-stage companies, active investors and like-minded individuals. The photograph spans the complete hero width and height behind the text, with a dark gradient and no hero buttons; sitewide navigation remains available.
- The team section has the site's light blue background. Each portrait fills the complete card, with square edges and no circular inset. A stable dark gradient rises from the bottom, carrying a subtle red tone behind the name, role and LinkedIn link. The photograph remains visible above the text.
- Team cards fill their grid tracks, with 12px desktop gaps and 10px phone gaps. Names remain at least 18px on phones and can wrap at narrow widths. A 44px LinkedIn icon link sits to the right of each role and opens the verified profile in a new tab with `noopener noreferrer` and an accessible label. The narrowest phone layout reduces only the gap beside the icon, preserving readable type and the touch target.
- Attend / Pitch / Partner use alternating dark / white / dark full-width bands with an authentic event photograph beside the copy; photographs appear before the copy on phones. The partner band's existing destination and stable `sponsor` identifier are retained.
- The gallery uses verified frames from YSV's official montage. Exact photographed event editions are unverified, so the captions and alt text do not assign them a year.
- Body text uses existing shared 18px mobile / 20px desktop tokens. Major headings use the same site type scale. The large `25+` follows the existing homepage treatment.
- The summit video loads its YouTube iframe only after the visitor clicks. Closing removes the iframe and restores focus to the play button. The player has a descriptive title and an optional external fallback.
- The below-video caption “Inside Venture Summit West 2026” and the “3 min 33 sec” duration are removed at the user's request. Playback controls and accessible player labels are retained.
- Newsletter fields use the site's existing validation-only preview endpoint. The form explicitly says entries are checked but not saved or subscribed. No subscription delivery or storage integration is implied.
- Ticket, pitch and partnership destinations are derived from the current featured summit so the page remains consistent with site navigation.

## Supplied networking hero — 2026-12-10

- Replaced the previous panoramic hero photograph with the exact user-supplied networking image. The image fills the complete hero using `object-fit: cover` and accurate 1024 × 683 intrinsic dimensions; the source file is not cropped or recompressed.
- The desktop crop favors the upper portion of the photograph to retain the group's faces at wide aspect ratios. A left-to-right overlay keeps the existing company introduction readable while revealing the central and right-hand attendees.
- At 900px and below, the copy sits toward the bottom of the full-image hero, leaving an image area above it. The crop follows the central group, and the overlay darkens downward behind the copy. The section grows with wrapped text.
- Company introduction wording, the absence of hero buttons, the team portraits and the video frame are preserved. About's generic participation title, action and section label now use Partner wording.

## Full-width hero and clean video frame — 2026-12-10

- The photograph now fills the complete hero behind the company introduction, with a dark gradient for readability and no hero actions.
- Desktop preview measurements confirmed identical hero and photograph bounds: 1348 × 640 pixels, reaching both viewport edges, with no horizontal overflow.
- The caption and duration beneath the video are absent from the rendered page.
- A repeat team-image audit confirmed that the source and packaged speaking portrait exactly match the user's uploaded image. All eight team cards reference this asset; the old circular portrait has no references in the About export.

## Earlier company introduction and full-image cards — 2026-12-10

- Desktop browser review confirmed the image-and-text hero, the company introduction and zero links or buttons inside the hero.
- Team photographs loaded in all eight existing cards. Cards have square corners, full-area portraits and a stable bottom gradient; every LinkedIn target remains 44px wide.
- The current desktop layout has no horizontal document overflow. Existing single-column hero and two-column team breakpoints are retained for narrower screens.

## Earlier team color and profile-link refinement — 2026-12-10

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
