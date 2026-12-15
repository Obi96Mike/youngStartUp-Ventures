# Search and answer engine review

## Public site findings on December 15, 2026

The live domain and the Astro rebuild are separate deployments. Both public robots files at youngstartup.com and www.youngstartup.com disallowed bingbot. The public /sitemap.xml returned HTTP 200 and the same text/html body as the homepage. The initial homepage HTML contained a title and description but no canonical link, H1 or JSON-LD. This check examined HTTP responses before JavaScript execution. It did not measure rankings, search referrals or AI citations.

## Editing the Astro rebuild

- Edit page titles and descriptions in the relevant page or component. The shared layout emits canonical links, social cards and structured data. Organization and website identities live in src/lib/search.ts and use the profiles from src/data/social.ts.
- Keep dates, venue and postal details together in src/data/site.ts. The event page uses the published dates and omits the estimated countdown time. Check the visible address against the structured address when changing a venue.
- Maintain the general FAQ in src/data/audience-faqs.ts, the West directory in src/components/WestFaq.astro and archived answers in src/pages/events/[event]/[section].astro. The HTML itself marks up each question and answer, including expandable content.
- Register new pages in src/data/routes.ts. The sitemap has 41 canonical URLs across 46 routes. Two design previews, one application redirect and two alternative layouts are excluded. Keep existing links to alternate layouts functional.
- Edit the source first. Refresh the generated review snapshot from the repository root with npm run refresh and verify it with npm run check.

## Reproducing the checks

Use Node 24 or later from astro-source. The following commands exercise a local build only. The final build restores preview defaults.

```sh
npm run check
PUBLIC_SITE_LIVE=true npm run build
npm run audit:routes -- --live
VERCEL_ENV=preview npm run audit:routes
PUBLIC_SITE_LIVE=false npm run build
npm run audit:routes
```

## Release checks

Keep previews excluded from indexing. Only enable PUBLIC_SITE_LIVE=true for an approved production release on the intended canonical host after the checks in LAUNCH.md. Verify that the host serves the XML sitemap, allows public crawlers, and returns indexable HTML without an X-Robots-Tag block. Check the homepage, a summit, a guide and each FAQ directory. Submit the sitemap through Google Search Console and Bing Webmaster Tools after cutover. Track indexed pages, organic and AI referrals, and exact citations for representative founder and investor questions over time.
