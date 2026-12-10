# Resources Hub

The Resources index uses a concise page introduction and one large image-led featured article. It preserves YSV's Inter type tokens, white and subtle blue surfaces, charcoal sections, and ticket red (`#D70026`). The earlier three guide cards, guide heading, search and topic filters were removed at the user's request. The newsletter remains before the footer.

## Featured Article

- Title: **200+ Startups Presented: Meet The 21 Top-Rated Innovators From The New York Venture Summit 2026**
- Publisher: youngStartup Ventures
- Original article: https://www.linkedin.com/pulse/200-startups-presented-meet-21-top-rated-innovators-ujutf/
- Native article route: `/resources/nyvs26-top-rated-innovators/`. The featured image, headline and Read Article action share one accessible internal link in the same tab.
- Publication date: November 30, 2026, verified in the original article's structured metadata. Reading time is calculated from its approximately 2,927 words, including captions.
- The complete original article was retrieved from its public HTML. Its 150 text blocks, all seven tracks and all 21 company profiles are retained. Company-reported results, preclinical status and other qualifications remain intact.
- One source typo was corrected: the Foli Bio byline ended in “CEO & CTO of s.” The company name was restored to Foli Bio using that same article's heading, caption, link and surrounding body text. Track headings follow the site's title casing.
- Tracking parameters are removed from company/profile links. External reference links open separately with `noopener noreferrer`; the closing youngStartup summit link stays within the site.
- The original cover and 21 inline images are served locally, with their original image bytes, dimensions and captions. A December 10 visual audit corrected the initial import: three unrelated LinkedIn recommendation graphics had displaced the last ten company images. The seven shifted photos are now assigned to their correct companies, and the missing Theragraph, ACTA and Xela images were recovered from their exact source figures. The article has no iframe or dependency on LinkedIn to render its content.
- The cover is displayed in full, without cropping. Below-the-fold company images are lazy-loaded with explicit intrinsic dimensions. The prior generic event photograph is no longer the featured article cover.

## Article Design

The article has a light blue/white introduction, original cover, publisher, date and reading time. Its white reading area uses the shared 20px desktop and 18px phone body type. Red rules separate the seven presentation tracks; each company has a heading, byline, image, caption and full description.

A compact contents list stays beside the article on desktop and wraps above the body on smaller screens. Native anchor links work without JavaScript. H1, H2 and H3 distinguish the article, tracks and companies. Article structured data and a direct canonical route are included. Existing standalone guide URLs remain available for existing links, but their cards and browsing controls are absent from the Resources index.

## Implementation

- `src/data/resource-hub.ts`: featured metadata and native destination.
- `src/components/ResourceHub.astro`: responsive featured story.
- `src/pages/resources/index.astro`: integrates the hub and existing newsletter.
- `src/pages/resources/nyvs26-top-rated-innovators.astro`: full native article.
- `src/data/nyvs26-innovators.json`: sanitized article copy and local image references.
- `src/data/nyvs26-innovator-assets.json`: original image URLs, dimensions, byte counts and SHA-256 provenance.
- `public/images/resources/nyvs26-innovators/`: original cover and 21 company images.

## Sources

- Design reference: https://www.ventureatlanta.org/resource-hub/
- Official publisher post index: https://bo.linkedin.com/company/youngstartup-ventures
- User-provided article: https://www.linkedin.com/pulse/200-startups-presented-meet-21-top-rated-innovators-ujutf/
- Current article image provenance: `src/data/nyvs26-innovator-assets.json`.


## Native Article Content Verification — December 10, 2026

- All 150 article text blocks match the source, allowing only heading casing and the documented Foli Bio typo correction. No company profile or descriptive paragraph is truncated.
- The initial 22 downloaded files decoded successfully, but that byte-level check did not establish that each file depicted the named company. The subsequent complete visual audit found three unrelated graphics, seven shifted photos and three absent original photos. The corrected asset manifest records each source figure and its verified local image; all 22 editorial images now match the original article.
- The article route is included in the public route manifest and sitemap. The existing preview route-count gate now expects 42 pages.

## Version 94 Browser And Build Verification

The image-count and loading checks below were insufficient to detect the initial import mismatch. The complete visual audit and correction described above supersede that release's image-content verification.

- The featured Resources story opens the native article in the same tab. The three lower guide cards, their heading and browsing controls are absent.
- The article renders all seven tracks, 21 company profiles and 22 local images. Its cover and first company image were visually reviewed, and the contents navigation was exercised.
- At 320, 390, 768, 1024, 1440 and 1920px, the article has no horizontal or heading overflow. Phone body type is 18px; larger layouts retain 20px.
- Astro validation passed with zero errors, warnings or hints. Production build, static export and the Worker integration gate passed for 42 public routes and 274 assets. The integration gate made 349 local requests with no network requests or persistent test records.
- The same release reduces the Startups hero's vertical padding and gives the photograph a landscape aspect ratio with a 480px desktop height cap. Copy, standard font sizes, application and attendance actions, and the Venture Summit West logo are retained.
- Startups responsive checks passed without horizontal overflow at the same six widths. At 1440px and 1920px the hero is approximately 602px high; its photo is 392px and 480px high respectively. On phones the image stacks beneath the content at 16:9.
- Visual evidence: `docs/screenshots/article-native-v94.jpg` and `docs/screenshots/startup-hero-v94.jpg`.

## Earlier Hub Verification — December 10, 2026

- Astro checked 150 files with zero errors, warnings or hints; production build and static export passed.
- Browser reviewed the Resources layout at 320, 390, 768, 1024, 1440 and 1920px. No document horizontal overflow. Feature image and full headline stack on mobile; the guide grid changes from one to two to three columns.
- Topic filtering reduced the library to the Networking guide. An unmatched query displayed zero results and the reset action; reset restored all guides. A positive content search for “Familiar Language” returned the company-introduction guide.
- Feature link points to the supplied article without its tracking query and uses a new tab. The feature and guide headings remain discoverable by their accessible heading roles.
- Images are responsive, local and lazy-loaded below the feature. Guide pages and content are retained at their existing routes.

The same release updates the startup “What You Get From a Venture Summit” benefits into four native collapsed disclosures. Each heading has a red stroke icon before its text and a trailing plus/minus marker. Desktop click and keyboard Enter toggling passed; 320px and 390px expanded layouts showed complete copy with no horizontal overflow. Matchmaking ticket inclusions and availability wording are unchanged.
