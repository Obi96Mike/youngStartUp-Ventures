# Verification record

## Removed current-summit callout below keynotes — 9 December 2026

Removed the Venture Summit West 2027 heading, explanatory line and View speakers & VCs action below the keynote row on both home routes, along with unused event props/imports and the callout's styles. The seven keynote cards, horizontal layout, photo credits and history link remain; Why attend follows the keynote section.

Astro diagnostics passed for 122 files without errors, warnings or hints. The production build, 51-entry export and Worker build passed with 98 assets and 177 verified inline-script CSP hashes. Two focused in-process page reads confirmed absence of the event callout, preservation of all seven keynote records and their scroll/credit markup, and the following Why attend section. Diff whitespace checks passed. No new tests or browser/server session were needed for this content removal; no rendered-device verification is claimed.

## City-first summit cards and one-row keynote layout — 9 December 2026

Summit cards now lead with a bold city/region inside the linked H3, followed by the full event name/year and then dates. The displayed locations are Silicon Valley, New York City, Silicon Valley and Boston / Dedham. Location icons remain; dates, next/past status, local actions and the current-summit red treatment are preserved. Type is larger throughout the card hierarchy. Names and dates may wrap, and a content-driven card with a minimum height replaces the fixed aspect constraint. The existing gradient remains anchored to the growing content body. Mobile still shows only the first two summits at 700px or below.

Keynotes now occupy seven equal columns from 1280px upward. Below 1280px, a native horizontal overflow row uses 240–280px cards; below 600px, cards are 80% of the available width, with part of the next card visible. Media range syntax includes fractional viewport widths. The named, focusable region has a clear focus outline and screen-reader keyboard instructions. Proximity snapping is disabled for reduced-motion preferences. No new JavaScript, autoplay, controls or event interception was added. All seven source portraits, crop positions, affiliations, company logos, source/license credit and destination links remain.

Astro diagnostics passed for 122 files with zero errors, warnings or hints. The production build, 51-entry export and Worker build passed with 98 assets and 177 verified inline-script CSP hashes. Three focused in-process requests verified both home routes and their delivered shared CSS: all four city-first unique headings, date order/values, icons/statuses, one current marker, seven keynote records, the named keyboard region and instruction target, source/license disclosure, current-speaker link, wide seven-column rule, smaller-screen horizontal/card-width rules, reduced-motion handling, enlarged type and preserved two-card mobile selector. Independent source reviews found no blockers. Diff whitespace checks passed.

This release changes layout and text presentation only; existing form and interaction suites were not repeated. Native swipe/keyboard scrolling and rendered device layouts still require browser/device review. The unavailable browser/preview infrastructure was not retried, and no listening server was started.

## Compact keynote affiliations and higher-resolution portraits — 9 December 2026

Role and company now share one paragraph, including “Co-Founder, PayPal” and “Co-Founder, Waze”. The company remains visually emphasised inline. Photo/details spacing is 14px, name/affiliation spacing 4px, and logo separator spacing 12px on each side. The desktop grid uses a maximum 28px column gap and 36px row gap, with tighter responsive values. Cards fill their tracks instead of leaving spare width after a 340px cap. Longer affiliations may wrap naturally without truncation or nowrap overflow.

Replaced the four remaining small portraits: Bob Metcalfe 250×250 to 879×800; Jeff Hoffman 250×250 to 1920×1920; Eric Ly 300×300 to 1280×1171; Nick Sears 300×300 to 1800×750. The four new, source-served files total 827,323 bytes and were inspected before inclusion. Jeff's full-resolution optimized WebP is 361,842 bytes rather than the original 5.26MB PNG. CSS framing preserves the subjects: Jeff uses a static 1.75× crop from 1920px, Nick uses 84% horizontal positioning. No faces were generated or locally resampled. Source metadata and original small-image records are retained. Eric's required photographer/contributor, source and CC BY-SA 4.0 attribution appears in a native Photo credits disclosure tied to his active image path. A larger but softer Uri candidate was rejected; his existing sharper image remains.

Astro diagnostics passed for 122 files with zero errors, warnings or hints. Production, 51-entry export and Worker builds passed with 98 assets and 177 verified inline-script CSP hashes. Seven focused in-process requests verified both home routes render seven single-paragraph affiliations, selected image dimensions, unchanged company logos, compact spacing rules, full-width cards, static crop settings and the source/license disclosure. All four replacement image responses matched their recorded SHA-256 hashes. The CSS check was adjusted to accept the compiler's equivalent gap shorthand; source and delivered values agree. Bob's middle dot was verified as U+00B7 in the parsed data and generated text. Independent source/asset review found no remaining blocker. Diff whitespace checks passed.

This was a focused content, styling and asset update; existing interaction suites were not repeated. Browser/device rendering remains unverified because preview infrastructure is unavailable. No browser or listening server was started or retried.

## Shared keynote cards, homepage testimonials and two mobile summit cards — 9 December 2026

The seven historical keynote cards now appear immediately after the summit grid on both home routes. Each card shows a square portrait, name, verified historical role/company and the company logo below. Peter Thiel, Uri Levine and Ram Shriram use larger unchanged photographs from their official profile/personal sources. Four existing portraits are retained. Ram's Google label now has the Google logo rather than Sherpalo; Jeff Hoffman's displayed role is “Founding team member” based on his first-person account. Source and original-label evidence is retained in the data. SVG viewports frame out transparent logo padding without editing or removing artwork. The upcoming-event bridge leads to the separate current speaker/VC information page.

One testimonial section follows Why attend on both home routes, using the existing three featured YSV accounts and linking to the 13-account directory. Source attribution remains visible. An optional validated YSV-feed prop and a separate provider-native review contract prepare future CMS/Trustpilot work. The Trustpilot configuration is disabled: no external review requests, widget, credentials, ratings, scheduler or live-sync claim have been added. The integration plan documents the future activation requirements and fallback behavior.

At viewport widths of 700px or below, only VSW27 and NYVS26 remain displayed in the summit grid. Wider screens retain all four cards. The other editions remain available through View past summits. Hidden cards use display:none, removing their links from the keyboard and accessibility trees.

Astro diagnostics passed for 122 files with zero errors, warnings or hints. The production build, 51-entry export and Worker build passed with 94 assets and 177 verified inline-script CSP hashes. The existing six testimonial unit tests passed. Focused freshness checks covered disabled configuration, valid data, expiry, future/malformed timestamps and the maximum-age cap. A final in-process verification passed 124 assertions across 22 requests: section order and uniqueness on both home routes; seven accurate card records; all 14 portrait/logo assets and original checksums; company-logo viewports; current-speaker and history destinations; three featured accounts and 13 directory records; absent unconfigured provider content; the delivered two-card mobile CSS rule; current-summit emphasis and historical archive fragments. An independent source/asset review found no blockers. Diff whitespace checks passed.

No browser, listening server or external review request was used for this verification. Rendered mobile/device, keyboard and assistive-technology review remains outstanding; these source, build and handler checks do not establish full WCAG conformance or measured conversion improvement.

## Regional photo cards and a distinct next summit — 9 December 2026

