# Homepage proof and summit layout preview

Prepared 8 December 2026 in response to the owner's request to see the proposed arrangement first.

## Review route

`/homepage-preview/` renders the proposed homepage using the same hero, brand copy, audience paths, benefits, testimonials and audience FAQs as the main homepage. It is explicitly noindexed and excluded from the sitemap. The three-row VC logo slider is now included on both `/` and `/homepage-preview/`, immediately below the hero. The main homepage retains the completed countdown cleanup; the additional keynote and summit layout remains available on the preview route for review.

The proposal introduces:

1. A continuously moving three-row VC logo slider immediately below the hero, now also applied to the main homepage. Only the heading “Trusted By Top VCs” appears above the logos; there is no supporting sentence or Previous/Next control.
2. A larger current-summit feature followed by three past-edition links.
3. Six past keynote speakers with original portraits, historical role/company text and original company logos, replacing the four historical investor profiles in this preview.
4. A clear internal link from those past keynotes to the selected current summit's speaker and investor information.

The proposed order is hero, VC trust section, YSV introduction, current and past summits, benefits, audience paths, startup participation, past keynotes and current-speaker link, testimonials, FAQs, updates, footer. The preview's update action links to the existing summit update form; it does not create another form instance.

## Shared homepage alignment

Both home routes opt into `wideHomepage` in BaseLayout. This sets one inherited outer width and side gutter for the header logo, hero content, VC heading, main content containers, testimonial heading, preview-only summit/keynote sections and footer. The outer containers use the available page width. The gutter is `clamp(1.5rem, 4vw, 6rem)`, with `1.25rem` at viewport widths up to 600px. At standard font settings, this is 20px at 390px, about 31px at 768px, 58px at 1440px, 77px at 1920px and 96px at 2560px.

Video, the moving VC logo rows and section backgrounds span the page. The VC heading follows the shared text gutter. Paragraphs keep readable maximum widths, including explicit 640px caps on benefit answers and closing copy. The testimonial quote and its controls align to the shared left edge while retaining their narrower reading widths. Internal card padding remains part of each card's layout. Other page types retain their existing container defaults through CSS variable fallbacks.

## Source evidence and assets

### Visual About section

The owner's 8 December refinement replaces the paragraph-heavy company introduction on both home routes with a visual About teaser. It contains one H2 composed of an oversized red “25+” and “years connecting founders and investors.” Four published impact figures follow: 2,300+ Investors, 9,000+ 1:1 Meetings, 5,000+ Startups and 60,000+ Attendees. Each metric counts from zero to its published total over one second, with a gentle ease-out, when at least 75% of that individual numeral first enters the viewport. The observer watches the number itself, excluding surrounding padding and the label, to make the effect apparent as the visitor scrolls down. It runs once per page load, so the lower row on mobile retains its own entrance. The large “25+” stays static, and the metric wrapper has no simultaneous entrance translation.

Initial HTML contains the final values. No-script, unsupported-observer and reduced-motion visits retain those totals immediately. Screen readers receive the final value and its plus sign once; the changing visual number and hidden width reserve are excluded from assistive technology. Tabular numerals and a final-width reserve keep the plus signs in place. Leaving the viewport, hiding the page or blurring the window settles only counters that have already started, preserving unseen metrics. A change to reduced motion settles all metrics. There is no repeating animation, live-region announcement or added pause control. The About page uses the shared component's static default. Controller: `src/scripts/impact-countup.ts`.

The history is supported by YSV's official company profile at https://www.linkedin.com/company/youngstartup-ventures, which states Founded 1999 and over 25 years. The impact labels and values are from https://youngstartup.com/about-us and are retained without claiming unique people, funding outcomes or a reporting period. Provenance and the deliberately unknown counting fields are recorded in `src/data/organisation-impact.ts`. The About page repeats the same shared statistics and explains their organisation-wide context.

Nine authentic event images follow in one horizontal slider with equal 4:3 frames: five original published photographs and four stills from YSV's already-acquired official event montage. The new stills show an audience, a three-person conversation, a panelist and a networking area. They retain the video's native 1280×720 frames, natural colours and individually reviewed focal positions. The four WebP additions total 294,598 bytes. Source URL, video hash, timestamps, dimensions and output hashes are recorded in `src/data/conference-gallery-additions.json`; the curated order is in `src/data/conference-gallery.ts`. The source montage is published at https://youngstartup.com/events/vsw27/assets/backgroundvideo4-BWgSeKMm.mp4. Its scenes are not labelled as the future 2027 event; exact pictured editions and years remain unknown.

