# Startup Page and Benefits

The `/startups/` page follows the requested compact sequence:

1. Call for Top Innovators, with the Venture Summit West logo and application action.
2. Featured Sectors, using eight compact disclosure rows with all original focus areas retained.
3. Get Noticed / Get Funded / Grow Faster, grouped in one full-width charcoal section.
4. What You Get From a Venture Summit, with a real summit photograph and four benefits in icon-led expandable cards.
5. Founders. In Their Own Words., with eight original testimonials in one horizontal carousel.
6. Newsletter signup, with Startup preset and no audience dropdown.

Repeated participation, journey, fit, FAQ and final CTA sections have been removed to shorten the page.

## Design and Motion

The layout uses the existing Inter type scale, page gutters and ticket red (`#D70026`). The [Bits & Pretzels homepage](https://www.bitsandpretzels.com/) supplied the reference for the large two-part headings and independently moving second word. Its copy and media have not been used.

Each heading has exactly one visible second word. GSAP / ScrollTrigger moves that word vertically while the visitor scrolls through the row, in either direction. There is no duplicate text beneath it and no extended pinned section. The complete heading is exposed as its accessible name. Direct heading anchors reveal the complete heading.

Without JavaScript, with reduced motion, with forced colors, and in print, the headings remain static. Match-media and Astro page-swap cleanup remove the component's animation and listeners.

## Benefits and Content Fidelity

- **A Platform for Your Startup:** Selected, pre-vetted Top Innovators present their technology, innovation and products to investors and potential strategic partners.
- **Matchmaking & One-on-One Meetings:** Venture Summit West Gold / Platinum tickets include the Matchmaking & Scheduling app. Visitors can upload a profile, review matches and request meetings. Acceptance and availability are explicit.
- **Connections Beyond the Pitch:** Conversations with investors, founders, corporate teams and potential strategic partners.
- **Investor Insights You Can Use:** VC, corporate VC and angel investor perspectives on emerging technologies, market trends and startup challenges.

Copy follows the existing `HomeWhyAttend.astro` benefit content and its published [Venture Summit West overview](https://www.youngstartup.com/events/vsw27/). Edition-specific Gold / Platinum language appears only when the featured event is `vsw27`; other editions direct visitors to their own pass inclusions. Neither selection nor funding is promised.

The benefit photograph comes from `conferenceGalleryPhotos`, using the `window-conversation` entry. It is a real event scene from the user's supplied photo collection.

The four benefit headings have red stroke icons and native details/summary disclosures. Descriptions start collapsed and open when the visitor clicks the heading row or uses the keyboard. Every original description and the matchmaking availability note are retained.

## Expandable Card Follow-up — December 10, 2026

The user supplied the Venture Atlanta “Choose Your Path” closed/open screenshots and requested the same interaction pattern. The four YSV benefits now use rounded light cards against charcoal and a subtle red glow, beside the existing networking photograph. The original section heading and YSV typography remain. An external circular plus changes to a close mark on expansion.

Each open card reveals its full description and a contextual action with a red circular arrow. The previous shared action row is replaced by these individual actions:

| Benefit | CTA | Destination |
| --- | --- | --- |
| A Platform for Your Startup | Apply to Present | Current summit application |
| Matchmaking & One-on-One Meetings | Explore Gold & Platinum | Current summit registration; edition-specific label only for VSW27 |
| Connections Beyond the Pitch | Attend a Summit | Current summit registration |
| Investor Insights You Can Use | Meet the Investors | Current summit speakers; investors page fallback |

The enhanced interaction allows one expanded card at a time, with a short open/close transition and a restrained CTA-arrow hover/focus motion. Native disclosures provide the no-JavaScript fallback; reduced-motion preferences are respected.

Reference reviewed: https://www.ventureatlanta.org/ — “Choose Your Path.” The reference's interaction was observed with Pitch closed and Attend expanded. YSV's descriptions, imagery, typography and brand colours are used in the implementation.

### Card Verification

- Astro checked 152 files with zero errors, warnings or hints; production build and static export passed.
- At 320, 390, 768, 1024, 1440 and 1920px, the matchmaking card opens completely with no page or heading overflow, clipped body copy, or CTA outside its card. Its availability note is intact at every width.
- Opening a second card closes the previous one. Enter toggles the focused summary; double-clicking an initially closed card returns it to closed without stale animation heights. Clicking the circular plus opens its associated card.
- In a 390px sandboxed frame with scripts disabled, the native disclosure and its CTA remain available with no horizontal overflow.
- All four CTA destinations are current internal routes: application, registration, registration and speakers. The existing GSAP tagline animation remains separate.
- Desktop visual evidence: `docs/screenshots/startup-expandable-benefits-v95.jpg`.

## Testimonials

The existing quotations, circular portraits, names and companies are retained for Dave Gwozdz, Cora Leibig, Daniel Ellis, Samantha Scott, Igal Ladabaum, Daniel J. Schultz, Mo Hamzian and Scott Larson. The seven people in the supplied screenshots appear first. All eight testimonials fit in a single horizontal collection.

The optional `visibleCards={4}` layout is scoped to this carousel. It uses four card widths from 1280px, three from 1000px, two from 700px and one on mobile. The existing 8px/s automatic movement, hover/focus pause, manual scrolling and reduced-motion behavior remain. Homepage and testimonial directory layouts are unchanged.

## Newsletter

`HomeNewsletter` accepts an optional `fixedAudience` and unique `id`. The startup instance uses `fixedAudience="Startup"`, renders a hidden audience input and omits the dropdown. First name and email are required; last name is optional. The shared homepage form keeps its existing audience dropdown. Both forms remain design previews as requested, without an activated subscription service.
