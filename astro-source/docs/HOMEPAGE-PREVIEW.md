# Homepage proof and summit layout preview

Prepared 8 December 2026 in response to the owner's request to see the proposed arrangement first.

## Review route

`/homepage-preview/` renders the proposed homepage using the same hero, brand copy, audience paths, benefits, testimonials and audience FAQs as the main homepage. It is explicitly noindexed and excluded from the sitemap. The three-row VC logo slider is now included on both `/` and `/homepage-preview/`, immediately below the hero. The main homepage retains the completed countdown cleanup. The shared upcoming/past summit grid is now applied to both home routes; the seven-speaker keynote section now appears on both home routes directly after the summit grid.

The proposal introduces:

1. A continuously moving three-row VC logo slider immediately below the hero, now also applied to the main homepage. Only the heading “Trusted By Top VCs” appears above the logos; there is no supporting sentence or Previous/Next control.
2. One responsive card grid for the upcoming summit and three recent past editions, now also applied to the main homepage.
3. Seven past keynote speakers on both home routes, immediately after the summit grid, with individual portraits, historical role/company text and company logos. The main homepage also retains its four historical investor profiles further down.

The homepage order is hero, VC trust section, YSV introduction, current and past summits, past keynote speakers, attendance benefits, testimonials, audience paths, startup participation, historical investor profiles on the main route, FAQs, updates and footer. The preview's update action links to the existing summit update form; it does not create another form instance.

## Shared homepage alignment

Both home routes opt into `wideHomepage` in BaseLayout. This sets one inherited outer width and side gutter for the header logo, hero content, VC heading, main content containers, testimonial heading, summit/keynote sections and footer. The outer containers use the available page width. The gutter is `clamp(1.5rem, 4vw, 6rem)`, with `1.25rem` at viewport widths up to 600px. At standard font settings, this is 20px at 390px, about 31px at 768px, 58px at 1440px, 77px at 1920px and 96px at 2560px.

Video, the moving VC logo rows and section backgrounds span the page. The VC heading follows the shared text gutter. Paragraphs keep readable maximum widths, including explicit 640px caps on benefit answers and closing copy. The testimonial quote and its controls align to the shared left edge while retaining their narrower reading widths. Internal card padding remains part of each card's layout. Other page types retain their existing container defaults through CSS variable fallbacks.

## Source evidence and assets

### Visual About section

The owner's 8 December refinement replaces the paragraph-heavy company introduction on both home routes with a visual About teaser. It contains one H2 composed of an oversized red “25+” and “years connecting founders and investors.” Four published impact figures follow: 2,300+ Investors, 9,000+ 1:1 Meetings, 5,000+ Startups and 60,000+ Attendees. Each metric counts from zero to its published total over one second, with a gentle ease-out, when at least 75% of that individual numeral first enters the viewport. The observer watches the number itself, excluding surrounding padding and the label, to make the effect apparent as the visitor scrolls down. It runs once per page load, so the lower row on mobile retains its own entrance. The large “25+” stays static, and the metric wrapper has no simultaneous entrance translation.

Initial HTML contains the final values. No-script, unsupported-observer and reduced-motion visits retain those totals immediately. Screen readers receive the final value and its plus sign once; the changing visual number and hidden width reserve are excluded from assistive technology. Tabular numerals and a final-width reserve keep the plus signs in place. Leaving the viewport, hiding the page or blurring the window settles only counters that have already started, preserving unseen metrics. A change to reduced motion settles all metrics. There is no repeating animation, live-region announcement or added pause control. The About page uses the shared component's static default. Controller: `src/scripts/impact-countup.ts`.

The history is supported by YSV's official company profile at https://www.linkedin.com/company/youngstartup-ventures, which states Founded 1999 and over 25 years. The impact labels and values are from https://youngstartup.com/about-us and are retained without claiming unique people, funding outcomes or a reporting period. Provenance and the deliberately unknown counting fields are recorded in `src/data/organisation-impact.ts`. The About page repeats the same shared statistics and explains their organisation-wide context.