The slider shows four photographs on desktop, approximately two on tablet, and one with the next frame peeking in on mobile. Native swipe and trackpad scrolling are preserved. Mouse dragging, viewport-focused Left/Right/Home/End keys and discreet clickable position bars provide additional navigation. The bars appear only when the content overflows and JavaScript has initialized, with labels describing the actual visible group. Each mobile image has its own reachable position; desktop positions move by a visible group and the final position clamps to the end. The current bar updates quietly during scrolling. Explicit keyboard/button navigation has a short screen-reader status message. Resizing retains focus within the control group or returns it to the viewport when no controls are needed.

The owner's subsequent request adds automatic sliding by one photograph after a five-second dwell. The direction reverses at each end, keeping each movement short. Automatic positions are separate from grouped manual pagination, so the desktop gallery advances one image at a time while its position buttons still select visible groups. Movement starts only while the gallery is in view and pauses when the photo viewport is hovered, the gallery leaves view or the document is hidden. Returning from a temporary pause starts a fresh dwell. Keyboard focus and manual navigation stop automatic movement until the visitor selects Play photos. Automatic steps do not write into the live status announcement.

A small underlined Pause photos / Play photos text button supplies a persistent motion control. It is first in the gallery's keyboard order while CSS positions it beside the footer markers. On mobile the markers occupy their own row, with the motion text and About us link below. Minimum row heights reserve space before JavaScript reveals the controls. The button's intended pointer action is captured before focus changes the playback state, preventing a Pause click from accidentally restarting the gallery. Reduced-motion preferences keep the gallery manual and hide the automatic-motion control; returning to an unrestricted motion preference requires an explicit Play action.

Following a reported playback stall, the scheduler now retains an existing eligible deadline through scroll and layout notifications. Completed automatic movement clears its target, and recalculation cancels any unfinished movement before measuring. Initial hover detection is restricted to hover-capable devices; selecting Play clears an existing hover suspension until a new pointer entry. Touch gestures are classified by actual pointer direction, so programmatic settling cannot turn a vertical page swipe into a persistent pause. A visible embedded preview remains eligible after window blur; offscreen and hidden-document suspension still applies, and blur releases active pointer state.

All nine images are server-rendered with descriptive alternatives, intrinsic dimensions and lazy loading. The full list remains available through native scrolling without JavaScript. JavaScript respects reduced-motion preferences when selecting smooth scrolling; fine-pointer image hover adds a 1.025 scale only when reduced motion is not requested. Position buttons have at least 24px width and 44px height, visible focus and an active-state change in both height and colour. References: https://www.w3.org/WAI/ARIA/apg/patterns/carousel/ and https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html. These implementation choices do not establish full WCAG conformance.

The sole teaser CTA is “About us”, linking internally to `/about-us/` beside or below the slider controls. The section has no eyebrow, visible photograph captions or body paragraphs. It uses the approved shared homepage gutter, warm light background, dark numbers, restrained rules and the existing #d70026 accent. Type scales to the statistics container to protect the capped About-page layout at wider viewport sizes. Components: `VisualAbout.astro`, `OrganisationImpactStats.astro` and `ConferencePhotoSlider.astro`; slider controller: `src/scripts/conference-photo-slider.ts`.

The official corporate homepage explicitly publishes both **TRUSTED BY TOP VCS** and **PAST KEYNOTE SPEAKERS**. Its public application bundle was read as text to locate the exact original asset references. Fetched JavaScript was never executed.

- Corporate source: https://youngstartup.com/
- Published bundle: https://youngstartup.com/static/js/main.0761bb41.js
- Bundle SHA-256: `68a3ef4b4d0676f475a5ba82e84cc5caaf1a5cb652afb8b2a13485844f9e1050`
- Integrated records and per-asset hashes: `src/data/homepage-proof.json`
- Original local assets: `public/images/homepage-proof/`

