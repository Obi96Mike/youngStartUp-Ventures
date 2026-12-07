# Editing event content

Updated **7 December 2026**. This document covers the local data and templates for Venture Summit West 2027 and the New York Venture Summit 2026 archive.

## What is implemented

The event pages now support an edition-specific agenda, confirmed participant directory, partner tiers and practical venue instructions. These are editable local records, with publication and source checks. No CMS account, database or new integration is needed to populate them.

The current source migration has not established the complete timed 2027 programme, a confirmed 2027 participant list, the 2027 sponsor roster, or operational venue arrangements. Those local collections are intentionally empty. The public pages retain the useful programme-format overview, verified official-source destinations, participation explanation and enquiry routes. The West agenda and partner handoffs use the verified event overview because their exact original deep links remain unverified. Empty local collections do **not** establish that the official website has no corresponding content or that nobody is confirmed.

Existing photographs and historical headshots remain unchanged. Optional portraits and partner logos remain absent until approved local files are supplied. No stock image, broken placeholder or invented organisation has been added.

## File map

| File | Responsibility |
|---|---|
| `src/data/site.ts` | Event identity, edition ID, dates, IANA timezone, venue, lifecycle status, existing hero image and next-summit selection. |
| `src/data/event-content.ts` | Edition-specific programme formats, agenda, confirmed people, partners, venue guidance, official handoffs and startup-offer snapshot. This is the main editing file for the new content. |
| `src/lib/event-content.ts` | Types, source/publication validation, edition guards, agenda sorting, offer comparison and lifecycle-safe checkout selection. |
| `src/components/EventAgenda.astro` | Day navigation, local session times, room, speaker references, access instructions and source/check dates. |
| `src/components/EventParticipants.astro` | Explicitly confirmed people for the selected edition, with optional local portraits. |
| `src/components/EventPartners.astro` | Partners grouped by their approved tier, with optional local logos. |
| `src/components/EventVenueGuidance.astro` | Arrival, travel, accessibility and accommodation instructions. |
| `src/pages/events/[event]/index.astro` | Event overview, participant preview and source-qualified testimonial integration. |
| `src/pages/events/[event]/[section].astro` | Agenda, people, passes, venue, partners, startup participation and FAQ pages. |
| `tests/event-content.test.ts` | Edition isolation, publication requirements, session relationships, quantity and lifecycle tests. |

Current historical West names remain in `src/data/vsw27-published-people.json`; their renderer is `RecentWestInvestors.astro`. All 20 names remain available, with six previewed on the overview. These must not be copied into the confirmed collection without new evidence for the specific edition. The original six NYVS26 profiles and headshots remain in `verified-assets.json`.

The seven West sector categories, 54 specialisms and eight separate Seed Stage focus areas remain in `vsw27-published-sectors.json` and `WestStartupSectors.astro`. The new event model does not replace or reduce that taxonomy.

## Editorial workflow

1. **Choose the edition first.** Open `eventContent.vsw27` or `eventContent.nyvs26` in `src/data/event-content.ts`. An event ID is a content boundary: a 2026 record does not become a 2027 fact by being displayed on a new page.
2. **Obtain the current record.** Use an organiser-approved export or the relevant current source. Establish the exact title, names, terms, dates and destination. Keep uncertainty out of public assertions.
3. **Enter the record as a draft.** Each participant, session, partner, venue instruction and offer snapshot carries `publication: 'draft' | 'published'`, `eventId`, a unique `id`, and `source`. Draft records do not render publicly. Draft people and partners also remain unconfirmed until their actual participation is established.
4. **Check relationships.** A session can refer only to published, confirmed participants from the same edition. A session date must fall inside the event dates, and its timezone must match the event identity.
5. **Prepare any supplied local assets.** Keep `image: null` until a real approved file is present. Add its path, alternative text and intrinsic dimensions together; see the asset instructions below.
6. **Publish the complete record.** Set `publication: 'published'` only after checking the content and source. People and partners also require `confirmation: 'confirmed'`. The templates reject incomplete published records instead of silently promoting them.
7. **Verify the change locally.** Run `node --test tests/event-content.test.ts`, then `npm run check` and `npm run build`. Review the actual affected page, mobile layout, keyboard interaction and any supplied media before launch. Automated checks alone do not certify accessibility.