Replaced the homepage summit cards' separate conference-image/text panels with full-height original YSV regional photographs and bottom gradients. Three unchanged PNG originals are locally hosted and reused for four cards, matching the published homepage event-feed mapping. Their metadata records correct regional descriptions, source URLs, dimensions and checksums; the West image is the San Francisco Bay Area and the Boston image is regional, neither is presented as a specific venue photograph. The cards now contain event title/year, explicit next/past status, compact date, regional location and action. Paragraphs and venue details have been removed from this homepage preview. Only the first featured upcoming summit receives the next status, red frame and filled ticket action. The archive gateway and local card destinations are retained.

Astro diagnostics passed for 121 files with no errors, warnings or hints. The production build, 51-entry export and Worker build passed with 90 assets and 177 verified inline-script CSP hashes. Nine focused in-process Worker requests verified both home routes retain the four-card order, only VSW27 has the current marker and Next summit label, three historical cards have no registration action, all three local PNGs return their original bytes/dimensions, image alternatives are truthful, complete dates remain accessible, local links and archive fragments resolve, and attendance benefits remain separate. Diff whitespace checks passed. An independent source review found no blocking issue in content flow, gradient layering, status semantics, reduced-motion or forced-colors behavior.

Calculated contrast against the brightest possible photo underneath the gradient's minimum 80% dark backing: white text 11.37:1 and supporting text 9.08:1. Ticket white-on-red is 5.36:1; Next summit dark-on-light label is 16.53:1. These are source-color calculations rather than a complete rendered WCAG audit. Rendered-browser and device verification remains unavailable; no blocked browser/server infrastructure was retried.

## Homepage gateway to a dedicated past-summit archive — 8 December 2026

The homepage retains its compact four-card grid and now links explicitly to `/summits/past/` through “View past summits”. The new archive combines NYVS26 and nine legacy editions under a single year-and-series filter. Exact dates, year-only records, local NYVS26 details and legacy fragment targets are preserved. The summit directory now contains an archive gateway, retaining `#past`, while header, footer and other past-event discovery links use the dedicated route. The archive has a three-level breadcrumb, a registered sitemap route, its own canonical URL, and the existing preview noindex guard.

Astro diagnostics passed for 121 files with zero errors, warnings or hints. The production build, 51-entry export and Worker build passed with 87 assets and 177 verified inline-script CSP hashes. Seven focused in-process Worker requests confirmed both homepages still contain four cards and no full archive; the new page contains exactly ten past-edition records and excludes VSW27; all historical fragment targets exist; filter labels/options, active archive navigation, return links, metadata and sitemap inclusion are present; and card/detail destinations return 200. Initial check expressions were corrected to distinguish rendered elements from selectors inside inline scripts and to allow Astro's generated scope attributes. An independent source review found no blocking issue. Diff whitespace checks passed. Rendered-browser and device verification remains unavailable; no blocked preview infrastructure was retried.

## Shared summit grid and separate attendance benefits — 8 December 2026

Replaced the main homepage's compact single-event panel and the preview's former current-feature/past-list variant with one shared responsive grid. The current selection is VSW27, NYVS26, VSW26 and NEVS25. All cards use the same structure, image framing, status/date/location placement and bottom action treatment, with four/two/one columns at the implemented breakpoints. Only the upcoming card offers tickets; past cards lead to historical information or exact local archive fragments. Both home routes render the same grid. Why attend retains the photo and native disclosures on a separate warm light surface with inherited dark indicator colors.

Official YSV source research newly confirmed June 16–17, 2026 for West 2026 and December 9–10, 2025 at Hilton Boston/Dedham for New England 2025. These fields are recorded in the historical registry with source URLs and a check date. Stable fragment targets were added to all nine legacy entries, with tabindex=-1 and target/focus treatment. General YSV image alternatives retain their unspecified edition context. Research across eight official competitor sites, the rationale and source links are recorded in SUMMIT-GRID-RESEARCH.md. Published page content was examined, not competitor rendered CSS or conversion analytics.

Astro diagnostics passed for 120 files without errors, warnings or hints. The final production build, 50-entry export and Worker build passed with 87 assets and 174 verified inline-script CSP hashes. Twelve focused in-process requests verified the four-card order/status/dates on both home routes, valid local detail/ticket/archive destinations, real archive fragment targets, no ticket action on past cards, accessible action names preserving their visible labels, responsive grid rules, separate light benefits, four benefit disclosures, 36 VC firms and nine photo-slider items. An independent source review identified a past-action accessible-name mismatch, corrected before final build. Diff whitespace checks passed.

Calculated contrast checks: benefits supporting text 6.84:1 on the light surface; light-section heading 16.53:1; ticket text 5.36:1; card supporting text 11.18:1 on its solid surface; current-card status 7.76:1 against the tested gradient endpoint; light focus outline 8.09:1. These are source-color calculations, not a complete rendered contrast or WCAG audit. Browser/device/assistive-technology acceptance remains unavailable, and the blocked preview infrastructure was not retried or bypassed. No conversion-rate improvement is asserted without measurement.

## More space between VC logos and rows — 8 December 2026

Increased horizontal logo gaps by 8px to 48px on desktop and 40px on mobile. Increased the gaps between the three rows by 8px to 40px on desktop and 36px on mobile. Logo sizes, ordering, title spacing, artwork, loop behavior and the photo gallery remain unchanged. Both repeated logo groups use the same gap variable for inter-item spacing and trailing padding, preserving the loop seam.

The Astro production build, 50-entry export and Worker build passed with 87 assets and 174 verified inline-script CSP hashes. Fourteen focused in-process requests verified all four spacing values in delivered CSS, the shared trailing-gap rule, 36 VC firm records and nine gallery images on both home routes. Diff whitespace checks passed. No new interaction tests were added for this CSS-only adjustment. An independent read-only source review found no conflicting override or loop-seam risk. Rendered-browser acceptance remains unavailable.

## Equal-sized conference photographs — 8 December 2026

Restored the owner's earlier preferred equal 4:3 photo treatment. All frames use the same width and height within each responsive breakpoint: approximately 427×320px desktop, 347×260px tablet and 293×220px mobile, with proportional reduction on narrower mobile viewports to fit the shared gutters. Source-dependent card widths were removed. Each original and duplicate now uses the same saved focal position and `object-fit: cover`; image files and intrinsic dimensions are unchanged. Continuous sliding, hover pause, keyboard behavior, gaps and loop duration are retained. No playback button was restored.

Astro diagnostics passed for 120 files without errors, warnings or hints. The build, 50-entry export and Worker build passed with 87 assets and 174 verified inline-script CSP hashes. Fourteen focused in-process requests verified the shared 4:3 width/height rule, crop styles, mobile maximum, identical focal positions in both groups, nine photographs, absence of the playback control and unchanged 3,162-byte inline hover controller on both home routes. The CSS assertion was made whitespace-tolerant for the compiler's retained `4 / 3` expression. No new interaction suite was needed because the controller did not change. Rendered-browser/device acceptance remains unavailable; no preview infrastructure was retried or bypassed.

## Hover-to-pause photo strip — 8 December 2026

Removed the visible Pause photos / Play photos control at the owner's explicit request. Pointer entry on a hover-capable device pauses the existing animation phase; pointer exit resumes it unless keyboard focus or a persistent Escape stop still holds playback. Focus pauses and focus departure resumes. Escape stops persistently, while Enter allows a later resume after leaving the region. The shortcuts are described for keyboard and assistive-technology users. Touch input does not create a hover state; manual horizontal browsing and reduced-motion support remain. Image assets, natural proportions, responsive heights, spacing and loop speed are unchanged.