Nine authentic event images follow in a continuous horizontal strip: five original published photographs and four stills from YSV's already-acquired official event montage. The new stills show an audience, a three-person conversation, a panelist and a networking area. Their native 1280×720 source frames remain unchanged. The four WebP additions total 294,598 bytes. Source URL, video hash, timestamps, dimensions and output hashes are recorded in `src/data/conference-gallery-additions.json`; the curated order is in `src/data/conference-gallery.ts`. The source montage is published at https://youngstartup.com/events/vsw27/assets/backgroundvideo4-BWgSeKMm.mp4. Its scenes are not labelled as the future 2027 event; exact pictured editions and years remain unknown.

The owner's latest refinement restores the earlier recommendation: equal-sized 4:3 frames across the photo strip. Each frame is approximately 427×320px on desktop, 347×260px on tablet and 293×220px on mobile. At narrow mobile widths it scales down proportionally to the available width within the shared page gutters. All photos at a given viewport have the same width and height; source image proportions no longer determine card width. `object-fit: cover` fills each frame without stretching, using each image's existing focal position to retain its intended subject. This crops the displayed composition where source ratios differ from 4:3. Original image files and intrinsic HTML dimensions remain unchanged. There is no hover zoom.

The earlier five-second step controller remains replaced by the continuous CSS rail. The equal-frame refinement changes only photo presentation; hover-to-pause and keyboard/reduced-motion behavior are retained.

Two identical groups create a continuous linear CSS loop at 150 seconds per desktop cycle, 135 seconds on tablet and 130 seconds on mobile. Both groups include their trailing gap: 24px on desktop, 20px on tablet and 16px on mobile. The duplicate is inert and hidden from assistive technology, with empty image alternatives; only the original nine images form the accessible list. There is no first-step delay, scroll-snap, position pagination or intersection threshold. The smaller controller enables CSS movement immediately. Following the owner's next refinement, a hover-capable pointer pauses the photo viewport; leaving resumes the same animation phase unless keyboard focus or an explicit keyboard stop still holds it. Hidden documents and page suspension pause the animation. CSS performs movement without per-frame JavaScript or recurring timers.

The visible Pause photos / Play photos button has been removed at the owner's request. The only footer action is the internal About us link. Hover and keyboard viewport focus provide temporary pauses that retain the animation phase. Escape stops movement persistently; Enter allows movement to resume after hover and focus leave the viewport. These shortcuts are exposed through the focusable region's description and `aria-keyshortcuts`. Horizontal wheel, touch scrolling and viewport-focused Left/Right/Home/End keys switch to native manual browsing; vertical page scrolling preserves automatic movement. Returning from manual browsing uses a negative animation delay to resume from the selected position. Touch events never set the hover state, preventing sticky simulated hover. No automatic live-region announcements are generated.

Initial HTML contains all nine original photographs with meaningful alternatives, intrinsic dimensions and eager loading, avoiding empty upcoming frames. Both visual groups reference the same URLs and browser caching reuses the image responses. With JavaScript disabled or reduced motion requested, one nonanimated group remains available through native horizontal scrolling. Restoring normal motion respects current hover, focus and persistent keyboard stop state. These implementation choices do not establish full WCAG conformance; rendered browser and assistive-technology acceptance remain pending.

The sole teaser CTA is “About us”, linking internally to `/about-us/` beneath the photo strip. The section has no eyebrow, visible photograph captions or body paragraphs. It uses the approved shared homepage gutter, warm light background, dark numbers, restrained rules and the existing #d70026 accent. Type scales to the statistics container to protect the capped About-page layout at wider viewport sizes. Components: `VisualAbout.astro`, `OrganisationImpactStats.astro` and `ConferencePhotoSlider.astro`; slider controller: `src/scripts/conference-photo-slider.ts`.

The official corporate homepage explicitly publishes both **TRUSTED BY TOP VCS** and **PAST KEYNOTE SPEAKERS**. Its public application bundle was read as text to locate the exact original asset references. Fetched JavaScript was never executed.

- Corporate source: https://youngstartup.com/
- Published bundle: https://youngstartup.com/static/js/main.0761bb41.js
- Bundle SHA-256: `68a3ef4b4d0676f475a5ba82e84cc5caaf1a5cb652afb8b2a13485844f9e1050`
- Integrated records and per-asset hashes: `src/data/homepage-proof.json`
- Original local assets: `public/images/homepage-proof/`