The `source` object is `{ url, checkedOn }`. Use an HTTPS public source URL and an actual ISO check date, for example `2026-12-07`. Source links and check dates are visible on published session, participant, partner and venue records. Do not insert a private document link or sensitive internal approval reference into this public field.

The `official` section centralizes the source handoffs. Exact current West agenda and partner deep links remain unverified, so their handoffs intentionally lead to the verified overview, **`https://youngstartup.com/events/vsw27/`**. Public links to that overview say **“Official event information”**, rather than promising an agenda or partner directory at that destination. Current speaker-source links also use the verified West overview; the local `/events/vsw27/speakers/` route remains the rebuilt directory, not an asserted original-site deep link.

| Content purpose | Verified destination used now |
|---|---|
| West agenda information | `https://youngstartup.com/events/vsw27/` |
| West partner information | `https://youngstartup.com/events/vsw27/` |
| West recent-summit investor source | `https://youngstartup.com/events/vsw27/` |
| West venue information | `https://youngstartup.com/events/vsw27/venue` |
| West registration categories | `https://youngstartup.com/events/vsw27/registration` |
| West startup registration | `https://youngstartup.com/events/vsw27/registration/startups` |

Verified NYVS26 historical source links remain edition-specific. Replace a West overview fallback only after the exact original destination is supplied and verified; do not derive a URL by appending a conventional sibling name. Do not invent deeper investor/general registration paths. These verified fallbacks reduce broken-link risk without asserting that the unretrieved official pages are absent or unpublished.

## Agenda records

Add days to the edition’s `agenda` array. Each day requires:

| Field | Meaning and requirement |
|---|---|
| `id` | Unique lowercase day identifier, suitable for an anchor. |
| `date` | ISO local calendar date inside the edition’s start/end range. |
| `timezone` | The same IANA timezone as `site.ts`, such as `America/Los_Angeles`. |
| `label` | Approved display label, or `null` to show the calendar date alone. |
| `sessions` | The sessions belonging to this date. |

Each published session requires a stable `id`, matching `eventId`, publication/source metadata, `title`, `type`, `start`, `end`, `room`, `description`, `speakerIds`, `access`, `accessibility` and `status`.

Times use 24-hour `HH:MM` values; the renderer displays readable times with semantic `<time>` elements and a clear event timezone. The end must follow the start on the same local date. Split an overnight activity into appropriately dated records rather than entering an impossible end-before-start range.

`speakerIds` references the confirmed participant collection; an empty array is allowed for a break or an activity without named speakers. `access` must contain the approved participation restrictions or access instructions. Do not infer “all attendees” from a session title. `accessibility` can be empty until verified practical information is available; an empty field does not make a claim about the venue or session’s accessibility.

The only session statuses are `scheduled` and `cancelled`. A cancelled published session remains identifiable as cancelled. Do not erase its cancellation by turning it into a generic programme description.

The renderer groups by date and sorts sessions by local start time, then room. Parallel sessions are allowed. Multi-day navigation uses ordinary anchor links; the schedule is available without client-side JavaScript. Participant links lead to the matching person on the same edition’s people page. When there are no published sessions, the current programme-format explanation and verified source handoff remain available. West uses the event-overview fallback labelled “Official event information”; the verified NYVS26 archive keeps its agenda destination.

## Confirmed people

Add records to `participants` only for the edition the evidence actually confirms. Required public fields are `id`, `eventId`, `publication`, `source`, `confirmation`, `name` and `firm`. Optional factual fields are `role`, `biography`, `website` and `image`; use `null` when absent.

`confirmation` accepts `pending`, `confirmed` or `withdrawn`. Only records that are both published and confirmed render. To withdraw a participant, remove any session references that are no longer valid and update the publication/confirmation state together. Validation rejects a published participant whose state is pending or withdrawn.

A source-page year is not evidence of an experience year, current role or actual event attendance. The separate “recent-summit” West directory and the NYVS26 historical profiles retain their existing scope. Their presence does not populate this new confirmed roster.

## Partners and sponsors

Each `partners` record requires `id`, `eventId`, `publication`, `source`, `confirmation`, `name`, `tier` and `description`. `website` and `image` are optional and nullable. Only published, confirmed records render.

Use the contracted or published tier wording; do not invent sponsorship levels, package prices, access or endorsement language. The order in the data determines the order of first appearance for each tier and of organisations within it. Descriptions should explain what the business offers the startup and investment community. Logos identify an organisation and its agreed event role; they do not imply an investment endorsement.