Astro diagnostics passed for 120 files with no errors, warnings or hints. The standalone build, 50-entry export and Worker build passed with 87 assets and 174 verified inline-script CSP hashes. Two focused in-process Worker requests verified the control and its text are absent on both home routes, the new 3,162-byte controller remains inline, hover/focus handlers are present, and nine photos, four impact metrics, 36 VC firms and the About link remain. Diff whitespace checks passed. Rendered-browser acceptance remains unavailable; no preview infrastructure was retried or bypassed and no full WCAG claim is made.

## Original photo proportions and continuous motion — 8 December 2026

Replaced the fixed 4:3, four-column gallery and five-second scroll scheduler after the owner reported that photographs were too small and still stationary. The nine unchanged images now retain their natural aspect ratios at a shared responsive height: 320px desktop, 260px tablet and 220px mobile. Two equal groups, including their end gaps, create a continuous CSS loop; the duplicate is inert and excluded from assistive technology. Hover no longer suspends playback. The controller has no timer or intersection dependency, and it starts CSS movement immediately. Pause retains the current animated position; native horizontal browsing, keyboard control, reduced-motion fallback and hidden-document suspension remain available. Position bars and hover zoom were removed.

Source inspection of the previous export found its external 8,141-byte gallery module correctly included and served; no missing module, selector mismatch or CSP block was established. The newly built controller is 2,692 bytes and included inline on both home routes, eliminating that separate module request. This is a concrete delivery simplification, not a confirmed diagnosis of the owner's browser session.

Astro diagnostics passed for 120 files with no errors, warnings or hints. The standalone build, 50-entry export and Worker build passed with 87 assets and 174 verified inline-script CSP hashes. Fifteen focused in-process requests verified both home routes, all nine original ratios, the inert duplicate, inline controller, responsive CSS heights, continuous keyframes, four impact metrics, 36 VC firms and internal About link. The About page remains outside the gallery enhancement. One check was adjusted for the CSS minifier's equivalent `translate(-50%)` serialization; no product change was needed.

An independent source review found no blocking geometry or accessibility issue. Twenty-seven focused lifecycle/interaction assertions passed: immediate playback, hover independence, persistent Pause, Play while focused, horizontal versus vertical input, native/manual keyboard browsing, reduced motion, visibility and page lifecycle. These are source, handler and VM checks. Rendered-browser/device acceptance remains unavailable, and the preview infrastructure was not retried or bypassed. No full WCAG or measured conversion claim is made.

## Photo playback stall correction — 8 December 2026

Reproduced two controller faults after the owner reported hanging images. Repeated small scroll corrections continually replaced the five-second timeout, producing zero advances in a one-minute simulation despite a playing state. Selecting Play under an existing hover suspension also scheduled no advance. The correction retains an eligible timer, keeps scroll-frame work separate from scheduling, limits initial hover to devices that support it, and lets explicit Play clear the current hover suspension. Automatic targets clear on arrival. Pointer direction now determines touch intent, so cancellation/snap adjustments cannot turn a vertical page gesture into a permanent stop. Visible window blur releases input state without disabling an embedded preview; hidden/offscreen suspension remains.

Ninety-six focused VM checks passed against the final source. The original offset-correction case now advances 12 times over 60 seconds; repeated layout notifications also preserve 12 advances. Explicit Play, sticky touch hover, completed-transition cleanup, vertical-touch settling, visible-window blur, hidden/offscreen pauses, reduced motion, deliberate Pause and keyboard stop all pass. These are deterministic controller regressions with mocked geometry/events/timers, not a confirmed diagnosis of the owner's browser session.

Astro diagnostics passed for 120 files without errors, warnings or hints. The standalone build, 50-entry export and Worker build passed with 88 assets and 172 verified inline-script CSP hashes. Four focused in-process requests confirmed both homepage routes serve the corrected bundle byte-for-byte as built and retain nine photos, four impact metrics, 36 VC firms, the motion control and About link. The About page remains outside the gallery enhancement. No photo assets, layout or other page content changed. Rendered-browser/device acceptance remains unavailable; no full WCAG or conversion claim is made.

## Automatic conference photo sliding — 8 December 2026

Enabled automatic movement by one photograph after a five-second dwell, reversing at either end while retaining the existing grouped manual controls. A small Pause photos / Play photos text button is first in keyboard order and visually positioned with the footer controls. Mobile rows reserve their height before controls appear. Hover, offscreen state, document visibility and window focus suspend movement; keyboard focus and deliberate photo browsing stop it until Play is selected. Normal vertical wheel and touch/pen page scrolling preserve autoplay. Pointer intention is captured before focus changes the toggle state. Reduced-motion preferences keep the gallery manual and hide the motion control. Automatic movement does not write to the live status region.

Astro diagnostics passed for 120 files with zero errors, warnings or hints. The standalone build, 50-entry export and Worker build passed with 88 assets and 172 verified inline-script CSP hashes. Eighty-two focused controller checks passed using mocked geometry, events and timers: five-second dwell, every adjacent position and end reversal, a single timer, pointer/focus ordering, vertical versus horizontal gestures, temporary and persistent pauses, reduced motion, manual navigation, mobile final-image access and resize focus/fallback behavior.

Ten focused in-process Worker requests confirmed the loaded autoplay controller on both home routes, nine distinct photos, the native text control before the viewport in focus order, its valid controlled element, reserved mobile rows and loaded styles. The four impact targets, all 36 VC firms and the About destination remain present; the About page retains static figures. No image assets were changed. Source layout review found no blocking issue. Rendered-browser, mobile-device and assistive-technology acceptance remain pending; these checks are not full WCAG conformance or measured conversion evidence. No broader functional suite was rerun for this focused interaction change.

## Expanded conference photo slider — 8 December 2026

Expanded the homepage About gallery from four to nine distinct images: five existing original YSV photographs and four reviewed still frames from the official event montage. The additions preserve full native 1280×720 frames, source timestamps and hashes; exact photographed editions remain unspecified. Their combined size is 294,598 bytes. The gallery keeps equal 4:3 frames and supports native touch/trackpad scrolling, mouse dragging, keyboard navigation and discrete position buttons. Four photos fit on desktop, approximately two on tablet and one with a next-image preview on mobile. The internal About us link remains beside or below the controls. No automatic rotation, pause control, visible caption or eyebrow was added.

Astro diagnostics passed for 120 files with zero errors, warnings or hints. Diagnostics first identified an overly narrow ResizeObserver feature check; the feature test was corrected before the successful final run. The standalone build, 50-entry export and Worker build passed, packaging 88 assets and verifying 172 inline-script CSP hashes. All 44 focused controller checks passed, covering desktop/tablet/mobile page geometry, exact end clamping, nine individually reachable mobile positions, focus after resize, reduced-motion state changes, keyboard modifiers, mouse drag/cancellation, native scrollbar gutters, touch/vertical gestures, bounded scheduling, page lifecycle, resize fallback and duplicate initialization.

