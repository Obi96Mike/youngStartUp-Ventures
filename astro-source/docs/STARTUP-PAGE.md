# Startup Page: Top Innovators and Testimonials

Implemented 10 December 2026 at `/startups/`.

## Content and Layout

- A new `StartupInnovators.astro` component replaces the generic page hero. It presents Call for Top Innovators with real summit photography, the established red and charcoal palette, shared typography, application and attendance actions, and current-event details.
- The event-details group uses the same official Venture Summit West logo as the homepage, supplied through `event.heroLogo`. Its original colours and intrinsic aspect ratio are preserved. It sits beside the event details where space allows and stacks above them on phones.
- The current Venture Summit West call seeks more than 100 Top Innovators. This is a selection target, not a confirmed roster. The number and sector list are displayed only for the verified VSW27 edition.
- Featured Sectors uses broad native disclosure panels, with seven industry categories and a contrasting Seed Stage panel. All 54 industry specialisms and eight Seed Stage examples are preserved from `vsw27-published-sectors.json`. Seed Stage remains a programme focus with non-exhaustive examples.
- Disclosure panels work with pointer and keyboard input without JavaScript. The section follows the site's white/blue gradient, with readable text and the same red as Get Tickets. No 2026 badge was reused for the 2027 call.
- The existing startup participation guidance, event journey, fit information, FAQs and working routes remain available below.

## Founder and Investor Testimonials

The existing static testimonial placement is replaced with one curated slider directly after Featured Sectors. It reuses `Testimonials.astro` without changing the approved card design. The organiser's seven screenshot testimonials appear first, in the requested order, followed by Scott Larson's existing card.

| Record | Person | Company as Published |
| --- | --- | --- |
| `ysv-t-dave-gwozdz-01` | Dave Gwozdz | Mojiva |
| `ysv-t-cora-leibig-01` | Cora Leibig | Chromatic 3D Materials |
| `ysv-t-daniel-ellis-01` | Daniel Ellis | InRoad Ventures |
| `ysv-t-samantha-scott-01` | Samantha Scott | Junebrain |
| `ysv-t-igal-ladabaum-01` | Igal Ladabaum | Hospi |
| `ysv-t-daniel-j-schultz-01` | Daniel J. Schultz | DFJ Gotham Ventures |
| `ysv-t-mo-hamzian-01` | Mo Hamzian | VEL |
| `ysv-t-scott-larson-01` | Scott Larson | Helios Wire Group |

These are selected by explicit record IDs because the feed's `startups` placement indicates audience relevance, not the speaker's professional role. The organiser requested the heading “Founders. In Their Own Words.” for this Startups-page testimonial section. The requested eight-card selection remains intact; Daniel Ellis and Daniel J. Schultz retain investor audience classifications in the source data. Local priority overrides preserve other placements' order.

Dave Gwozdz, Igal Ladabaum and Daniel J. Schultz were added to the shared feed with Startups placement and official YSV portraits. Mo Hamzian's complete published quote is restored verbatim, including the first sentence shown in the screenshot. No publication collection is interpreted as an attendance-date claim.

## Verification Sources

- Official call and complete taxonomy: https://www.youngstartup.com/events/vsw27/
- Published testimonial collection: https://www.youngstartup.com/events/nyvs25/testimonials
- Screenshot quote corroboration: https://www.youngstartup.com/events/nyvs25/startups
- Official portrait associations: https://www.youngstartup.com/events/etvs23/ and https://youngstartup.com/events/vsw24/startups
- Cora Leibig founder identity: https://c3dmaterials.com/company
- Samantha Scott founder identity: https://www.sec.gov/Archives/edgar/data/1911149/000174481823000003/jbrain.pdf
- Mo Hamzian co-founder identity: https://www.haworth.com/na/en/about/about-haworth/media-room/vel-and-haworth-partner-on-work-cafes
- Scott Larson historical co-founder identity, company-issued release: https://www.prnewswire.com/news-releases/helios-wire-raises-us4-million-in-financing-to-continue-building-its-satellite-enabled-iot-service-300506847.html

The page does not add founder/CEO titles to individual cards or describe historical affiliations as current employment.

New portrait assets, downloaded from the exact image paths associated with the named speakers in YSV's official sources:

- Dave Gwozdz: `https://youngstartup.com/assets/media/testimonials/Dave%20Gwozdz_headshot.png` (116 × 116px).
- Igal Ladabaum: `https://youngstartup.com/assets/media/testimonials/Igal%20Ladabaum_headshot.png` (116 × 116px).
- Daniel J. Schultz: `https://youngstartup.com/assets/media/testimonials/daniel_schultz.png` (199 × 199px).

## Initial Browser Verification

- Reviewed the desktop hero, real summit photograph, sector panels and founder cards in the managed preview.
- Checked 320, 390, 768, 1024 and 1920px layouts: no horizontal page overflow, clipped quotations or overflowing sector headings. Body copy uses 18px on phones and 20px on larger screens.
- Confirmed all eight panels and 62 list entries are present. Pointer and Enter-key disclosure controls work; a script-disabled mobile frame also opens the complete Hardware & Deep Tech list.
- All four founder portraits loaded. Cards retain a consistent 600px minimum height and 400px desktop width, adapting to the available mobile width.
- Observed the testimonial rail advance automatically, then remain at the same scroll position while hovered. The four text-only cards are non-clickable.

## Logo and Screenshot Testimonial Follow-up

- Rechecked 320, 390, 768, 1024 and 1920px frames after the additions: the official summit logo loads at its natural aspect ratio, all eight cards render, no quote text is clipped, and the page has no horizontal overflow.
- Verified the seven screenshot accounts render in the supplied order, followed by Scott Larson. Every card remains text-only and non-clickable.
- Visually checked the new three portraits against the supplied screenshots and verified all eight portraits load as their cards come into view. Keyboard navigation reaches the end of the expanded rail.
- Desktop uses a logo alongside the event details; phones stack the logo and details. The original logo colours are unchanged.
- Astro checks completed with zero errors, warnings or hints, and the export includes all three new portrait files.

## Full-Width Hero Follow-up — December 10, 2026

The user subsequently requested the homepage's overlaid image treatment. The hero now uses the existing summit photograph as a full-inset decorative background, with normal-flow text, the two actions and Venture Summit West details over it. A stronger left shade protects the red heading and white body copy while the right side shows the event photograph. The secondary action has a translucent dark background and light border.

The desktop composition sits toward the lower left and uses a responsive minimum height bounded between 620px and 760px. It has no fixed maximum content height. On smaller screens the image remains behind the entire hero, with a vertical shade, stacked actions, and a compact logo/detail row on phones. Standard page, body and control type tokens remain unchanged. Decorative media is hidden in forced-colors and print modes.

Browser checks at 320, 390, 768, 1024, 1440 and 1920px confirmed that the image fills both dimensions of the hero, the full copy fits inside it, and the page and heading do not overflow horizontally. Application and attendance links retain their destinations. Visual evidence is saved in `docs/screenshots/startup-fullwidth-hero-v95.jpg`.