The seven keynote cards are Peter Thiel (PayPal), Uri Levine (Waze), Bob Metcalfe (3Com), Jeff Hoffman (Priceline), Ram Shriram (Google), Eric Ly (LinkedIn) and Nick Sears (Android). No keynote edition/year is invented. Eric remains a historical co-founder, without the ambiguous LinkedIn CEO label. Bob's company spelling is normalized to 3Com. Jeff is labelled Founding team member, supported by his first-person interview. Ram's corrected surname and historical founding-board association are retained; his card now uses Google's genuine wordmark instead of the original mismatched Sherpalo graphic.

The original 18 VC logos come from the corporate homepage's general trust collection. Eighteen additional firms are represented in the published New York Venture Summit 2026 investor roster, bringing the collection to 36. Each addition was matched to its named representative in the fresh official NYVS26 bundle; logo assets come directly from the firm's own website. The collection does not identify confirmed current-summit attendees or event-specific sponsorship. A published roster is not a check-in record.

- New York source: https://youngstartup.com/events/nyvs26/
- Published NY bundle: https://youngstartup.com/events/nyvs26/assets/index-U1Zzs1-g.js
- NY bundle SHA-256: `a547678fa54b8523826b20601887d241f0e09aaa438212cf909cc9dc3cd85074`
- Integrated firm evidence, representative names, original logo sources and asset hashes: `src/data/nyvs26-vc-firms.json`

All 36 firms use a white presentation on the dark section. Downloaded source artwork remains unchanged. Antler and Woven are rendered as inline SVG using every original path from their local assets. Antler has a black backing precisely beneath its white square, making the existing A cutout solid black. Woven retains all five symbol segments and its complete wordmark; narrow dark seams distinguish the white symbol segments, and the previous symbol crop is removed. These are display adaptations, not new official brand assets. Draper Dragon and Two Bear Capital use a threshold and screen blend against an isolated matching backdrop, retaining their white symbols and lettering while removing the coloured fields. The Revolution monogram is accompanied by its white company-name label. The 18 downloaded files total 201,478 bytes.

The current summit reads its dates, venue, location and destinations from the central event record. The shared four-card grid now shows VSW27 followed by New York 2026, West 2026 and New England 2025. Both home routes use four columns on wide screens, two at widths up to 1200px, and one at widths up to 700px. Status text follows each title/date rather than appearing as an eyebrow. The current title opens its overview and its primary action opens tickets; historical actions open the past event or its exact archive fragment. West 2026 (June 16–17) and New England 2025 (December 9–10, Hilton Boston/Dedham) were checked against official published content on 8 December. Stable archive targets include /summits/past/#summit-vsw26 and /summits/past/#summit-nevs25. There are no old-site navigation handoffs. The event section has a charcoal surface and complete section padding; the separate Why attend section below uses the warm light theme, retaining its photo and native accordion. Competitor research, sources and implementation decisions are in docs/SUMMIT-GRID-RESEARCH.md.

Current-edition speaker and investor information remains on `/events/vsw27/speakers/`. The currently approved per-edition participant collection is empty; that page distinguishes recent historical profiles from current-edition information. The prototype does not promote past keynotes or corporate trust logos into the 2027 roster.

## Slider and accessibility behavior

The 36 logos are server-rendered in three explicitly ordered lists of 12. Row order prioritises recognisable broad technology investors, followed by established platforms and corporate venture groups, then specialist firms. This is an editorial homepage hierarchy based on brand recognition and industry profile, not an objective ranking of returns, investment quality or suitability. There are no visible rank numbers or row labels.

Each list has an equal-width visual copy, hidden from assistive technology, to create a continuous loop without a reset jump. Each animated track is at least twice its viewport width; its two groups and their logo cells grow equally, so wider screens do not expose an empty segment. Reduced-motion mode resets that sizing along with animation. The middle row moves in the opposite direction; row loops take 80, 88 and 84 seconds. Original lists remain the only accessible copies, with firm-name alternatives or the equivalent visible text. The section has no Previous/Next buttons or visible pause control.

Logo cells are 200 × 80px on desktop and 160 × 80px on mobile. Following the owner's further spacing refinement, horizontal gaps are 48px on desktop and 40px on mobile, with 40px between rows on desktop and 36px on mobile. The heading-to-logo gap is 56px on desktop and 40px at widths up to 600px. This larger, separate heading gap distinguishes the title from the logo collection. Logo canvases retain their own internal whitespace, so optical gaps naturally differ between marks.