Nineteen focused in-process Worker requests verified both home routes, nine unique image records, descriptive lazy-loaded images with intrinsic dimensions, the loaded controller and dynamic-button CSS, all nine image responses and the four new media hashes. The four count-up targets, 36 VC firm records and internal About destination remain present; `/about-us/` keeps its static figures. Source review confirmed the scoped slot styling and that nine 24px-minimum position targets plus gaps fit within the 280px mobile content width. All new stills were inspected at their native size. Rendered-browser, mobile-device and assistive-technology acceptance remain pending; these checks do not establish full WCAG conformance or conversion improvement. No broader functional suite was rerun for this focused gallery change.

## More visible scroll trigger for the impact metrics — 8 December 2026

Following the owner's clarification, the observer now watches each numeral directly and starts at 75% visibility. This replaces the earlier 40% threshold on the surrounding metric box. The one-second count-up, once-per-page-load behavior, static final-value fallback, reduced-motion handling and individual mobile entries are retained. No extra scroll gate, timer control or layout change was introduced.

Astro diagnostics passed for 117 files without errors, warnings or hints. Six focused controller scenarios passed, including observing the actual numeral, waiting at 74% and starting at 75%, finalizing and unobserving the correct target, independent mobile entries, viewport exit/no replay, hidden-tab/blur behavior, reduced-motion changes and duplicate initialization. The build, 50-entry export and Worker build passed with 172 verified inline-script CSP hashes. Three focused Worker requests confirmed the updated controller on both home routes, four exact targets, four photos, no added buttons and 36 VC firms; About-page figures remain static. Source review endorsed the narrower trigger. Rendered browser and mobile-device acceptance remain pending.

## Scroll-triggered impact statistics — 8 December 2026

The four homepage impact metrics now count from zero to their published totals over one second, once per page load. Each statistic starts independently at 40% visibility, preserving the second row's entrance on mobile. The large 25+ history figure stays static. Final totals are present in initial HTML and remain the single accessible value; changing numerals and width reserves are hidden from assistive technology. Plus signs retain their position. Reduced-motion preferences bypass the effect. Leaving the viewport, page visibility changes, blur and pagehide settle active counters without consuming unseen metrics. The About page retains static numbers.

Astro diagnostics passed for 117 files with zero errors, warnings or hints. The standalone build, 50-entry export and Worker build passed, retaining 83 assets and verifying 172 inline-script CSP hashes. Nine in-memory controller scenarios passed: visibility threshold and easing/completion, per-metric entry, initial reduced motion, reduced-motion changes, page lifecycle, initially hidden tabs, viewport exit, unsupported APIs/invalid targets and duplicate initialization. A separate source review found no blocking lifecycle, layout or accessible-markup issue.

Nine focused in-process Worker requests confirmed HTTP 200 on both home routes and `/about-us/`, all four exact targets and final formatted values, one accessible final value per metric, the loaded count-up controller and width-reservation styles, four photos, one internal About CTA, no added section buttons and all 36 VC firms. The About page excludes the animation controller and keeps the shared static statistics. Rendered-browser, device and assistive-technology acceptance remain pending. No full WCAG conformance or conversion improvement is claimed, and no broader functional suite was rerun for this isolated interaction.

## Visual About section and conference photographs — 8 December 2026

Replaced the homepage's paragraph-heavy introduction with one editorial H2: a large red “25+” alongside “years connecting founders and investors.” Added the four exact published organisation statistics, thin dividers and four equally sized 4:3 conference photographs. The photo strip shows four frames on desktop and scrolls horizontally on smaller screens. Its focal crops were reviewed against the actual original photos. One internal About us CTA leads to the About page, which repeats the same shared data. The history/source metadata does not assert an unknown reporting period or unique-person methodology.

Astro diagnostics passed for 116 files with zero errors, warnings or hints. The build, 50-entry export and Worker build passed; the export retains 83 assets and 170 verified inline-script CSP hashes. Focused requests confirmed HTTP 200 on both homepage routes and `/about-us/`, the exact four values and labels, a single accessible About-section heading, four descriptive lazy-loaded photographs, one internal CTA, loaded responsive gallery/container typography styles, keyboard instructions and reduced-motion rules. All four gallery images returned HTTP 200. Both homepage routes retain all 36 VC firms. Calculated contrast on the warm light surface is 4.75:1 for the red, 16.53:1 for primary text and 6.84:1 for supporting text.

The numbers remain visible and static without JavaScript. Existing entrance movement is reused; hover image scaling is limited to fine pointers without reduced-motion preference. Native horizontal scrolling remains available without scripting. Source review found no blocking layout issue. Rendered-browser, device and assistive-technology acceptance remain pending; these checks are not a full WCAG conformance claim. No broader functional suite was rerun for this section-level presentation change.

## Black Antler A and restored Woven symbol — 8 December 2026

Antler now displays a pure black A within its white square. The original press asset's six paths are preserved, with a black backing beneath the compound square/A path. Woven's full symbol is restored: all five original symbol paths use white fill with narrow dark seams, followed by the original white wordmark. Its former crop is removed. These two SVGs are excluded from the general image filter so that their dark detail remains visible. Original occurrences have firm-name image labels; repeated occurrences remain decorative within the hidden copy group. The other 34 firms and all spacing values are unchanged.

Astro diagnostics passed for 113 files with zero errors, warnings or hints. The build, 50-entry export and Worker build passed. Focused in-process requests returned HTTP 200 for both homepage routes and confirmed 36 unique firms, the exact original path geometry for both updated marks and both copies, the black Antler backing, five Woven separators, absence of the crop and all four labelled footer social icons. A static raster of the emitted SVG artwork was visually reviewed on the section's dark background. This is asset-level inspection, not rendered-browser or device acceptance. No broader functional suite was rerun for this local presentation correction.

## Clear VC heading separation, white logos and corporate gradients — 8 December 2026

Separated “Trusted By Top VCs” from its logo rows with 56px desktop / 40px mobile spacing. Horizontal gaps are now 40px / 32px and row gaps are 32px / 28px, respectively. All 36 logos use white presentation. Antler now uses an official single-colour press asset; Draper Dragon and Two Bear Capital preserve their white detail through local threshold/screen treatment; Woven displays its original white wordmark without the multicolour symbol. Selected current-summit, investor-card and updates panels receive static charcoal/slate/teal gradients, disabled under high-contrast preferences and forced colours.

Astro diagnostics passed for 112 files with zero errors, warnings or hints. The standalone build, 50-entry in-process export and Worker build passed. Export verified 170 inline-script CSP hashes. Worker integration passed 156 requests across 41 pages, 83 assets, 12 forms and seven media-range cases. Focused requests on both homepage routes confirmed HTTP 200, the exact heading, 36 original firm entries in three rows of 12, three hidden repeat groups, all 72 white image presentations, four detail-preserving wrappers, two wordmark-only wrappers and no slider buttons. Both routes load the stylesheet containing all six responsive gap values, three gradient tokens and the contrast-preference fallbacks. The served Antler asset matches its updated manifest hash.

Calculated gradient contrast remains at least 6.73:1 for supporting text and 11.36:1 for primary text across the selected panels; the updates input border remains at least 3.04:1 against its panel. Existing motion behaviour and roster order are unchanged. Source and asset review supplement these automated checks; rendered-browser/device and assistive-technology acceptance remain pending. These checks do not constitute full WCAG conformance.