The six keynote cards are Peter Thiel (PayPal), Uri Levine (Waze), Bob Metcalfe (3Com), Jeff Hoffman (Priceline), Eric Ly (LinkedIn) and Nick Sears (Android). No keynote edition/year is invented. Eric Ly is presented as a historical co-founder, without repeating the ambiguous source's “CEO” label beside LinkedIn. Bob Metcalfe's company capitalisation is normalized to 3Com. Ram Shriram remains in the complete existing keynote history; his source has a Google/Sherpalo logo mismatch, so he is not included among the six image cards.

The original 18 VC logos come from the corporate homepage's general trust collection. Eighteen additional firms are represented in the published New York Venture Summit 2026 investor roster, bringing the collection to 36. Each addition was matched to its named representative in the fresh official NYVS26 bundle; logo assets come directly from the firm's own website. The collection does not identify confirmed current-summit attendees or event-specific sponsorship. A published roster is not a check-in record.

- New York source: https://youngstartup.com/events/nyvs26/
- Published NY bundle: https://youngstartup.com/events/nyvs26/assets/index-U1Zzs1-g.js
- NY bundle SHA-256: `a547678fa54b8523826b20601887d241f0e09aaa438212cf909cc9dc3cd85074`
- Integrated firm evidence, representative names, original logo sources and asset hashes: `src/data/nyvs26-vc-firms.json`

All 36 firms use a white presentation on the dark section. Downloaded source artwork remains unchanged. Antler and Woven are rendered as inline SVG using every original path from their local assets. Antler has a black backing precisely beneath its white square, making the existing A cutout solid black. Woven retains all five symbol segments and its complete wordmark; narrow dark seams distinguish the white symbol segments, and the previous symbol crop is removed. These are display adaptations, not new official brand assets. Draper Dragon and Two Bear Capital use a threshold and screen blend against an isolated matching backdrop, retaining their white symbols and lettering while removing the coloured fields. The Revolution monogram is accompanied by its white company-name label. The 18 downloaded files total 201,478 bytes.

The current summit reads its dates, venue, location and destinations from the central event record. Past editions use existing records: New York 2026 has a local event page; West 2026 and New England 2025 link to the existing local archive. There are no old-site navigation handoffs in the preview.

The current-event speaker link leads to `/events/vsw27/speakers/` while that edition is featured. The currently approved per-edition participant collection is empty; that page distinguishes recent historical profiles from current-edition information. The prototype does not promote past keynotes or corporate trust logos into the 2027 roster.

## Slider and accessibility behavior

The 36 logos are server-rendered in three explicitly ordered lists of 12. Row order prioritises recognisable broad technology investors, followed by established platforms and corporate venture groups, then specialist firms. This is an editorial homepage hierarchy based on brand recognition and industry profile, not an objective ranking of returns, investment quality or suitability. There are no visible rank numbers or row labels.

Each list has an equal-width visual copy, hidden from assistive technology, to create a continuous loop without a reset jump. Each animated track is at least twice its viewport width; its two groups and their logo cells grow equally, so wider screens do not expose an empty segment. Reduced-motion mode resets that sizing along with animation. The middle row moves in the opposite direction; row loops take 80, 88 and 84 seconds. Original lists remain the only accessible copies, with firm-name alternatives or the equivalent visible text. The section has no Previous/Next buttons or visible pause control.

Logo cells are 200 × 80px on desktop and 160 × 80px on mobile. Following the owner's further spacing refinement, horizontal gaps are 40px on desktop and 32px on mobile, with 32px between rows on desktop and 28px on mobile. The heading-to-logo gap is 56px on desktop and 40px at widths up to 600px. This larger, separate heading gap distinguishes the title from the logo collection. Logo canvases retain their own internal whitespace, so optical gaps naturally differ between marks.

Movement pauses on hover or keyboard focus, when the section is offscreen, or while the page is hidden. Touch gives the logo area focus and pauses it. Escape stops motion persistently and exposes native horizontal scrolling; Enter resumes automatic movement after focus leaves the area. Reduced-motion preferences and no-JavaScript mode expose all original logos through native horizontal scrolling, with duplicates hidden. Screen-reader instructions reflect the current mode. Browser/device and assistive-technology review remain pending, so these measures are not a full WCAG conformance claim.

Original image dimensions are set and assets are locally hosted. The small trust-logo collection loads eagerly to avoid blank slots during movement; keynote portraits still load lazily. Portrait alternatives are empty because the adjacent text names the person. The site retains the existing video control separately from the removed timer control.

