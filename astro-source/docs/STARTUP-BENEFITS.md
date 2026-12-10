# Startup Benefits

The `/startups/` page replaces its combined “Get Noticed | Get Funded | Grow Faster” block with three full-width editorial sections. Its existing hero, Venture Summit West logo, sector content, founder testimonials and other participation content are retained.

## Design and Motion

The layout uses the existing Inter type scale, page gutters, section spacing and ticket red (`#D70026`). Large two-part headings sit above an image and benefit description. Light, charcoal and light sections separate the three ideas without introducing a new palette. The second section reverses the image and copy on desktop; every section returns to image then copy on mobile.

The [Bits & Pretzels homepage](https://www.bitsandpretzels.com/) supplied the visual reference for the large split heading and moving second word. Its copy and media have not been used. A local GSAP / ScrollTrigger enhancement moves a red copy of the second word from below into alignment as the visitor scrolls. The full semantic heading remains in place underneath, so neither comprehension nor accessibility depends on the animation. The heading has a short sticky interval on tall desktop viewports.

Without JavaScript, in reduced-motion mode, in forced-colors mode and in print, complete headings are static. Keyboard focus completes the relevant heading motion. Match-media cleanup and Astro page-swap cleanup remove component-owned animations and listeners.

## Content Fidelity

- **Get Noticed:** Applying for Top Innovator consideration, pre-vetted presenting companies, and the opportunity to present to investors and potential strategic partners. The copy describes selection; it does not promise acceptance.
- **Get Funded:** Meeting potential investors and the published Venture Summit West Gold / Platinum Matchmaking & Scheduling app access. Visitors can create a profile, review suggested matches and request meetings. Acceptance and availability remain explicit; funding is not promised.
- **Grow Faster:** Investor perspectives, emerging technologies, issues facing startup CEOs, founder peers and potential strategic partner relationships.

Copy follows the existing `HomeWhyAttend.astro` benefit content and its published [Venture Summit West overview source](https://www.youngstartup.com/events/vsw27/). Edition-specific Gold / Platinum language is used only when the featured event is `vsw27`; other editions direct visitors to their own pass inclusions.

## Photography

All photographs come from the existing verified `conferenceGalleryPhotos` data. No new or generated imagery is introduced.

| Section | Gallery ID | Provenance |
| --- | --- | --- |
| Get Noticed | `presentation` | Official YSV presentation photograph in `verified-assets.json` |
| Get Funded | `window-conversation` | Official YSV matchmaking photograph in `verified-assets.json` |
| Grow Faster | `panel-discussion` | Official YSV overview-video still in `conference-gallery-additions.json` |

These are general YSV event scenes. They do not claim to depict a specific edition or year.

## Integration Checks

Parent integration should verify responsive spacing, red-word alignment while scrolling in both directions, static reduced-motion behavior, and the three CTA destinations. This change does not build, export or publish the site.