## Increased spacing in the three VC rows — 8 December 2026

Increased horizontal logo gaps from 12px to 32px on desktop and 24px on mobile. Increased vertical row gaps from 8px to 24px on desktop and 20px on mobile. This focused spacing change retains all 36 firms, their editorial order, cell/image sizes, heading spacing and motion controls. The separate 8px gap joining the Revolution icon and company name remains intact. Before publication, the owner clarified the exact heading capitalisation; it now reads “Trusted By Top VCs”.

Astro build and the in-process export passed. Focused Worker requests confirmed both homepage routes return HTTP 200, load the updated stylesheet with all four responsive gap values and retain 36 firm entries. Source review confirmed the repeat groups use the same gap variable for internal spacing and trailing padding, preserving loop geometry. No new tests were added or broad suite rerun for this spacing/capitalisation change. Rendered browser/device verification remains pending.

## Expanded and ordered VC logo rows — 8 December 2026

Expanded the collection from 18 to 36 firms with 18 additions verified against the fresh official NYVS26 roster. The NY bundle contains 184 entries explicitly tagged NYVS26; each selected firm and named representative matches that source. Company-site original logos, hashes, historical representatives and source details are recorded in `nyvs26-vc-firms.json`. The additions are historical published representation, not check-in evidence or a current-summit confirmation.

Replaced modulo distribution with three explicit rows of 12. The editorial order emphasises founder brand recognition and industry prominence, without visible ranks or claims about investment performance. The heading is exactly “TRUSTED BY TOP VCS” and keeps the shared homepage gutter. Cells now use 200px desktop / 160px mobile widths, 80px height, 12px horizontal gaps, 8px row gaps and a 32px heading gap. Loop durations are 80/88/84 seconds. Original artwork bytes are unchanged; eight transparent marks use CSS white monochrome presentation, and the Revolution monogram has a visible company-name label.

Astro diagnostics passed for 112 files with zero errors, warnings or hints. Build and the 156-request Worker validation passed across 41 pages and 83 assets. Focused in-process checks on both home routes confirmed the literal heading, exact first-row order, three rows of 12 unique firms, matching hidden duplicate groups with empty image alternatives, no extra slider buttons and all 18 added assets served with their original hashes. Asset artwork and transparency were visually reviewed on dark/light analysis sheets; source-level responsive sizing was reviewed. Rendered browser/device verification remains pending.

## Venture Summit West logo in the homepage hero — 8 December 2026

Added the organiser-supplied transparent WebP beside the existing event title/date/venue group on both home routes. The image is 192px wide on desktop and stacks above the title at 176px on mobile. The outer event/countdown layout stacks at 1100px to preserve text space. The `heroLogo` data field keeps the new asset scoped to the hero; the navigation remains unchanged. The file is served byte-for-byte as supplied, with explicit intrinsic dimensions and empty alternative text beside the equivalent event name.

Astro build and the 138-request Worker validation passed across 41 pages and 65 assets. Focused in-process checks confirmed one logo within each homepage hero and no duplicate in the header, an HTTP 200 WebP response identical to the upload, the unchanged headline and 160-character introduction, both approved main CTAs and all four countdown units. The removed ticket link stays absent. Source-level responsive layout was reviewed; rendered browser/device verification remains pending.

## Venture Atlanta spacing and updated hero — 8 December 2026

Applied the source-derived Venture Atlanta spacing scale to both homepage layouts: 112px major sections, 80px compact/logo bands and smaller-screen sections, 48px heading gaps, 24px copy gaps, 32px action spacing and 16px button gaps. Footer spacing follows 75px desktop / 45px smaller screens. The common fluid gutters remain; the moving VC rows now extend to the page edges. Photo heights are capped and the doubled dark-section gap is removed. Reference details and intentional adaptations are recorded in HOMEPAGE-PREVIEW.md.

The hero headline is exactly “Where Innovation Meets Capital”. Its description is exactly 160 characters including spaces and punctuation. Its main actions are “Buy tickets for VSW27” and “Become a Partner”, pointing to the internal VSW27 registration and partner pages. The redundant ticket link beneath the countdown is removed.

Astro diagnostics passed for 112 files with zero errors, warnings or hints. Final build and the 137-request Worker validation passed. Focused checks confirmed the exact copy, both CTA labels/URLs, HTTP 200 at both destinations, and the four countdown units with no redundant ticket link beneath them. The countdown's existing post-event link stays hidden until the event ends. The 18 original VC logos and three rows remain. Source-level responsive layout review found no blocking issue; rendered browser/device verification remains pending.

## Shared wide homepage alignment — 8 December 2026

Aligned the header logo, hero, VC section, main section containers and footer to one responsive gutter on `/` and `/homepage-preview/`. Containers now use the available page width; testimonial quotations and controls start at the same left edge while keeping their reading-width caps. Benefit answers and closing paragraphs are capped at 640px. The no-script header navigation also uses the shared gutter.

Source review verified shared left gutters of 20, 30.72, 57.6, 76.8 and 96px at viewport widths of 390, 768, 1440, 1920 and 2560px, assuming a 16px root and excluding scrollbar width. Both equal marquee groups grow to at least one viewport each; the track's 200% minimum and equal flex growth prevent empty loops on wider screens, with sizing reset for reduced motion.

Astro diagnostics passed for 112 files with zero errors, warnings or hints. Final build and the 137-request Worker validation passed. Export contains 50 page/endpoint entries, 64 assets and 170 verified inline-script CSP hashes. Focused in-process checks verified that only the two home routes enable the wide layout and that both retain the exact VC heading, 18 original logos and three rows without the removed subtitle or Previous/Next controls. Other pages retain existing layout fallbacks. Rendered browser/device verification remains pending.

## Automatic VC logo rows and heading-only copy — 8 December 2026

Replaced the manual Previous/Next slider with three continuous CSS loops on both home routes. Removed the supporting sentence so the only visible descriptive copy is “Trusted by top VCs”. All 18 source logos are preserved; repeated groups are hidden from assistive technology. Hover/focus, visibility and reduced-motion states control animation, with a persistent Escape stop and native horizontal browsing fallback.

Astro diagnostics passed for 112 files with zero errors, warnings or hints, and the build passed. The 137-request Worker validation passed. Direct in-process checks confirmed the section remains immediately after the hero on both routes, with three rows, 18 original logo items, three inaccessible repeat groups, and no Previous/Next buttons or supporting sentence. A focused in-memory controller check passed for visibility, page lifecycle, reduced motion, Escape/Enter, scroll reset, touch focus and duplicate initialization. Source-level loop geometry and CSS pause precedence were reviewed. Rendered-browser/device validation remains pending.

## VC trust section on the main homepage — 8 December 2026

The VC logo section previously appeared only on `/homepage-preview/`. Removed that layout condition so both home layouts render the three-row slider directly after the hero. The remaining keynote and event-layout proposal stays on its review route.

Astro build and the existing 137-request Worker validation passed. Direct in-process requests to both `/` and `/homepage-preview/` returned HTTP 200 and verified one trust section, immediately after the hero, with all 18 logo items present. Export contains 50 page/endpoint entries, 64 assets and 170 verified inline-script CSP hashes. No browser or device rendering check was performed.