Movement pauses on hover or keyboard focus, when the section is offscreen, or while the page is hidden. Touch gives the logo area focus and pauses it. Escape stops motion persistently and exposes native horizontal scrolling; Enter resumes automatic movement after focus leaves the area. Reduced-motion preferences and no-JavaScript mode expose all original logos through native horizontal scrolling, with duplicates hidden. Screen-reader instructions reflect the current mode. Browser/device and assistive-technology review remain pending, so these measures are not a full WCAG conformance claim.

Original image dimensions are set and assets are locally hosted. The small trust-logo collection loads eagerly to avoid blank slots during movement; keynote portraits still load lazily. Portrait alternatives identify each named person. Company graphics are decorative beside the visible company name. The site retains the existing video control separately from the removed timer control.

## Selected corporate gradients

Static charcoal, slate and muted teal gradients add depth to three existing homepage treatments: the current-summit feature, the investor-profile card bodies and the updates panel. They do not replace the light sections or the solid VC logo backdrop. The shared grid’s upcoming-event card uses the feature gradient; all cards use consistent 20–30px body padding, adjusted to 22–24px on smaller screens.

| Treatment | Gradient | Minimum calculated text contrast |
| --- | --- | --- |
| Current summit | `linear-gradient(125deg, #19232f 0%, #243139 58%, #1d3638 100%)` | Primary 11.36:1; supporting 6.73:1 |
| Investor cards | `linear-gradient(145deg, #202831 0%, #26343a 100%)` | Primary 11.38:1; supporting 6.74:1 |
| Updates panel | `linear-gradient(130deg, #1d252d 0%, #1f3235 100%)` | Primary 11.88:1; supporting 7.04:1 |

These values use the existing primary `#f3f1ec` and supporting `#b9bdb6` colours, sampled across the gradient segments. The updates field border retains at least 3.04:1 against the panel; input fills remain solid. Gradients are disabled for `prefers-contrast: more` and `forced-colors: active`. These are calculated colour checks, not a full accessibility or rendered-device acceptance result.

## Maintenance and next step

- `BrandLanding.astro` always renders the VC logo slider after the hero; `proofPreview` now controls the lower investor-profile and update-form variation; summit and keynote sections are shared.
- `VentureLogoSlider.astro` and `venture-logo-slider.ts` implement the trust section. `VentureLogoDetail.astro` preserves the original Antler and Woven geometry in their monochrome display adaptations.
- `homepage-proof.ts` holds the explicit three-row editorial order; `nyvs26-vc-firms.json` records the additions' historical evidence and asset provenance.
- `SummitShowcase.astro` implements current and past events.
- `PastKeynoteSpeakers.astro` implements seven historical keynote cards. The homepage section has no keynote-history link or Photo credits disclosure.

Both home routes now share the approved summit, keynote, and testimonial arrangement. The preview retains the documented lower investor-section and update-form variations. Full browser/device and assistive-technology acceptance remain pending; source and automated checks are recorded in QA.md.

## Venture Atlanta spacing and final hero copy

Spacing reference: https://www.ventureatlanta.org/, checked 8 December 2026. Its delivered homepage defines the relevant rules in the inline `#wpr-usedcss` stylesheet. Source HTML SHA-256: `4cec7bb3e20f6acacc0e311ab1e98e3dd34bab4408e08f1743c68ff227c4eaca`. The CSS was inspected as text, not executed or measured in a rendered browser.

Adopted reference values: major editorial sections use 112px vertical padding; intro/logo bands use 80px; title-to-copy spacing is 24px; content-to-actions spacing is 32px; button gaps are 16px. YSV uses 80px major-section padding at widths up to 991px. Footer vertical spacing follows 75px desktop / 45px smaller screens. The approved fluid horizontal grid remains. The owner's latest refinement separates the VC heading from its logo rows with a 56px desktop / 40px mobile gap.

Primary reference selectors are `#section-1149-12 > .ct-section-inner-wrap` (112/80px), `#section-1173-12 > .ct-section-inner-wrap` (80px plus 48px gap), `.cta-title--wrapper` (24px), `.cta--wrapper` (32px) and `#section-279-12` (footer). VA's logo sliders use one row with 104px cells, 24px cell padding and 23px horizontal gaps. YSV retains the owner's three rows; its 80px cells, 48px desktop / 40px mobile horizontal gaps and 40px desktop / 36px mobile row gaps reflect the owner's later spacing refinement, not measurements from VA.