When the collection is empty, the existing partnership proposition and event-specific enquiry remain. No placeholder logo grid is shown.

## Venue operations and accessibility information

The event identity still owns the venue name/address. Add checked operational instructions to one of four arrays:

| Array | Suitable verified information |
|---|---|
| `venue.arrival` | Entrance, badge collection, registration/check-in hours, required arrival instructions. |
| `venue.travel` | Public transport, parking, drop-off or other practical route instructions. |
| `venue.accessibility` | Step-free route, accessible entrance, seating, hearing support or other actual confirmed arrangements. |
| `venue.accommodation` | Current hotel arrangements, booking instructions and relevant restrictions. |

Each instruction contains the common edition/publication/source fields plus `title`, `text` and an optional `link: { label, href }` or `null`. Link destinations may be a local absolute path or an HTTPS URL. Use concise instructions that help a visitor take the next step.

Do not assume that a museum’s general facilities establish the summit’s actual room setup, check-in route or support availability. The existing support enquiry remains available and asks what practical support would help, without requesting a diagnosis or medical history.

## Startup offer snapshot

The West snapshot is centralized under `eventContent.vsw27.startupOffers`. Its published check date remains **7 December 2026**:

| Option | Displayed price before additional fees | Included attendee quantity |
|---|---:|---:|
| Silver | $397 | 1 |
| Gold | $497 | 1 |
| Platinum Package | $1,297 | 3 |

The comparison’s attendee row is generated from the same numeric quantities as the offers. Other rows use offer IDs as keys, preventing a table’s columns from drifting out of alignment. The displayed quantity labels and any surrounding explanatory copy must still be reviewed when an offer changes.

Gold and Platinum retain the published event app/matchmaking inclusions; Platinum retains the earlier networking, team quantity and VIP benefits established in `OFFER-SNAPSHOT.md`. The dated public note, additional-fee qualification and official-registration handoff remain. Currency code, tax treatment, final fees and refund terms are not invented. No price schema, countdown, scarcity claim or automatic promotional expiry has been introduced.

`getStartupOfferSnapshot` returns an offer only when the content, snapshot, event ID and official registration destination agree, the snapshot is published, and the edition is currently upcoming. Past, expired, cancelled and postponed editions return no active snapshot. NYVS26 has `startupOffers: null` and retains closed-registration help. No West purchase offer is borrowed into its archive.

Changing a checked date does not itself reverify a price. Reconcile the receiving registration offer and update `docs/OFFER-SNAPSHOT.md` through the project owner when commercial facts change. A registration-link click remains a handoff, not a purchase confirmation.

## Local image and video insertion

All existing files and references are preserved. For a new participant portrait or partner logo:

1. Place the approved file inside `public/images/` or `public/assets/`. Use a stable filename without spaces.
2. Replace the corresponding `image: null` with `{ src, alt, width, height }`.
3. Set `src` to the public path, such as `/images/filename.webp`; do not include `public` in the URL.
4. Supply useful alternative text and the file’s real pixel dimensions. The validator accepts AVIF, WebP, PNG, JPEG and SVG local image paths. Confirm SVG content is safe before publishing any supplied file.
5. Confirm the path resolves, the crop is appropriate, the dimensions reserve space and the file is suitably optimized. Check the image against the dark surface without changing an approved logo’s colours.

Leaving an image as `null` renders a complete text-only record and no broken image element. No new video is required for these event sections. Testimonial media has its own optional local fields and consent/accessibility requirements in `docs/TESTIMONIALS.md`; supply captions, a transcript and poster when adding an approved video there. Do not silently add a third-party autoplay embed.

## Test coverage and remaining review

Focused tests cover the unchanged current unknown collections, the West price/quantity snapshot, cross-edition isolation, inactive checkout suppression, populated editorial relationships, unpublished/unconfirmed filtering, invalid dates/timezones/times/speaker references/access, evidence and image requirements, and incomplete comparison rows. Test-only fixture names and sessions exist solely in the test file and never enter public content.

The new components compile through the Astro compiler. The current public pages will continue using their truthful fallbacks until approved detailed data is supplied. Populated agendas, profiles, sponsor media and venue instructions still require human content and browser review when real records are inserted. This implementation does not certify WCAG conformance, complete source migration, checkout operation or the accuracy of facts that have not been supplied.