## Homepage proof and summit layout preview — 8 December 2026

The owner requested a visual preview of past keynotes, a current-to-past-event arrangement, and a three-to-four-row VC slider. `/homepage-preview/` provides the full proposed homepage with a three-row manual logo slider, 18 original corporate-trust logos, six verified past-keynote portraits/company marks, a current-event people link, and three past editions below the current summit. The main homepage retains the completed hero cleanup. This separate preview is explicitly noindexed and excluded from the sitemap.

| Check | Result |
| --- | --- |
| Astro diagnostics | 112 files; zero errors, warnings or hints |
| Build | Passed with existing dependencies |
| Route audit | 41 pages, 42 internal destinations, 280 anchors, 59 referenced assets, 12 forms, 164 footer social destinations and 118 handler requests; zero legacy-site navigation links |
| Source assets | 18 original VC PNG logos and 12 original keynote portrait/company-logo images copied unchanged; source URLs, selectors and hashes retained |
| Slider controller | Focused bounds, endpoint, focus, reduced-motion, resize and duplicate-initialization checks passed; integrated TypeScript check passed |
| Export | 50 page/endpoint entries, 64 assets and 169 verified inline-script CSP hashes |
| Worker validation | 137 requests passed, including seven video-range cases |
| Exported content | Confirmed 18 logo items, six keynote cards, current-event speaker destination, three past editions, preview noindex/sitemap exclusion, and absence of the removed timer control/start-time line on both home layouts |

The actual corporate homepage explicitly supplies the “Trusted by top VCs” and past-keynote sections. Neither collection is used as a confirmed 2027 roster. A fresh review of the West27 bundle still found the recent-summit investor heading and historical NYVS26 profile context. See HOMEPAGE-PREVIEW.md for source provenance and content boundaries. No rendered-browser, real-device or assistive-technology acceptance was performed; this is not a full WCAG conformance claim.

## Hero countdown cleanup — 8 December 2026

The owner explicitly requested removal of both the visible planned-start line and the timer Pause/Resume control after restoring the previous layout. Both are removed from the shared hero countdown. The approved internal timestamp remains so the Days, Hours, Minutes and Seconds continue running; the event date range remains May 18–19, 2027. The hero video control is independent.

Astro diagnostics: 106 files, zero errors/warnings/hints. Build and route audit passed: 40 pages, 258 anchors, 29 referenced assets and 12 forms. Export: 49 entries, 34 assets and 159 verified inline-script CSP hashes. Worker validation: 106 requests passed. Exported markup on both `/` and `/events/vsw27/` confirms no planned-start line or timer control, with the date range and four units retained. No rendered-browser acceptance was performed. Automatically updating seconds without a stop control remain an accessibility review item; this is the owner's requested treatment, not a full WCAG conformance claim.

## Audience FAQs, social icons, timed countdown and homepage interaction — 8 December 2026

This pass follows the owner's request for audience-specific FAQs, four icon-only social links, a four-unit hero countdown and more homepage interactivity inspired by TechBBQ and Slush. The approved working countdown target is 18 May 2027 at 4:00 p.m. Pacific, visibly labelled planned. Event schema and calendar reminders remain date-only.

| Check | Result and scope |
| --- | --- |
| Astro diagnostics | 106 files; zero errors, warnings or hints |
| Standalone build | Passed; no dependency or media additions |
| Built-handler route audit | 40 pages, 41 internal destinations, 258 anchors, 29 referenced assets, 12 forms, 160 footer social destinations and 87 requests; zero navigation anchors to the legacy YSV site |
| Countdown | 26 pure date/state checks and four extracted-controller checks passed, including explicit offset, before/after opening, pause, resume, page visibility and focus on expiry |
| Audience FAQs | 18 focused actual-script mock-DOM checks passed, including tab keyboard interaction, deep links, disclosure opening, query preservation and focus recovery |
| Audience paths | 16 focused mock-DOM checks passed, including responsive orientation, selection, deep links and initialization safeguards |
| Testimonials | Focused controller checks passed for quiet initialization, manual navigation, wraparound, focus retention, hidden-media pausing and incomplete-markup fallback |
| Review export | 49 page/endpoint entries, 34 assets and 159 verified inline-script CSP hashes |
| Worker integration | 106 requests passed, including seven video-range cases; no listening server or network calls |
| Source review | Native benefit disclosures, reduced-motion handling, always-visible content, keyboard focus and edition-specific FAQ qualifications reviewed |

All four audience groups and all testimonial accounts remain server-rendered and readable without JavaScript. Homepage enhancements selectively expose panels; the complete FAQ page retains 28 answers. The new footer destinations are LinkedIn, YouTube, Facebook and the owner's confirmed Instagram URL. No new third-party embed or tracking code was added. The 12 forms remain validation-only.

These checks do not constitute rendered-browser, real-device, screen-reader or full WCAG acceptance. Those checks remain pending. The announcement strip retains the previously requested hover/focus pause behavior and its existing persistent-pause review item. See [LANDING-REBUILD.md](LANDING-REBUILD.md) for the content, competitor evidence and section review sequence.

## General YSV homepage, light sections and countdown — 8 December 2026

This update supersedes the previous shared-home/current-event canonical model. The homepage is now general YSV content, with a compact West feature in the hero and one body feature. The West overview retains its detailed event content and its own canonical URL. General FAQs lead with who should attend and why.

| Check | Result and scope |
| --- | --- |
| Astro diagnostics | 98 files; zero errors, warnings or hints |
| Standalone build | Passed; no dependency or media additions |
| Route audit | 40 pages, 41 internal destinations, 246 anchors, 29 referenced assets, 12 lead forms, 160 footer social destinations and 87 requests |
| Canonicals | Distinct homepage and event URLs; 39 sitemap-eligible pages |
| Countdown | 14 pure date/state checks passed, including Pacific midnight, DST, current/ended and postponed/cancelled states |
| Review export | 49 entries, 34 assets and 148 inline-script CSP hashes verified |
| Worker validation | 106 requests passed, including seven video byte-range cases |
| Light-section colour checks | Calculated text contrast 16.53:1 primary and 6.84:1 supporting on #F3F1EC; focus colour 8.09:1 |

No rendered-browser, device or screen-reader acceptance was completed in this pass. Existing test-only form boundaries and announcement motion review remain. See [LANDING-REBUILD.md](LANDING-REBUILD.md) for the current content and design specification.

## Shared current-summit landing — 8 December 2026

| Check | Result and scope |
| --- | --- |
| Astro diagnostics | 95 files; zero errors, warnings or hints |
| Standalone build | Passed; existing dependencies retained |
| Built-handler route audit | 40 pages, 41 internal destinations, 252 anchors, 28 referenced assets, 12 lead forms, 160 footer social links, 86 requests and zero old-site navigation anchors |
| Canonical/sitemap lifecycle | Shared current overview canonical points to home; 38 current eligible URLs; ended campaign restores 39; SSR sitemap resolves per request |
| Hero behaviour | 15 focused checks of actual script using mocked DOM/media events, covering motion/data preferences, explicit controls, visibility and failure fallback |
| Review export | 49 page/endpoint entries, 33 assets and 146 verified inline-script CSP hashes |
| Review Worker | 105 in-process requests passed, including seven MP4 byte-range/HEAD/conditional-range cases; 12 forms retain validation-only behaviour |
| Media | Two muted official-footage derivatives, 16 seconds each; desktop 1,600,803 bytes and mobile 750,080 bytes |

