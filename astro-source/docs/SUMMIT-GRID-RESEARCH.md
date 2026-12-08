# Homepage summit grid and attendance benefits

Prepared 8 December 2026 for youngStartup Ventures.

## Outcome

The homepage now presents upcoming and recent past Venture Summits through one shared, responsive card grid. The separate “Why attend a Venture Summit?” section follows on a warm light background. This separates event selection from the general reasons to attend while retaining one page gutter, typography system and spacing rhythm.

The change applies to both `/` and `/homepage-preview/`. It replaces the small current-event panel on the main homepage and the older image-plus-past-links variation on the preview route. Other preview-only keynote and update-form decisions are unchanged.

## Competitor research

The review covered published content and information architecture on eight official sites. It did not measure their rendered CSS, mobile behavior, analytics or conversion rates. The four/two/one-column layout below is a YSV design decision, not a claim about a competitor's exact implementation.

| Reference | Observed pattern | YSV adaptation |
| --- | --- | --- |
| [CES Events](https://www.ces.tech/events/) | Upcoming and past groups include images, event names, dates, locations and summaries. Registration actions are distinct from historical-information actions. | Explicit status, visible dates and appropriate actions within a consistent event-card system. |
| [Web Summit global events](https://about.websummit.com/our-global-events/) | Repeated event images, names and destination links connect visitors to individual event experiences. | Give each edition the same information order and a direct destination. |
| [Startup Grind New York City](https://www.startupgrind.com/new-york-city/) | Upcoming and past collections are distinguishable; event entries expose imagery, dates/titles and detail links. | Make both current and historical editions discoverable without making the visitor infer status. |
| [Venture Atlanta](https://www.ventureatlanta.org/) | A distinct attendance-benefits area explains the value of the experience. | Keep “Why attend?” separate from the summit calendar. |
| [TechBBQ](https://techbbq.dk/) | Upcoming ticket/date information and a previous-year photo collection have different roles and edition labels. | Keep the future event's sales action distinct from historical proof. |
| [Bits & Pretzels](https://www.bitsandpretzels.com/) | Event dates and conversion actions, experience formats, and year-labelled history are separate content units. | Separate the choice of event from benefits and historical context. |
| [Slush](https://slush.org/) | Founder-facing content emphasizes meetings, investors, speakers and other event experiences. | Keep attendance benefits practical and founder focused; do not use a single-event homepage as the archive model. |
| [VivaTech](https://vivatech.com/) | Attendance value is explained through distinct audience paths. | Preserve YSV's existing audience section while clarifying the general benefits section. |

Some retrieved competitor pages retain different edition years across content blocks. YSV does not copy those state inconsistencies or present past rosters as future confirmations. These observations inform the design; they are not evidence of a measured conversion increase.

## YSV evidence and displayed editions

YSV's official corporate homepage already distinguishes upcoming and past events: [youngstartup.com](https://youngstartup.com/). The rebuilt grid preserves that distinction while using one card component and local destinations.

| Edition | Displayed dates | Displayed location | Status | Primary card action |
| --- | --- | --- | --- | --- |
| Venture Summit West 2027 | May 18–19, 2027 | Computer History Museum; Silicon Valley, CA | Upcoming summit | Buy tickets → `/events/vsw27/registration/` |
| New York Venture Summit 2026 | November 18–19, 2026 | Javits Center; New York, New York | Past summit | View past summit → `/events/nyvs26/` |
| Venture Summit West 2026 | June 16–17, 2026 | Silicon Valley, CA | Past summit | View in archive → `/summits/past/#summit-vsw26` |
| New England Venture Summit 2025 | December 9–10, 2025 | Hilton Boston/Dedham; Boston / Dedham, MA | Past summit | View in archive → `/summits/past/#summit-nevs25` |

Primary edition sources:

- [Venture Summit West 2027](https://www.youngstartup.com/events/vsw27/)
- [New York Venture Summit 2026](https://youngstartup.com/events/nyvs26/)
- [Venture Summit West 2026](https://www.youngstartup.com/events/vsw26/)
- [New England Venture Summit 2025](https://youngstartup.com/events/nevs25/)

The West 2026 and New England 2025 dates were newly checked against the official published search-index content on 8 December 2026. New England's venue was also confirmed there. Their optional date and venue fields now live in `src/data/organisation-history.ts` with a verification date and original evidence URL. The other two editions retain the existing central event records. No unverified 2027 New York or New England date was added.

Direct opens of some YSV pages returned a JavaScript application shell; indexed official-page content supplied the readable evidence. The public JavaScript application was not executed for this research.

## Layout and behavior

The event section uses a charcoal background. All four cards are visible in one CSS grid: four columns on wide screens, two at widths up to 1200px, and one at widths up to 700px. Each card contains a uniformly framed image, event title, date, explicit status, location, concise description and bottom-aligned action. Image ratios are consistent within each breakpoint. The shared card structure remains the same for upcoming and historical entries.

The upcoming card is first and has a restrained slate/teal treatment with the primary red ticket button. The date and “Upcoming summit” text establish its state independently of color. Its title links to the event overview. Historical titles and actions lead to historical event information or an exact local archive entry; they have no ticket action.

For this four-card selection, a visible grid avoids additional filtering steps and lets visitors compare dates and locations directly. Older editions remain on the full archive page. The grid itself does not autoplay. The previously approved logo and photo sliders are separate components.

The “Why attend?” section retains its conference photograph and native accordion layout. Its new light surface, dark text and dark plus/minus indicators make the boundary clear after the summit grid. The copy focuses on investor connections, startup visibility, investor perspectives and relationships. Matchmaking wording is qualified by participation eligibility and mutual acceptance.

## Content integrity and accessibility details

- Both home routes use the same summit component and central event records.
- Upcoming status uses the existing event-local date helper. Ended upcoming records move into the historical selection on a subsequent render/build; cancelled and postponed records are not sold through these cards.
- All historical archive entries now have stable, focusable fragment targets. Target styling helps identify the edition reached from a card.
- Card links have descriptive names. Action accessible names begin with the visible action text, supporting keyboard, screen-reader and voice-control navigation.
- Event status is stated in text, not conveyed only through color.
- Existing photographs are authentic general YSV event scenes. Their descriptions do not claim a particular photographed year or imply the future 2027 event has happened. No new or generated imagery was introduced.
- Source image dimensions, local hosting, lazy loading and meaningful alternatives are retained.
- Optional image-hover movement is disabled under reduced-motion preferences. Keyboard focus remains visibly outlined.
- Full browser, device and assistive-technology acceptance remains pending. These implementation details do not establish complete WCAG conformance.

## Files

- `src/components/SummitShowcase.astro`: shared event grid, card hierarchy and responsive styling.
- `src/components/BrandLanding.astro`: use of the grid on both home routes and the separate light benefits section.
- `src/components/LegacyArchive.astro`: edition fragment targets and verified date display.
- `src/data/organisation-history.ts`: verified historical dates and New England venue.
- `docs/QA.md`: build and focused verification results.


## Homepage preview and dedicated archive — 8 December 2026

The homepage retains its short upcoming-and-recent-past summit grid. Its section link now says “View past summits” and opens `/summits/past/`. The dedicated archive combines the recent registered edition and nine legacy editions in one year-and-series filter, deduplicated by event ID. Verified dates are preserved; records with only a confirmed year continue to show a year. NYVS26 retains its local detail-page link, while other historical homepage cards target the appropriate archive entry. The archive links back to upcoming summits. Header, footer and other past-edition discovery links use the new route. `/summits/` remains the upcoming-event directory with a concise archive gateway and retains `#past` for earlier links. Breadcrumbs and the sitemap route registry include the new page.


## Location-photo summit cards — 9 December 2026

The homepage summit preview now uses the three original YSV event-portrait photographs as full-card images: Golden Gate Bridge / San Francisco Bay Area for West, Manhattan for New York, and Boston waterfront for New England. Their usage matches the original homepage's public event feed. These are regional identity photographs, not claims about the specific conference building or photographed edition. Originals are stored unchanged under `public/images/summit-locations/`, with source URLs, dimensions, checksums and truthful image alternatives in `src/data/summit-location-images.json`.

The shared four/two/one-column grid remains. Each card shows its full event name including year, a short date, regional location and a single primary action, with the title still opening the overview/archive entry. Descriptions and venue details have been removed from this homepage preview. The text sits over a bottom gradient whose fade begins 90px above the content, reaching at least 80% dark opacity at the content container's top. The next summit is first and has the explicit “Next summit” status, a three-pixel brand-red border and a filled red ticket action; historical cards say “Past summit”. The next designation is based on the first featured upcoming record, so it cannot simultaneously label multiple events as next. Full dates remain in time attributes/accessible labels, and each title retains its year.

The section's “View past summits” link and the historical card fragments retain the dedicated `/summits/past/` destination. No carousel, decorative eyebrow or external-site handoff has been added.