The logo rows now span the page while their heading retains the common left edge. Large benefit/startup photos are capped at 40rem. The summit grid now has full section padding before the contrasting light attendance-benefits section. Testimonial heading and divider gaps together total 48px.

Hero heading: **Where Innovation Meets Capital**

Hero description (exactly 160 characters, including spaces and punctuation):

> youngStartup Ventures connects founders with venture capitalists, corporate investors and strategic partners via startup presentations, insights and networking.

Main hero actions: **Buy tickets for VSW27** links to `/events/vsw27/registration/`; **Become a Partner** links to `/events/vsw27/partners/`. They display together on desktop and adapt to mobile. The extra Get tickets link beneath the countdown has been removed. The event details and four countdown units remain.


## Homepage preview and dedicated archive — 8 December 2026

The homepage retains its short upcoming-and-recent-past summit grid. Its section link now says “View past summits” and opens `/summits/past/`. The dedicated archive combines the recent registered edition and nine legacy editions in one year-and-series filter, deduplicated by event ID. Verified dates are preserved; records with only a confirmed year continue to show a year. NYVS26 retains its local detail-page link, while other historical homepage cards target the appropriate archive entry. The archive links back to upcoming summits. Header, footer and other past-edition discovery links use the new route. `/summits/` remains the upcoming-event directory with a concise archive gateway and retains `#past` for earlier links. Breadcrumbs and the sitemap route registry include the new page.


## Location-photo summit cards — 9 December 2026

The homepage summit preview now uses the three original YSV event-portrait photographs as full-card images: Golden Gate Bridge / San Francisco Bay Area for West, Manhattan for New York, and Boston waterfront for New England. Their usage matches the original homepage's public event feed. These are regional identity photographs, not claims about the specific conference building or photographed edition. Originals are stored unchanged under `public/images/summit-locations/`, with source URLs, dimensions, checksums and truthful image alternatives in `src/data/summit-location-images.json`.

The shared four/two/one-column grid remains. Each card shows its full event name including year, a short date, regional location and a single primary action, with the title still opening the overview/archive entry. Descriptions and venue details have been removed from this homepage preview. The text sits over a bottom gradient whose fade begins 90px above the content, reaching at least 80% dark opacity at the content container's top. The next summit is first and has the explicit “Next summit” status, a three-pixel brand-red border and a filled red ticket action; historical cards say “Past summit”. The next designation is based on the first featured upcoming record, so it cannot simultaneously label multiple events as next. Full dates remain in time attributes/accessible labels, and each title retains its year.

The section's “View past summits” link and the historical card fragments retain the dedicated `/summits/past/` destination. No carousel, decorative eyebrow or external-site handoff has been added.


## Keynotes, testimonials and mobile summit selection — 9 December 2026

Past Keynote Speakers now immediately follows the event grid on both home routes. Its seven cards use one row on large screens and a horizontal swipe/scroll row on smaller screens, with square photograph frames, name/role/company text and a separate aligned logo area beneath. Cards fill their grid tracks, avoiding empty space inside the columns. Six speakers retain their larger-source photographs; Eric now uses the owner's selected 200×200 public LinkedIn portrait, as documented in the latest cleanup note below. All active files are hosted locally and unchanged; the CSS sets focal positions. SVG viewports remove only transparent canvas from the original company artwork so logos have legible optical sizes without removing symbols or lettering. The section uses a white surface, with a divider before the warm-light attendance section.

On mobile at widths up to 700px, only the first two summit cards are visible: VSW27 and NYVS26. The third and fourth cards are removed from layout and keyboard access with display:none; the archive link remains. Larger screens retain all four. No data record is deleted.

The homepage's three featured testimonials now follow Why attend, ahead of audience participation paths, under “What founders and investors say.” The dark surface distinguishes this evidence section. Exact excerpts, labelled summaries, published names and organisations remain intact; the short homepage footnote replaces the long directory explanation. The existing /testimonials/ page retains the full context and all 13 records. An optional validated feed prop separates the renderer from the local JSON source for a future server-loaded YSV/CMS feed. Provider-native reviews remain separate from that schema; the Trustpilot activation plan and disabled integration contract are documented in TESTIMONIAL-INTEGRATIONS.md.

## Compact speaker details and sharper portraits — 9 December 2026

