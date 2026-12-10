# Startup Page: Top Innovators and Founder Testimonials

Implemented 10 December 2026 at `/startups/`.

## Content and Layout

- A new `StartupInnovators.astro` component replaces the generic page hero. It presents Call for Top Innovators with real summit photography, the established red and charcoal palette, shared typography, application and attendance actions, and current-event details.
- The current Venture Summit West call seeks more than 100 Top Innovators. This is a selection target, not a confirmed roster. The number and sector list are displayed only for the verified VSW27 edition.
- Featured Sectors uses broad native disclosure panels, with seven industry categories and a contrasting Seed Stage panel. All 54 industry specialisms and eight Seed Stage examples are preserved from `vsw27-published-sectors.json`. Seed Stage remains a programme focus with non-exhaustive examples.
- Disclosure panels work with pointer and keyboard input without JavaScript. The section follows the site's white/blue gradient, with readable text and the same red as Get Tickets. No 2026 badge was reused for the 2027 call.
- The existing startup participation guidance, event journey, fit information, FAQs and working routes remain available below.

## Founder Testimonials

The existing static testimonial placement is replaced with one curated slider directly after Featured Sectors. It reuses `Testimonials.astro` without changing the approved card design or shared dataset.

| Record | Person | Company as Published |
| --- | --- | --- |
| `ysv-t-cora-leibig-01` | Cora Leibig | Chromatic 3D Materials |
| `ysv-t-samantha-scott-01` | Samantha Scott | Junebrain |
| `ysv-t-mo-hamzian-01` | Mo Hamzian | VEL |
| `ysv-t-scott-larson-01` | Scott Larson | Helios Wire Group |

These are selected by explicit record IDs because the feed's `startups` placement indicates audience relevance, not the speaker's professional role. Investor and student records are not included in this founders-only selection. Quotes, portraits, company attribution and shared priorities are unchanged; the feed's publication collection does not become an attendance-date claim.

## Verification Sources

- Official call and complete taxonomy: https://www.youngstartup.com/events/vsw27/
- Published testimonial collection: https://www.youngstartup.com/events/nyvs25/testimonials
- Cora Leibig founder identity: https://c3dmaterials.com/company
- Samantha Scott founder identity: https://www.sec.gov/Archives/edgar/data/1911149/000174481823000003/jbrain.pdf
- Mo Hamzian co-founder identity: https://www.haworth.com/na/en/about/about-haworth/media-room/vel-and-haworth-partner-on-work-cafes
- Scott Larson historical co-founder identity, company-issued release: https://www.prnewswire.com/news-releases/helios-wire-raises-us4-million-in-financing-to-continue-building-its-satellite-enabled-iot-service-300506847.html

The page does not add founder/CEO titles to individual cards or describe historical affiliations as current employment.

## Browser Verification

- Reviewed the desktop hero, real summit photograph, sector panels and founder cards in the managed preview.
- Checked 320, 390, 768, 1024 and 1920px layouts: no horizontal page overflow, clipped quotations or overflowing sector headings. Body copy uses 18px on phones and 20px on larger screens.
- Confirmed all eight panels and 62 list entries are present. Pointer and Enter-key disclosure controls work; a script-disabled mobile frame also opens the complete Hardware & Deep Tech list.
- All four founder portraits loaded. Cards retain a consistent 600px minimum height and 400px desktop width, adapting to the available mobile width.
- Observed the testimonial rail advance automatically, then remain at the same scroll position while hovered. The four text-only cards are non-clickable.
