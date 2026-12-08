# Current-summit landing rebuild

Implemented 8 December 2026 for the YSV review site.

## Visitor journey

The homepage is the current Venture Summit campaign. The existing `/events/vsw27/` URL renders the same component, stays directly accessible and points its canonical URL to `/`. The sitemap includes the homepage and excludes this duplicate overview. Supporting event routes retain their own content and navigation. No visitor link routes back to the old YSV website or account portal.

| Section | Purpose and content |
| --- | --- |
| Hero | Full-width YSV footage, “Where Innovation Meets Capital”, Venture Summit West 2027, May 18–19, Computer History Museum, Silicon Valley, and ticket/application actions |
| Summit highlights | Two event days; more than 100 Top Innovators sought through selection; one-to-one matchmaking opportunities with Gold/Platinum access |
| Section navigation | Direct links to founder benefits, presenting, investor community, programme, passes and venue |
| Matchmaking | Profile, suggested connections and accepted meeting requests, with access requirements stated |
| Startup presentations | Application invitation and the event’s technology sectors |
| Investor community | Four real historical New York 2026 portraits, company names and profile dialogs; historical scope stated explicitly |
| Testimonials | The shared site-wide collection, with existing attributions and context |
| Programme | Company presentations, investor perspectives and networking, linking to the event programme |
| Participation | Attend versus apply; qualitative Silver, Gold and Platinum access descriptions |
| Venue | Actual museum, address and event dates; local travel page and calendar download |
| Community and partners | YSV’s purpose and opportunities for organisations reaching founders and investors |
| Questions | Practical participation, matchmaking, roster and accessibility answers |
| Closing action | “Accelerate Your Capital Raise.”, passes, presentation application and one summit-updates form |
| Footer | Existing contact, social, privacy, cookie, accessibility and consent-settings destinations |

## Visual system

A dark editorial design uses `#111312` as the base, `#1C2024` for section bands, `#282D33` for testimonial/closing features and `#D70026` for primary actions. Sections vary through photography, typography, space and layout. No decorative eyebrows, gradients, glow effects or ornamental arrows were added. Headline/copy reading widths remain controlled while the hero media spans the browser. Mobile layouts stack and allow the hero to grow with its content.

The hero overlay guarantees a sufficiently dark background for the light copy even over a white video frame. Calculated contrast is 6.40:1 for `#F3F1EC` on the worst-case `#575757` overlay result; white on the crimson primary action is 5.36:1. These calculations do not replace rendered-browser review.

## Media and motion

See [LANDING-MEDIA.md](LANDING-MEDIA.md) for official source provenance and dimensions. Desktop and mobile clips total 2.35 MB; a device selects one variant. The poster loads first and every essential message remains in HTML. Reduced motion and Save-Data suppress automatic video loading. A compact native play/pause control permits explicit playback; user Pause persists through viewport and tab-visibility changes. Background playback pauses out of view. Errors retain the still image.

The review Worker serves local MP4 files with their correct content type and supports single byte ranges for loading/seek behaviour. No third-party video player is embedded.

The previously approved scrolling announcement retains its hover/focus/reduced-motion behaviour. Its lack of a persistent explicit pause mechanism remains a WCAG 2.2.2 review item; this landing work does not claim complete WCAG conformance.

## Content boundaries

Primary sources:
- https://youngstartup.com/
- https://youngstartup.com/events/vsw27/
- https://youngstartup.com/events/vsw27/registration

Design references:
- https://techbbq.dk/
- https://www.bitsandpretzels.com/
- https://websummit.com/

The references inform event-first hierarchy, founder participation paths, human imagery and readable practical information. No measured conversion improvement is claimed.

The 100+ value is a selection target, not a confirmed roster. Audience totals, meetings totals, AUM claims, exact countdowns and conflicting pass quantities/prices are not repeated on this landing. Matchmaking depends on acceptance and availability. Investor listings and footage are historical community proof. A ticket does not promise a presentation slot, meeting or investment.

The West recent-investor collection currently has no portraits. This landing therefore uses verified historical New York 2026 portraits with explicit context. Standalone company-logo files are still needed; the profile component retains its existing firm-initial fallback where unavailable. Replace historical selections only when current participant details and approved assets are supplied.

## Content maintenance

- Event facts: `src/data/site.ts`
- Current-edition landing copy: `src/data/landing-content.ts`
- Shared testimonial feed: `src/data/testimonials.json`
- Profile details and optional logos: `src/data/investor-profile-details.json`
- Page body: `src/components/CurrentSummitLanding.astro`
- Video hero and behaviour: `src/components/HomeHero.astro`, `src/scripts/hero-video.ts`

Each future featured edition needs reviewed landing copy before it is made current. SSR sitemap helpers resolve the current campaign per request; the exported review remains a dated snapshot and requires a new build for a campaign rollover.

## Verification and remaining acceptance

Astro diagnostics passed for 95 files with no errors, warnings or hints. The standalone build and 40-page route audit passed: 252 anchors, 12 forms, 160 footer social links and zero old-site navigation anchors. The export includes 49 page/endpoint entries, 33 assets and 146 verified inline-script CSP hashes. The Worker check passed 105 requests, including seven media-range cases. Fifteen focused motion-behaviour assertions passed against the actual script using mocked DOM/media events. Active/ended campaign canonical and sitemap checks passed.

No rendered-browser, real-device playback or assistive-technology acceptance was completed in this pass. The preview validates fictional form entries without saving, sending or creating subscriptions, accounts, purchased passes or applications. Final production work includes confirmed pass prices/quantities, the West 2027 roster and logos, approved media, real commercial connections and device/accessibility acceptance.
