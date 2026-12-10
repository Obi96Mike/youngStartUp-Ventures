# Unified summit directory

Updated 2026-12-10.

## Structure and design

`/summits/` now contains the upcoming summit, the complete past-event grid and the existing update form. Its upcoming section uses a white background; the archive uses the homepage charcoal, white typography and Get Tickets red for interactions.

The past grid follows the original [YSV summit directory](https://youngstartup.com/summits): portrait city photographs with compact city and date text at the bottom. It uses five columns from 1200 px, three below 1200 px, two below 801 px, and one below 521 px. Year/location filters leave every edition present in the document and progressively enhance without hiding content when JavaScript is unavailable.

## Content provenance

- `src/data/summit-archive.json` preserves all 70 official past cards, spanning 2006–2026, in their published order. Each record stores the exact observed destination, source image URL and original published date label.
- Dates are displayed with consistent punctuation. West 2017 is February 28–March 1, as verified on [the official event page](https://www.youngstartup.com/events/west2017/); the original incomplete archive label remains in its source record.
- Seven recent dates previously absent from `organisation-history.ts` were verified from the official directory and filled in.
- NYVS26 retains its existing local event route. The other 69 cards link to their observed official legacy destinations. No older venue or event title was inferred from an event ID.
- New York, Boston and Silicon Valley reuse their verified homepage regional photos. Miami, Philadelphia, Newark and the seven online editions use ten original image files downloaded through the visible public archive. `summit-archive-images.json` records their sources, dimensions, byte counts and SHA-256 hashes.
- VSW27 moves into the archive after its final Pacific calendar day; it is not listed as a past summit prematurely.

## Routing

The separate past page is removed from content routes, breadcrumbs and sitemap. The old `/summits/past/` URL returns a permanent redirect to `/summits/`. The redirect deliberately has no fragment, allowing browsers to retain an incoming `#summit-ID` bookmark. Fragmentless old links land on the unified directory. New menu, footer and discovery links use `/summits/#past-summits`, while edition links use `/summits/#summit-ID`.

The older `#past` and `#earlier-editions` anchors remain available on the unified page. Filters automatically clear when a fragment targets an edition hidden by the current filter.

## Verification

`tests/summit-archive.test.ts` verifies inventory completeness/order, unique IDs, correct local versus official destinations, image-file presence, the corrected West 2017 date, expiry behavior and sitemap removal. The existing preview validation also checks the old archive URL's 301 redirect. Integrated build and browser layout/filter checks are performed by the main task.

Browser review confirmed five 232px-wide portrait cards per row at the 1348px content viewport, all 70 records, and no horizontal document overflow at desktop, 768px, 390px or 320px wrappers. Selecting 2025 + Boston produces one card; 2006 produces three; 2006 + Miami shows the empty state; Clear filters restores all 70. At narrow phone widths, the filter selects stack and the reset/result count share a row.