The homepage and `/events/vsw27/` now share the complete current-summit landing. This verification did not include rendered-browser, real-device or screen-reader acceptance. Source-level accessibility and calculated contrast checks are not a WCAG certificate. The announcement strip’s existing hover-only persistent-pause limitation remains recorded. See [LANDING-REBUILD.md](LANDING-REBUILD.md) for content, design, maintenance and launch boundaries.

## Self-contained event UI and social footer — 8 December 2026

| Check | Result and scope |
| --- | --- |
| Astro diagnostics | 90 files; zero errors, warnings or hints |
| Unit and contract tests | 48 passed; content, lifecycle, signup and lead-handling boundaries retained |
| Standalone build | Passed with no dependency or media additions |
| Built-handler route audit | 40 pages, 41 internal destinations, 244 anchors, 26 referenced assets, 12 lead forms, four missing-route cases, eight POST checks and 84 requests |
| Old-site navigation | Zero anchors to youngstartup.com or its subdomains across all 40 declared content routes |
| Social footer | Four published profile links on each route: 160 checked destinations with new-tab labels and noopener protection |
| Review export | 49 page/endpoint entries, 30 assets and 103 verified inline-script CSP hashes |
| Review Worker check | 40 pages, 30 assets, 12 lead forms and 95 in-process requests; no persistent test records |
| Extended HTML check | 41 rendered HTML pages including the error page: zero legacy navigation links, 164 footer social links, on-page programme facts and three local pass choices |
| Media | All 16 original public files unchanged byte-for-byte |

The programme now contains its own event-information panel and local next steps. Pass cards lead to an in-page selector; account actions use the signup preview and internal support page. Source review corrected duplicated scroll clearance, honest no-JavaScript card labels and focus visibility for pass selection. Original evidence URLs remain in data rather than visitor navigation. Calendar reminders contain no old-site destination.

These checks use source analysis and in-process handlers. No new rendered-browser, mobile-device or screen-reader assessment was performed. The Facebook footer URL is the exact link published by YSV's Flickr profile; current target availability was not independently verified. Full keyboard, reflow, contrast, social-destination and transaction acceptance remain release tasks. See [UI-NAVIGATION.md](UI-NAVIGATION.md).

## Homepage and summit design, first pass — 8 December 2026

| Check | Result and scope |
| --- | --- |
| Astro diagnostics | 87 files; zero errors, warnings or hints |
| Unit and contract tests | 48 passed; form, event lifecycle, profile and signup boundaries retained |
| Standalone build | Passed; no dependency changes |
| Built-handler route audit | 40 pages, 41 internal destinations, 171 anchors, 27 referenced assets, 12 lead forms, four missing-route cases, eight POST checks and 85 requests |
| Review export | 49 page/endpoint entries, 30 assets and 102 verified inline-script CSP hashes |
| Review Worker check | 40 pages, 30 assets, 12 lead forms and 95 in-process requests; no persistent test records |
| Hero and navigation contracts | 28 static rendered-HTML checks passed: contextual summit actions, separate anchors, page headings, event identity, mobile disclosure defaults, event facts, DOM order and historical-proof placement |
| Media | All 16 original public files unchanged byte-for-byte; no new media |

Both opening sections now share an event-information panel. The mobile DOM places event facts and actions before the photograph. The top summit strip retains its position above the brand navigation, and its action adapts to the visitor's current page. On event pages, the brand header scrolls away and local navigation stays visible; expanded mobile navigation has a bounded scrollable list. Source review corrected focus handling across both responsive transitions.

The checks used source analysis and in-process handlers with no external network requests or listening servers. This pass has not received rendered browser, screen-reader or mobile-device acceptance. Final reflow, keyboard behaviour, focus visibility, contrast, image crops and external transaction journeys remain to be reviewed. No WCAG conformance or conversion-rate improvement is claimed. See [DESIGN-PASS-01.md](DESIGN-PASS-01.md) for scope and decisions.

## Previous whole-site enhancement — 7 December 2026

| Check | Result and scope |
| --- | --- |
| Astro diagnostics | 85 files; zero errors, warnings or hints |
| Unit and contract tests | 48 passed, including event-action retirement, profile provenance and isolated signup validation |
| Standalone build | Passed with the existing lockfile; no dependency additions |
| Built-handler route audit | 40 pages, 41 internal destinations, 171 anchors, 26 referenced assets, 12 lead forms, four missing-route cases, eight POST checks and 84 requests |
| Sitemap boundary | 39 eligible routes; `/signup/` excluded and independently noindexed |
| Review export | 49 page/endpoint entries, 29 assets and 102 verified inline-script CSP hashes |
| Review Worker check | 40 pages, 29 assets, 12 lead forms and 94 in-process requests; no persistent test records |
| Profile source data | 26 profiles, 26 sourced company destinations, 20 sourced biographical summaries; historical scope retained |
| Media | All 16 original public files unchanged byte-for-byte; no new media |

The full audits prohibit external requests and listening servers. Signup is separate from the lead receiver: seven unnamed preview inputs, initially disabled submission, browser-only validation and explicit live account links. New source-level lifecycle review corrected focus return after crossing the desktop breakpoint, cancelled/postponed page language, and the distinction between future event dates and an open application window.

This release has not received a fresh rendered browser, mobile-device or screen-reader audit. Native-dialog interaction, keyboard traversal, responsive reflow, visual contrast and the external account/checkout journeys still require manual acceptance. Automated passes are not a WCAG conformance certificate or proof of conversion improvement.

## Previous full rebuild release — 7 December 2026

This section preserves the earlier full-rebuild verification and its narrower browser observations.

| Check | Latest result |
| --- | --- |
| `npm run check` | Passed, 68 files; zero errors, warnings or hints |
| `npm test` | All 37 passed: 20 form/lifecycle tests, 11 event-content tests and six testimonial tests |
| `npm run build` | Standalone Node build passed |
| `npm run audit:routes` | Passed, 37 pages, 38 internal destinations, 123 anchors, 24 referenced assets, 12 forms, four missing-route cases, eight POST checks and 79 handler requests |
| Review export | 46 page/endpoint entries, 27 packaged assets and 90 verified inline-script CSP hashes; no network requests or listening server |
| Review Worker check | Passed, 37 pages, 27 assets, 12 forms and 89 requests; no persistent test records |
| New content integration | 13 directory accounts; home/startup/investor/West selections of three, application/alumni selections of two; seven keynotes and nine external archive links |
| Existing asset preservation | All 16 public files unchanged against the previous review source |

Rendered-HTML inspection confirmed labelled testimonial filters, historical-source isolation, no empty testimonial section/anchor on New York or the partner page, correct summit-strip order and use of the verified West overview for unreconciled original agenda/partner handoffs. Source review corrected an archive select's erased chevron, retained its control-border contrast, protected testimonial filter sizing at narrow widths, and synchronised the selected publication collection with the directory URL.

The route auditor previously treated JavaScript's `new URL(window.location.href)` as a CSS asset reference. Its CSS-URL scan now inspects style blocks/attributes only; the built audit passes while still checking actual CSS assets. It also includes caption-track references and local destinations reached with query parameters.

