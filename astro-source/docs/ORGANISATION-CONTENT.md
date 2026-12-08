# Organisation content and historical archive

> **8 December 2026 UI correction:** Event information, programme exploration, pass selection and account setup now remain within the rebuilt website. Older references below to old-site handoffs describe the earlier implementation and are superseded by [UI-NAVIGATION.md](UI-NAVIGATION.md). Published source URLs are retained as editorial evidence.

Content review date: **7 December 2026**. This note covers the organisation-level changes made for the rebuild. It supplements the main rebuild specification, the existing content-source register and the testimonial documentation.

## 1. The content decision

The site leads with startup participation. A founder should understand the summit’s purpose, identify a relevant edition, and choose between attending and applying to present. Investor profiles provide event-specific context; sponsorship introduces a separate opportunity for organisations that want to reach startups and investors.

The rebuild preserves these YSV content themes from the original organisation and event websites:

- Venture Summits connecting emerging companies with the investment community.
- Top Innovator presentations and the application route.
- Matchmaking and one-to-one meetings, networking and investor perspectives.
- The existing benefit names Brand Exposure, Immersive Learning, Smart Money and Exclusive Networking.
- Past keynote speakers and selected earlier summit editions.
- Attributed experiences from the organisation’s published testimonial collections.

The three supplied taglines remain the approved campaign language:

1. **Accelerate Your Capital Raise.** — primary founder proposition.
2. **Get Noticed | Get Funded | Grow Faster.** — startup benefits and campaign use.
3. **Where Innovation Meets Capital** — organisation and summit identity.

These are promotional taglines. Participation copy and FAQs describe selection, ticket access and meetings accurately without turning a tagline into a guaranteed funding outcome. Page sections begin with meaningful headings rather than decorative eyebrows. The existing dark theme and authentic images remain intact.

## 2. Page-by-page implementation

| Route | Content and action |
| --- | --- |
| `/` | Startup proposition; featured summit; historically labelled New York 2026 investor profiles; separate attend/present options; testimonials beside that decision; meetings/networking/content; featured event; historical keynotes; preparation resources; organisation introduction and secondary investor/partner routes. |
| `/about-us/` | YSV’s purpose, programme structure, startup/investor/partner roles, published organisation impact, historical keynote module and links to testimonials, company experiences and past editions. |
| `/startups/` | Top Innovator proposition, separate presentation and attendance paths, company experiences, the approved benefits and tagline, suitability questions, preparation and FAQs. |
| `/investors/` | Founder presentations, programme relevance, investment focus and participation enquiry. Venture capital, corporate venture, angels, family offices and private equity are audience categories; this text does not assign them to an event roster. Investor perspectives from historical testimonials precede the enquiry. |
| `/partners/` | Business-development purpose: introduce products, services and expertise to startups and investors. Explain the audience, available formats and proposal conversation. No founder quote is relabelled as sponsor evidence. |
| `/alumni/` | Shared, attributed company experiences replace the previous standalone summaries. Links to the full testimonial directory and past editions support discovery. A participant recommendation is not presented as an independently verified fundraising case study. |
| `/summits/` | Existing upcoming and past local editions retain their lifecycle behavior. A selected legacy archive adds nine verified earlier editions with year and summit-series filters. |

Homepage, startup and investor event links now derive from `getFeaturedSummit()` and `getTicketAction()`. Investor and partner form defaults use the same featured event, falling back to the general enquiry option. A future event change should not leave organisation pages pointing to VSW27 as the next summit after that edition has ended.

## 3. Historical keynotes

**Data:** `src/data/organisation-history.ts` → `historicalKeynotes`.

**Component:** `src/components/HistoricalKeynotes.astro`, used on Home and About. Optional prop: `id` (default `past-keynotes`). It is a static semantic list and needs no browser script. It displays no new portraits or company logos.