## Selected corporate gradients

Static charcoal, slate and muted teal gradients add depth to three existing homepage treatments: the current-summit feature, the investor-profile card bodies and the updates panel. They do not replace the light sections or the solid VC logo backdrop. The preview's current-summit copy panel uses the feature gradient with 24–32px internal padding.

| Treatment | Gradient | Minimum calculated text contrast |
| --- | --- | --- |
| Current summit | `linear-gradient(125deg, #19232f 0%, #243139 58%, #1d3638 100%)` | Primary 11.36:1; supporting 6.73:1 |
| Investor cards | `linear-gradient(145deg, #202831 0%, #26343a 100%)` | Primary 11.38:1; supporting 6.74:1 |
| Updates panel | `linear-gradient(130deg, #1d252d 0%, #1f3235 100%)` | Primary 11.88:1; supporting 7.04:1 |

These values use the existing primary `#f3f1ec` and supporting `#b9bdb6` colours, sampled across the gradient segments. The updates field border retains at least 3.04:1 against the panel; input fills remain solid. Gradients are disabled for `prefers-contrast: more` and `forced-colors: active`. These are calculated colour checks, not a full accessibility or rendered-device acceptance result.

## Maintenance and next step

- `BrandLanding.astro` always renders the VC logo slider after the hero; `proofPreview` controls the additional keynote and summit layout variation.
- `VentureLogoSlider.astro` and `venture-logo-slider.ts` implement the trust section. `VentureLogoDetail.astro` preserves the original Antler and Woven geometry in their monochrome display adaptations.
- `homepage-proof.ts` holds the explicit three-row editorial order; `nyvs26-vc-firms.json` records the additions' historical evidence and asset provenance.
- `SummitShowcase.astro` implements current and past events.
- `PastKeynoteSpeakers.astro` implements historical keynote cards and the event-specific CTA.

Use this route for visual review before applying the variation to `/`. Full browser/device and assistive-technology acceptance remain pending; source and automated checks are recorded in QA.md.

## Venture Atlanta spacing and final hero copy

Spacing reference: https://www.ventureatlanta.org/, checked 8 December 2026. Its delivered homepage defines the relevant rules in the inline `#wpr-usedcss` stylesheet. Source HTML SHA-256: `4cec7bb3e20f6acacc0e311ab1e98e3dd34bab4408e08f1743c68ff227c4eaca`. The CSS was inspected as text, not executed or measured in a rendered browser.

Adopted reference values: major editorial sections use 112px vertical padding; intro/logo bands use 80px; title-to-copy spacing is 24px; content-to-actions spacing is 32px; button gaps are 16px. YSV uses 80px major-section padding at widths up to 991px. Footer vertical spacing follows 75px desktop / 45px smaller screens. The approved fluid horizontal grid remains. The owner's latest refinement separates the VC heading from its logo rows with a 56px desktop / 40px mobile gap.

Primary reference selectors are `#section-1149-12 > .ct-section-inner-wrap` (112/80px), `#section-1173-12 > .ct-section-inner-wrap` (80px plus 48px gap), `.cta-title--wrapper` (24px), `.cta--wrapper` (32px) and `#section-279-12` (footer). VA's logo sliders use one row with 104px cells, 24px cell padding and 23px horizontal gaps. YSV retains the owner's three rows; its 80px cells, 40px desktop / 32px mobile horizontal gaps and 32px desktop / 28px mobile row gaps reflect the owner's later spacing refinement, not measurements from VA.

The logo rows now span the page while their heading retains the common left edge. Large benefit/startup photos are capped at 40rem. The preview summit block has no bottom padding, avoiding a doubled gap before the following dark section. Testimonial heading and divider gaps together total 48px.

Hero heading: **Where Innovation Meets Capital**

Hero description (exactly 160 characters, including spaces and punctuation):

> youngStartup Ventures connects founders with venture capitalists, corporate investors and strategic partners via startup presentations, insights and networking.

Main hero actions: **Buy tickets for VSW27** links to `/events/vsw27/registration/`; **Become a Partner** links to `/events/vsw27/partners/`. They display together on desktop and adapt to mobile. The extra Get tickets link beneath the countdown has been removed. The event details and four countdown units remain.