No new browser or headless test was performed. Complete mobile, keyboard, screen-reader, zoom/reflow, rendered contrast, caption/media and external transaction checks remain pending. Populated future agenda/roster/partner/venue records must be reviewed after actual content is supplied. This release does not establish WCAG conformance, commercial delivery or measured conversion improvement.

## Prior verification history

Reviewed **7 December 2026**. This record applies to the source supplied in the YSV Astro website download. The build environment was Linux with Node **24.22.3**, Astro **7.4.14** and `@astrojs/node` **11.1.15**. A separate hosted review is available with restricted access. No live commercial transaction or message delivery was performed.

## Completed checks

| Check | Result | Scope |
| --- | --- | --- |
| `npm run check` | Passed: 54 files, 0 errors, 0 warnings, 0 hints | Astro and TypeScript diagnostics, including the summit strip and expanded West content |
| `npm test` | Passed: 20 tests | Server validation, private local receipts, origin checks, payload limits, honeypot, rate limits, idempotency, mocked webhook acceptance/failure, native form responses and event lifecycle |
| `npm run build` | Passed | Standalone Node production build |
| `npm run audit:routes` | Passed: 77 handler requests | Built pages, destinations, anchors, assets, metadata, endpoints and integrated form storage |
| Launcher syntax | Passed | `node --check scripts/start-local.mjs` and `bash -n Start-YSV.command` |
| Launcher review | Completed | Quoted paths, Node prerequisite, official installed CLI options, health readiness and explicit port-conflict handling |
| Desktop visual review | Completed for selected pages | Homepage, startup pass comparison, dark appearance, authentic imagery and primary actions |
| Consent browser spot checks | Passed for the exercised flow | Reject optional choices, persistence across navigation, reopen settings, unchecked optional categories, Escape close and focus return |

The npm client printed a warning about the execution environment's `http-proxy` configuration. It did not cause a failed command and is not a project configuration setting.

## Built route and integration audit

The audit imports the generated Node handler with automatic server startup disabled. It prevents both network fetches and listening servers during the run. Its fictional form records use a separate temporary directory, which is removed afterward.

| Item | Verified count or result |
| --- | --- |
| Public content pages | 37 direct successful responses |
| Internal link destinations | 38 |
| Linked anchors | 120 |
| Referenced assets | 22 |
| Rendered lead forms | 12, all using `POST /api/leads/` |
| Missing routes | 4 genuine 404 responses with noindex |
| Form POST checks | 8 |
| Startup health check | Correct application/status response and no-store |
| Private form listing | GET is rejected with 405 |
| Supporting endpoints | Robots, sitemap and calendar files passed |
| Temporary fixture cleanup | Confirmed |

The eight POST checks cover contact, partner, investor, summit-update and newsletter requests; a same-reference retry; missing subscription permission; and a native HTML form submission. The audit checks the resulting private records and truthful local receipt responses. It does not contact the configured production receiver.

During browser review, the form action lacked the trailing slash required by the routing configuration. That was corrected to `/api/leads/`. The integrated compiled-handler POST checks passed after the correction. A complete post-correction browser submission was not observed because further browser interaction was blocked.

## Accessibility scope

The implementation includes semantic headings and landmarks, a skip link, explicit form labels and error summaries, visible focus, native dialogs and disclosures, reduced-motion styling, descriptive image alternatives and consent controls with equally discoverable accept/reject choices. Mobile breakpoints and horizontal table handling are implemented.

These features and the checks above do **not** establish WCAG 2.2 AA conformance. Further cloud-browser interaction was blocked after the desktop and consent checks. The following remain to be exercised on the local final build:

- Mobile layouts and complete mobile tasks, including the menu, forms and ticket comparison.
- Keyboard traversal through every template and error state.
- Screen-reader announcements, landmarks, forms and dialog interactions.
- Text scaling, 400% zoom/reflow, text spacing, target spacing and rendered contrast.
- Browser form submission and recovery after the trailing-slash fix.
- Consent expiry, blocked-storage behavior and cross-tab changes in real browsers.
- Production CSP behavior with all interactive components.

No accessibility score or certification is claimed. Record findings against actual tasks and fix them before declaring public conformance.

## Platform and external-service limits

The website was built and tested on Linux. The macOS and Windows launchers are provided, but have not been executed on those operating systems. They require Node 24 or newer and internet access for the first dependency installation. The archive excludes platform-specific installed dependencies so each laptop installs the correct versions from the lockfile.

Ticket purchase and presentation application links hand off to existing YSV services. Their complete journeys, production routing preservation, final checkout amounts, receipts and provider-side acceptance require separate validation. The connected webhook path was tested with controlled responses, not a real email or CRM system.

Keep the default local form mode and preview noindex settings until the relevant operating requirements in [LAUNCH.md](LAUNCH.md) are complete.


## Navigation update

The header now includes the selected upcoming summit's name, dates, venue and compact location, with one link to its overview. The mobile menu includes the full venue and city. The ticket destination uses the same selected event. Measured header offsets replace fixed anchor/sidebar offsets, and short viewports use a nonsticky header.

The Astro diagnostics and production build passed for this change. The hosted preview's integration check passed across all 37 public pages, assets and supporting endpoints. The responsive implementation received a source review; no new browser-based mobile or keyboard check is claimed.

## Summit identity and West content update

The summit strip now precedes the YSV navigation. Its live-text event wordmark has the full event name as an accessible label; it is not a retrieved official logo image. All eight event sections are exposed on desktop and in the native mobile disclosure. The mobile navigation dialog has an accessible name, exact-page current-link semantics and a measured scroll offset for its sticky internal toolbar. Escape closes the event disclosure and returns focus to its summary.

West now uses its own 20 source-qualified recent-summit names and firms, with six examples on the overview and all 20 in a searchable directory. New York keeps its own historical records. The startup page includes seven sector categories, 54 specialisms and eight separate Seed Stage areas. Pass quantities remain one, one and three; investor and general registration routes point to the official category overview.

For this update, the full Astro diagnostics passed with 54 files and no issues. The production build and built-handler route audit passed: 37 pages, 120 anchors, 22 referenced assets, 12 forms and 77 handler requests. No external network calls or listening server were used by that audit. The earlier 20-unit-test record remains applicable to the unchanged form and lifecycle logic; those unit tests were not rerun solely for copy and navigation changes.

Source review supports the implemented hierarchy, labels and native controls. It does not establish mobile rendering, screen-reader output or full keyboard/reflow/contrast conformance. The remaining manual checks above still apply, particularly reverse tabbing within the mobile dialog and reviewing the expanded event pages at narrow widths. Current-source completeness limits are documented in [EVENT-EXPERIENCE.md](EVENT-EXPERIENCE.md).

The updated hosted-preview export verified 88 inline scripts and their content-security-policy hashes. Its integration check passed across 37 public pages, 25 assets, 12 rendered forms and 87 in-process requests, with no network requests, listening server or persistent test records. A separate rendered-HTML structural check verified the top-strip order on all 37 pages, all eight navigation destinations on all 16 event pages, the 20 West directory records and six overview examples, all 54 specialisms and eight Seed Stage areas, and preservation of the New York archive records. These were handler/HTML checks, not browser interaction tests.