| Displayed name | Historical association published by YSV | Treatment |
| --- | --- | --- |
| Peter Thiel | PayPal | Name and company only. |
| Uri Levine | Waze | Name and company only. |
| Bob Metcalfe | 3Com | Normalised company capitalisation from the source’s “3com”. |
| Jeff Hoffman | Priceline | Name and company only. |
| Ram Shriram | Google | YSV source spells the name “Ram Shiram”. Corrected spelling is verified against Alphabet’s own board listing of K. Ram Shriram. The raw source spelling and verification URL are retained. |
| Eric Ly | LinkedIn | Omit the source’s flattened role text, which could wrongly suggest a current CEO role. |
| Nick Sears | Android | Name and company only. |

YSV’s homepage is the evidence that these individuals appear in its past-keynote history. Alphabet’s page is used only to verify the spelling of Ram Shriram’s name. No keynote date, current employment, endorsement, confirmed future attendance or quantified outcome is inferred.

Sources:

- [YSV organisation homepage](https://youngstartup.com/)
- [Alphabet board and governance](https://abc.xyz/investor/board-and-governance/default.aspx)

The publicly indexed official homepage provides the substantive text; a direct page retrieval can return a JavaScript shell. This is a content-source review, not a claim that every historical page or asset was successfully crawled.

## 4. Selected legacy archive

**Data:** `src/data/organisation-history.ts` → `legacySummits`.

**Component:** `src/components/LegacyArchive.astro`, included on `/summits/` after the locally rebuilt past-event cards. It does not create additional local detail routes.

Each record stores `id`, `name`, `year`, `series`, `region`, `originalUrl`, `evidenceUrl` and `status: 'past'`. The collection has nine records. The original event-page URL and the page used as evidence may differ, as with New York 2023’s volunteer page.

| Edition | Region retained from the official page | Original page / evidence |
| --- | --- | --- |
| Venture Summit West 2026 | Silicon Valley, CA | [Original page](https://www.youngstartup.com/events/vsw26/) |
| New England Venture Summit 2025 | Boston / Dedham, MA | [Original page](https://youngstartup.com/events/nevs25/) |
| New York Venture Summit 2025 | New York City | [Original page](https://youngstartup.com/events/nyvs25/) |
| Venture Summit West 2025 | Silicon Valley, CA | [Original page](https://youngstartup.com/events/vsw25/) |
| New England Venture Summit 2024 | Boston / Dedham, MA | [Original page](https://www.youngstartup.com/events/nevs24/) |
| New York Venture Summit 2024 | New York City | [Original page](https://youngstartup.com/events/nyvs24/) |
| Venture Summit West 2024 | Silicon Valley, CA | [Original page](https://www.youngstartup.com/events/vsw24/) |
| New England Venture Summit 2023 | Boston / Dedham, MA | [Original page](https://youngstartup.com/events/nevs23/) |
| New York Venture Summit 2023 | New York City | [Original page](https://www.youngstartup.com/events/nyvs23/) · [Dated official volunteer evidence](https://www.youngstartup.com/events/nyvs23/volunteer) |

The [official directory listing](https://www.youngstartup.com/events/?ysveid=74) helped identify editions for review. It includes resource folders as well as event directories; it is not treated as a definitive event count or complete sitemap. The archive is deliberately labelled **Earlier editions**, with introductory copy describing a selection. Exact historical dates, ticket offers and venue details are not copied into the new archive rows.

### Filter behavior and accessibility

- All nine event links are present in server-rendered HTML.
- The filters are hidden until their small enhancement script is ready; without JavaScript, every entry remains available.
- Native, visibly labelled selects filter by year and summit series together.
- A Clear filters button restores the full list.
- A polite, atomic status region announces the result count.
- An explicit empty state explains how to recover from a combination without matches.
- Links have unique accessible names identifying their edition and remain in the same browser tab.
- The archive uses its own data attributes; it does not change the shared directory script or global styles.

### Domain cutover requirement

The original archive URLs currently use `youngstartup.com`. They work as links to the old event websites while reviewing the rebuild on a different host. **Before replacing that domain, preserve the listed legacy paths at the origin or change `originalUrl` to an approved, working archive host.** Otherwise these links could lead back to missing paths on the new site. This implementation does not proxy legacy pages, migrate their full content, invent redirect destinations or establish a new archive host.

The domain/redirect owner must also inventory other historical URLs beyond this selected collection. Nine archive links are not a full migration plan for every old event. Keep successful legacy content reachable and use specific redirects only when there is a corresponding destination.

## 5. Testimonial integration

Organisation pages import the shared component, so the same source record and permission rules apply wherever a testimonial appears:

```astro
<Testimonials placement="home" limit={3} />
<Testimonials placement="startups" limit={3} />
<Testimonials placement="investors" limit={3} />
<Testimonials placement="alumni" limit={3} title="Company voices from past summits" />
```

The testimonial data and source policy are owned by the shared testimonial module, not these page templates. Update a record there instead of pasting another quote into a page. Excerpts and summaries must keep their labels, speaker/company attribution, historical context and publication-source link. No qualifying partner testimonial has been established for this update, so `/partners/` has no forced testimonial section.

## 6. Internal claims requiring evidence

On 8 December, Steve requested the published About-page impact figures in a visual homepage section linking to About us. The four exact source labels and values now appear in both locations, recorded as published organisation claims in `src/data/organisation-impact.ts`. The official company profile independently supports “25+ years” and the 1999 founding year. This reuse does not establish a reporting period, unique-person count or funding outcome; those fields remain unknown. The 300K signup claim remains unused.

| Source claim | Definition still requiring confirmation | Responsible team |
| --- | --- | --- |
| 9,000+ meetings | Period, included meeting types, whether requested or completed, deduplication and underlying record. | Event operations |
| 60,000+ attendees | Period, registrations versus attendance, repeat attendance treatment and source report. | Event operations |
| 2,300+ investors | Unique people/firms versus registrations, definition and reporting period. | Investor relations |
| 5,000+ startups | Unique companies versus presentations/attendance, period and supporting report. | Startup programme |
| Over 300K investors and innovators | Current audience definition, subscribed/deliverable audience, overlap across lists and measurement date. | Marketing operations |

The shared data records source URLs and review date. The About page identifies the figures as youngStartup's published organisation impact rather than a single event's attendance. Record the measurement definitions and periods when supplied; do not infer investment raised, a success rate or conversion lift from these counts.

## 7. Media and handoff

No image, video, portrait, logo or stock asset is added or replaced by this implementation. Existing images remain where used. The new historical modules are complete as text, so they have no broken image placeholders. Steve can add approved local assets later with suitable alternative text, dimensions and rights documentation.

The changes are content and component work, not a WCAG conformance certification. The release review should include keyboard navigation, readable focus, zoom/reflow, assistive-technology output of the filters and testimonial reading order, plus the wider build’s accessibility checks.

The parent release workflow performs the integrated Astro build, route/link inspection and preview export after parallel edits finish. It should verify that the locally rebuilt edition count and route count remain unchanged by these organisation modules, that all nine original archive links remain correctly labelled, and that no historical record is promoted to a confirmed future lineup.

### Checks completed for this module

- All seven edited Astro pages and both new Astro components parsed successfully with the installed Astro compiler.
- The data check confirmed seven keynote records and nine unique, past-edition archive records with the expected official event URL paths.
- The archive’s enhancement script passed isolated checks for the initial list, a year filter, combined year/series filtering, no-match feedback and Clear filters recovery. The script was exercised without a browser or network request.
- Source review confirmed the filter controls begin hidden while every event row is server-rendered, and the result count has a polite atomic status region.
- The organisation pages no longer hardcode VSW27 as their upcoming-event destination or enquiry default.

These checks verify the module’s source and behavior in isolation. They do not replace the integrated build or manual browser/assistive-technology review.
