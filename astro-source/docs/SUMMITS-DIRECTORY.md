# Unified summit directory

Updated 2026-12-10.

## Structure and design

`/summits/` now contains the upcoming summit, the complete past-event grid and the existing update form. Its upcoming section uses a white background; the archive uses the homepage charcoal, white typography and Get Tickets red for interactions.

The previous-edition grid follows the original [YSV summit directory](https://youngstartup.com/summits): portrait city photographs with city and date text at the bottom. It uses five columns from 1200 px, three below 1200 px, two below 801 px, and one below 521 px. The latest cleanup places the cards directly after the heading, with no filters, count, reset control or secondary navigation. City names use the standard 28px card-title step on every screen; dates use the shared 18px control token. Long labels wrap naturally without truncation.

## Content provenance

- `src/data/summit-archive.json` preserves all 70 official past cards, spanning 2006–2026, in their published order. Each record stores the exact observed destination, source image URL and original published date label.
- Dates are displayed with consistent punctuation. West 2017 is February 28–March 1, as verified on [the official event page](https://www.youngstartup.com/events/west2017/); the original incomplete archive label remains in its source record.
- Seven recent dates previously absent from `organisation-history.ts` were verified from the official directory and filled in.
- NYVS26 retains its existing local event route. The other 69 cards link to their observed official legacy destinations. No older venue or event title was inferred from an event ID.
- New York, Boston and Silicon Valley reuse their verified homepage regional photos. Miami, Philadelphia, Newark and the seven online editions use ten original image files downloaded through the visible public archive. `summit-archive-images.json` records their sources, dimensions, byte counts and SHA-256 hashes.
- VSW27 moves into the archive after its final Pacific calendar day; it is not listed as a past summit prematurely.

## Routing

The separate past page is removed from content routes, breadcrumbs and sitemap. The old `/summits/past/` URL returns a permanent redirect to `/summits/`. The redirect deliberately has no fragment, allowing browsers to retain an incoming `#summit-ID` bookmark. Fragmentless old links land on the unified directory. Menu and footer expose only All Venture Summits; the homepage links to View all summits at `/summits/`. Separate Past summits links/buttons and that wording in authored interface copy have been removed. The archive heading is Past Events. Edition links continue to use `/summits/#summit-ID`.

The older `#past-summits`, `#past` and `#earlier-editions` anchors remain available on the unified page for existing bookmarks. Every edition is always present and visible, so no filtering script is necessary.

The subsequent wording refinement uses the exact headings **Find Your Next Venture Summit**, **Upcoming Summits** and **Past Events**. Other page-local headings and discovery actions use title case, without trailing periods. Body paragraphs retain sentence case.

## Verification

`tests/summit-archive.test.ts` verifies inventory completeness/order, unique IDs, correct local versus official destinations, image-file presence, the corrected West 2017 date, expiry behavior and sitemap removal. The existing preview validation also checks the old archive URL's 301 redirect. Integrated build and browser layout/filter checks are performed by the main task.

Browser review after the cleanup confirmed five 232px-wide portrait cards per row at the 1348px content viewport, all 70 records, and no horizontal document overflow at desktop, 768px, 390px or 320px wrappers. City names compute to 28px and dates to 18px at every checked width; no card heading or date overflows. The filter controls and archive heading link are absent, and the desktop dropdown exposes only All Venture Summits in its footer.