Each speaker now has one inline role/company paragraph, for example “Co-Founder, PayPal” and “Co-Founder, Waze”. The company is slightly heavier within that same line. Longer affiliations can wrap naturally at narrow widths or enlarged text sizes; there is no truncation, nowrap overflow or smaller-font workaround. Photo-to-details spacing is 12px, name-to-affiliation spacing is 4px, and the text/logo separator has 10px spacing on each side. The latest single-row layout uses desktop gaps of 14–20px, 20px gaps on smaller screens and 16px gaps on phones. Cards now fill their tracks rather than stopping at a 340px cap. Shared page gutters and section headings remain aligned.

This earlier update replaced four remaining small portraits with authentic, higher-resolution source files. The table records that change; Eric's Commons replacement was subsequently retired in the cleanup documented below.

| Speaker | Previous file | Replacement dimensions | Replacement bytes | Source |
| --- | --- | --- | --- | --- |
| Bob Metcalfe | 250×250 | 879×800 | 122,798 | USPTO, portrait credited courtesy of Bob Metcalfe |
| Jeff Hoffman | 250×250 | 1920×1920 | 361,842 | His official personal website CDN, optimized WebP |
| Eric Ly | 300×300 | 1280×1171 | 203,275 | Wikimedia-served thumbnail of a 4199×3840 original |
| Nick Sears | 300×300 | 1800×750 | 139,408 | Pacific Lutheran University, Resolute |

The active Peter, Uri and Ram portraits remain. A published 1000px square Uri candidate was checked but was visibly softer than the existing 1200×630 photograph, so a larger file dimension alone was not treated as an improvement. New portrait bytes are hosted locally and unchanged. Jeff uses a static 1.75× CSS crop from his 1920px source, leaving approximately 1097 native pixels across the visible square; Nick uses 84% horizontal object-position, preserving his face and torso in a 750px square crop. There is no image generation or local raster resampling. Lazy loading and intrinsic dimensions remain.

The original small-image records were preserved in `originalPortrait` metadata, with source URLs, checksums, dimensions, source variant details and credit information recorded alongside the replacements. While Eric's Commons photograph was active, its source and CC BY-SA 4.0 links were exposed through a native Photo credits disclosure, with both the Commons contributor and embedded photographer credit retained. The disclosure was tied to the active image path. The later cleanup replaced that photograph and removed the disclosure; the retired photograph's license was not changed.

## City-first summit cards and a single keynote row — 9 December 2026

The homepage summit cards now lead with the city/region in bold, followed by the full event name and year, then the dates. Both city and event name remain inside one linked H3 so the two Silicon Valley editions are distinct in heading navigation. Location-pin icons are retained beside the city. Compact labels come from the existing location records; full city/state and venue information remains on detail pages.

| Card | Leading location | Name beneath |
| --- | --- | --- |
| VSW27 | Silicon Valley | Venture Summit West 2027 |
| NYVS26 | New York City | New York Venture Summit 2026 |
| VSW26 | Silicon Valley | Venture Summit West 2026 |
| NEVS25 | Boston / Dedham | New England Venture Summit 2025 |

City type is approximately 38–48px at a default 16px root size; summit names are approximately 29–36px, dates 19px, statuses 15px and actions 17px. Rem-based values respect text settings. The location, summit name and date can wrap; card height is content-driven with a minimum instead of a fixed aspect constraint. The gradient grows with the content body. Dates, source photos, next/past labels, local destinations and current-summit red emphasis remain. Mobile at 700px or below continues to show only VSW27 and NYVS26.

All seven keynote cards form one equal-column row from 1280px upward. Below that, the focusable, named overflow region provides native horizontal touch, trackpad and keyboard scrolling. Tablet cards range from 240–280px; below 600px, cards use 80% of the available row width, exposing the next card. The row has a thin native scrollbar, clear focus and screen-reader instructions. There is no autoplay or previous/next/pause control. Scroll snapping is proximity-based and disabled for reduced-motion preferences. No wheel/touch event handler intercepts vertical page scrolling.

Speaker names are 20–22.4px on wide screens and 22.4px in the scroll row; affiliations remain 16px and may wrap naturally. This layout update retained the portraits, focal settings, company artwork and inline affiliations then in use, together with the source/license disclosure and keynote-history link. No image data was changed for that layout update. The subsequent cleanup below replaced Eric's portrait and removed both the disclosure and history link.

