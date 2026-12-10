# Resources Hub

The resources index uses the Venture Atlanta resource hub's hierarchy as a visual reference: a concise page introduction, a large image-led featured article, then browsing controls and editorial cards. It preserves YSV's Inter type tokens, white and subtle blue surfaces, charcoal sections, and ticket red (`#D70026`). The reference site's copy, imagery, exact CSS and proprietary artwork are not reused.

## Featured Article

- Title: **200+ Startups Presented: Meet The 21 Top-Rated Innovators From The New York Venture Summit 2026**
- Publisher: youngStartup Ventures
- Original article: https://www.linkedin.com/pulse/200-startups-presented-meet-21-top-rated-innovators-ujutf/
- Public corroboration: the organisation's indexed LinkedIn post confirms over 200 presenting startups, 21 top-rated innovators and seven presentation tracks. Reviewed December 10, 2026.
- The descriptive sentence is an original paraphrase of that post, not an extract from an assumed article body.
- The direct LinkedIn article body, exact publication date, reading time and original cover image could not be verified. They are not invented or displayed.
- The feature uses `nyvs26-0555` from the user's supplied NYVS26 Drive photo collection. It is a summit recognition scene, not presented as the original article cover. The image, headline and action share one accessible link to the original article in a new tab. The tracking query is omitted.

## Existing Guides

The existing three full guides and their URLs are unchanged. Each now has a distinct real summit photo, a topic label, calculated reading time, full title and description. The guide library supports topic filters and text search, with a clear/reset state, visible result count and accessible empty state. Controls are progressive enhancements: without JavaScript, every guide remains visible and usable.

Only topics with available content are shown. There are no empty content-type tabs, fake pagination or fabricated additional articles. Filtering applies to the guide library; the featured article remains at the top. The shared newsletter design appears before the footer and retains the existing design-only form behavior.

## Implementation

- `src/data/resource-hub.ts`: featured metadata and presentation mappings for existing guides.
- `src/components/ResourceHub.astro`: responsive featured story and guide cards.
- `src/scripts/resource-hub.ts`: combined search/topic filtering with Astro lifecycle cleanup.
- `src/pages/resources/index.astro`: integrates the hub and existing newsletter.

## Sources

- Design reference: https://www.ventureatlanta.org/resource-hub/
- Official publisher post index: https://bo.linkedin.com/company/youngstartup-ventures
- User-provided article: https://www.linkedin.com/pulse/200-startups-presented-meet-21-top-rated-innovators-ujutf/
- Image provenance: `src/data/conference-gallery-additions.json` and `docs/ABOUT-GALLERY.md`.


## Verification — December 10, 2026

- Astro checked 150 files with zero errors, warnings or hints; production build and static export passed.
- Browser reviewed the Resources layout at 320, 390, 768, 1024, 1440 and 1920px. No document horizontal overflow. Feature image and full headline stack on mobile; the guide grid changes from one to two to three columns.
- Topic filtering reduced the library to the Networking guide. An unmatched query displayed zero results and the reset action; reset restored all guides. A positive content search for “Familiar Language” returned the company-introduction guide.
- Feature link points to the supplied article without its tracking query and uses a new tab. The feature and guide headings remain discoverable by their accessible heading roles.
- Images are responsive, local and lazy-loaded below the feature. Guide pages and content are retained at their existing routes.

The same release updates the startup “What You Get From a Venture Summit” benefits into four native collapsed disclosures. Each heading has a red stroke icon before its text and a trailing plus/minus marker. Desktop click and keyboard Enter toggling passed; 320px and 390px expanded layouts showed complete copy with no horizontal overflow. Matchmaking ticket inclusions and availability wording are unchanged.