## Keynote event-callout removal — 9 December 2026

The Venture Summit West 2027 callout beneath the past keynote cards was removed from both `/` and `/homepage-preview/`, including its heading, explanatory sentence and “View speakers & VCs” button. At that stage, the keynote row, keynote-history link and Photo credits disclosure remained. The subsequent cleanup below removed the latter two elements. Attendance benefits follow the keynote section.

## Keynote links and portrait cleanup — 9 December 2026

Both `/` and `/homepage-preview/` now retain all seven keynote cards without “View keynote history” or the Photo credits disclosure. The card names, historical affiliations, company logos, responsive row behavior and section order remain.

At the owner's request to use Eric Ly's LinkedIn photo, his active card now uses the exact public profile JPEG from https://www.linkedin.com/in/ericly. The 200×200 file is 14,933 bytes and is hosted locally unchanged. Its blue-background, head-and-torso composition is visually distinct from the retired warm-background Commons photograph. No larger CDN URL was inferred and no upscaling was performed; the smaller public source limits sharpness at larger display sizes.

The Commons image is no longer displayed in the homepage keynote section. Removing its former disclosure does not remove or alter that photograph's CC BY-SA 4.0 requirements. The replacement's recorded LinkedIn provenance reflects the owner's chosen source and does not claim independent rights clearance or that public profile photographs are copyright-free.

Validation for this cleanup: Astro check passed across 122 files with no errors, warnings or hints. The Astro build, in-process export (42 public routes, 51 page entries, 97 assets) and Worker build passed. Focused Worker requests verified both home routes, all seven cards, the accessible scroll region and company logos, removal of both requested UI elements, the exact LinkedIn image checksum, and 404 responses for both retired Eric image paths. No new browser or device visual check was performed.

## Summit location label cleanup — 9 December 2026

The Explore our Venture Summits cards now show the bold city name without a location pin. City names, summit titles, dates, ticket and archive links, current-event emphasis and the two-card mobile selection remain. The decorative pin markup and its dedicated sizing rule were removed from the shared SummitShowcase component.

## Testimonial portraits — 9 December 2026

The three featured homepage testimonials now pair authentic portraits with short exact YSV quotations. Stephen McKay (CIRQ+), Scott Larson (Helios Wire Group) and Chenoa Farnsworth (Blue Startups) keep their published historical attributions. Photographs appear beside the quotation in the desktop carousel and above it on phones; unenhanced grids and other placements show compact photographs. Visible names, semantic blockquotes, local images with intrinsic dimensions and the existing user-controlled carousel remain. Image and quote provenance are documented in TESTIMONIALS.md and TESTIMONIAL-PORTRAIT-PROVENANCE.json.

## Mobile-only VC logo sizing — 9 December 2026

At widths up to 600px, the three Trusted By Top VCs rows now use 148px logo slots, 32px horizontal gaps, 64px row height and 28px row gaps. Visible artwork fits within 136×36px; the Revolution symbol is 28px with its existing name alongside. For 22 PNGs, CSS positions the unchanged source canvas using measured alpha bounds, centering the complete visible artwork instead of its transparent margins. No graphic is raster-edited or duplicated.

Larger screens retain the previous 200px slots, 48px horizontal gaps, 80px row heights, 40px row gaps and 180×60px artwork boxes. The desktop stylesheet portion is identical to the prior release. All 36 firms, editorial order, three rows, white adaptations, Antler black detail, Woven geometry and interaction behavior remain. The heading-to-logos separation is unchanged.

Validation: Astro check passed for 122 files with no errors, warnings or hints, followed by Astro/Worker builds and the 42-route in-process export. Both homepage responses retain 36 firms in three rows, the original 68 image elements, Antler/Woven details and keyboard region. Bounds checks confirmed every nontransparent pixel of the 22 measured PNGs remains within its mobile frame. Desktop CSS was compared directly with the previous commit and is unchanged. No new browser/device visual acceptance check was performed.

## Keynote portrait gradients and light-blue section — 9 December 2026

The latest keynote treatment places a continuous white-to-pale-blue gradient across the entire section, including its heading, outer gutters and the space around the cards. A navy heading and fine divider introduce larger rounded portrait cards. Each authentic photograph has a separate colored edge wash, followed by a neutral dark lower fade behind the white name and light affiliation. Explicit isolated image, color and fade layers keep the treatment visible without blending the lettering or company artwork. The source photographs, focal-position settings, historical affiliations and all seven speakers remain unchanged.

Each company logo appears in its original colors on a compact solid-white backing. The existing SVG viewBoxes preserve the optical crops for PayPal, Waze, 3Com, Priceline, Google, LinkedIn and Android. The phone layout leaves part of the following card visible. All screen sizes now use one native horizontal scrolling row with larger cards; the earlier seven equal-column desktop arrangement is superseded. The region retains its accessible name, arrow-key instructions, focus outline and reduced-motion behavior. Higher-contrast and forced-color rules give text an opaque surface. No carousel script or autoplay was added.

Validation: Astro check passed across 122 files with no errors, warnings or hints. Astro build, the 42-route export and the Worker build passed. Focused Worker requests verified both home routes, seven speaker records, seven logo references, the updated stylesheet and byte-identical portrait/logo assets. Browser review covered the desktop row and phone frames of 360, 390 and 430px (content widths 345, 375 and 415px with the browser scrollbar). Names, long affiliations and logos fit; the document had no horizontal overflow at those phone widths. The final card could be fully revealed, and keyboard Right Arrow scrolled the region before Tab moved focus to the following section. Eric Ly's selected 200×200 source remains the resolution limit for his larger portrait. This was a focused browser review, not a complete assistive-technology or physical-device acceptance test.

## Reference-sized event cards and shared light-blue backgrounds — 9 December 2026

The event cards now use the supplied reference's approximately 4:5 portrait proportion, with desktop widths of 340–400px and a 472px minimum height. Three cards fit across the standard desktop viewport; the fourth remains in the same native horizontal row. A named, focusable region, screen-reader scrolling instructions, a visible scrollbar and reduced-motion/forced-color rules support that row. The existing two-column tablet grid and the first-two-events-only phone layout remain. Current-event emphasis, city and event names, dates, images and destination links are retained. The desktop browser rendered all four cards at approximately 394×492px; phone content widths of 345/375/415px rendered the visible cards at 305/335/375px wide and 472px tall.

Following the owner's color refinement, one `--brand-light-gradient` token on the shared BrandLanding wrapper now supplies the white-to-pale-blue section background for About/impact, Past Keynote Speakers, Why Attend, the audience/community section and the homepage FAQ. The audience panel's former opaque neutral background is transparent so the parent gradient continues through its content. Light-section supporting surfaces and separators use pale-blue tones; existing dark text remains. High-contrast preferences use a solid light-blue surface and forced colors use Canvas. This is scoped to both homepage routes.

Validation: Astro check passed for 122 files with zero errors, warnings and hints. Astro build, the 42-route export and the Worker build passed. Focused Worker checks confirmed both home routes retain four event records in order and all seven keynote speakers. All non-CSS assets are byte-identical to the prior version. Browser review confirmed the larger desktop row, access to the fourth event, native keyboard scrolling, the two visible phone events, no horizontal document overflow at the three reviewed phone widths, the shared gradient on all five sections, and the transparent audience panel. The dark primary and secondary text colors have calculated minimum contrasts of 15.53:1 and 6.43:1 against the checked light palette, including the selected FAQ-tab fill. This is a focused layout and color review, not a full device or assistive-technology audit.

## Featured Speakers and current-event link — 9 December 2026

The homepage section heading is now “Featured Speakers”. A short line identifies the seven profiles as speakers from previous Venture Summits. The heading area includes “View VSW27 speakers & VC updates”, using the current upcoming summit from `getFeaturedSummit()` and its shared `summitLinks(event).people` destination. The event-specific link is omitted when no upcoming summit is available. It sits beside the heading on desktop and below it under 900px, with a 48px minimum touch area, wrapping text, visible keyboard focus and a full event name in its accessible label. Stable section IDs and historical card data remain.

The current destination is `/events/vsw27/speakers/`. Its current-event updates and recent-summit profiles retain their existing distinction; the homepage link does not claim confirmed 2027 attendance. Astro check, Astro build, export and Worker build passed. Both homepage responses were checked for the new heading, context and event link. A browser review covered desktop and 360/390/430px phone frames, and keyboard activation opened the actual event page successfully. At the narrowest reviewed phone content width of 345px, the link wrapped within its 305px container without document overflow. The destination returned HTTP 200 in the Worker check.
