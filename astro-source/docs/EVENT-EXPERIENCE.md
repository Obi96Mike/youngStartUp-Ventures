# Venture Summit West: content, navigation and accessibility

> **8 December 2026 UI correction:** Event information, programme exploration, pass selection and account setup now remain within the rebuilt website. Older references below to old-site handoffs describe the earlier implementation and are superseded by [UI-NAVIGATION.md](UI-NAVIGATION.md). Published source URLs are retained as editorial evidence.

Reviewed 7 December 2026. This is the implementation and content plan for the YSV rebuild, based on the official Venture Summit West 2027 overview, the verified registration snapshot, and the competitor references below.

## 1. Keep the event visible above the organiser navigation

The global header has two rows:

1. **Summit strip:** Venture Summit [West] 2027, May 18–19, 2027, Silicon Valley, CA, and View Summit. The desktop strip also shows Computer History Museum.
2. **YSV navigation:** the youngStartup Ventures logo; Summits, Startups, Investors, Partners, Resources and About; and Get Tickets.

The summit strip comes first, as requested. The date, venue and place remain live text. The current summit mark is a typographic rendering of the published event name, not a retrieved official SVG. `SummitWordmark.astro` supports replacement with an approved local image through `logo: { src, width, height }`. It always provides the full event name to assistive technology.

On small screens the top strip keeps the mark, date and concise location. The mobile navigation also provides the full venue and city. Both the summit link and global ticket action derive from the same selected upcoming event in `src/data/site.ts`. Promotion must change when the event lifecycle changes.

The event-local navigation appears below the event introduction and offers all eight sections. It wraps on desktop and becomes a native **Explore this summit** disclosure on mobile. The local navigation scrolls with the content. It does not add a third sticky row.

## 2. Give each detail a clear home

| Section | What it must answer | Current implementation and remaining detail |
| --- | --- | --- |
| Overview | Why should a founder attend, when and where is it, and what is the next action? | Dates, venue, startup proposition, ticket/application actions, source-qualified investor examples, programme format, broad sectors and matchmaking explanation. Link to detail pages rather than repeat every record here. |
| For Startups | Is the event relevant to this company, and should it attend or apply to present? | Separate attendance and Top Innovator presentation paths. Include the seven sector groups, all 54 published subsectors and the eight separately published Seed Stage focus areas. Current edition-specific selection criteria, presentation fees, deadlines and obligations need verification before adding them. |
| Investors & Speakers | Who illustrates the event's investor network, and who is confirmed for this edition? | The 20 names and firms published under the official recent-summit heading belong in a searchable directory with that qualification. Never relabel them as a confirmed 2027 lineup. Current confirmed records should be a distinct dataset with an explicit edition and status. |
| Agenda | What happens on each day, and how can someone plan attendance? | The current rebuild gives a programme-format preview and a route to the official source. A verified timed schedule should use day, start/end time, time zone, room, title, description and linked speaker records. Do not invent session times or describe the official programme as unpublished merely because retrieval failed. |
| Passes | Which pass suits the visitor, what does it include, and where can they register? | Startup offers remain primary. Preserve the verified one-attendee Silver, one-attendee Gold and three-attendee Platinum quantities. Explain Gold/Platinum matchmaking. Provide secondary investor and general registration routes through the official registration overview. Final totals, currency, fees, restrictions, refund/transfer conditions and sales-phase cutoffs need current verification. |
| Venue & Travel | How do attendees reach, enter and use the venue? | Preserve the verified venue/address and directions. Add event-specific check-in, entrance, parking, public transport, hotels, access arrangements and assistance contacts only when confirmed. Distinguish venue facilities from arrangements supplied by the event organiser. |
| Partners | How can sponsors and service providers reach founders and investors? | Explain that audience and provide a partner enquiry. Publish sponsor organisations, tiers, benefits, logos and destinations only when current-edition records and permissions are verified. Never treat an old sponsor roster as current. |
| FAQs | What might prevent someone from making a decision or attending? | Short answers covering audience fit, attendance versus presenting, passes, matchmaking, historical investor status and contact. Link to the relevant detail page. Add verified commercial and access answers when available. |

### Keep the founder journey explicit

The default reading and action sequence is: establish startup fit; choose attendance or presentation; compare benefits and conditions; register or apply through the official service; prepare a useful company profile; request meetings; attend and follow up. Meeting availability and mutual acceptance matter. Neither an event pass nor a presentation guarantees an investor meeting or funding.

The three approved taglines remain available for appropriate page copy and campaign artwork:

- Accelerate Your Capital Raise.
- Get Noticed | Get Funded | Grow Faster.
- Where Innovation Meets Capital

Use one relevant headline at a time. Do not place decorative eyebrow text above every section or turn the three taglines into competing navigation messages.

## 3. Apply specific strengths from comparable events

These observations describe public website patterns, not demonstrated conversion uplift or an accessibility certification. The recommended YSV applications are design judgments.

| Comparator | Observed strength | Application to YSV |
| --- | --- | --- |
| [CES / Eureka Park](https://www.ces.tech/explore-ces/eureka-park/) | Organiser navigation separates attendance, exhibiting and planning. The startup offering makes benefits and participation requirements discoverable. | Distinguish startup tickets from presentation applications. Place criteria beside the relevant action and keep travel planning separate from the commercial proposition. |
| [Web Summit startup journey](https://websummit.com/startups/startup-journey/) | A dedicated journey explains startup activities and steps after acceptance, including profile preparation and meetings. | Provide a clear founder preparation sequence, with truthful programme status and links to each required task. Keep historical investor evidence distinct from confirmed current attendees. |
| [Slush meetings](https://slush.org/meetings-info) and [event information](https://slush.org/event-info) | Detailed meeting guidance explains profile visibility, requests and acceptance. Practical information groups arrival, venue use and help, including concrete access information. | Explain how Gold/Platinum matchmaking works and what the attendee must do. Build a useful venue and assistance page from verified operational details. |
| [Startup Grind Conference](https://www.startupgrind.tech/) | A separate conference identity sits within an organiser brand. Speaker history, agenda state, participation offers and partner interest have clear labels and routes. | Keep a summit identity above the YSV navigation, label historical content precisely, compare pass quantities clearly and give sponsors a relevant enquiry path. |

These sites support separating organiser, event and audience information. They do not establish that every competitor uses the same top-strip placement.

## 4. Make information accessible in structure and interaction

### Navigation and content

- Keep information in HTML, including dates, prices, eligibility, schedules and access instructions. Artwork supplements the content.
- Use a meaningful page title, one primary heading, ordered section headings, a skip link, labelled navigation landmarks and `aria-current="page"` on the current event section.
- Use links for destinations and buttons or native disclosure summaries for actions. Ordinary website navigation does not need an ARIA menubar. See [W3C disclosure navigation guidance](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/).
- Make every event destination available on mobile without requiring users to discover a hidden horizontal navigation list. Native sector disclosures expose their heading and contents; useful introductory content stays visible.
- Give search a visible label and a polite result count. Filtering must remove hidden records from keyboard interaction. Retain an understandable empty state and an easy way to clear the query.
- Pricing comparisons use real row and column headings. If the table needs horizontal scrolling, provide an identifiable, keyboard-focusable scroll region. Do not force the whole page to scroll sideways.

### Visual and focus requirements

- Verify text contrast against its actual background: at least 4.5:1 for ordinary text and 3:1 for qualifying large text. The logo exception does not apply to the date, location or other details beside it. See [WCAG Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- Use approximately 44 CSS pixels as the primary-control design target. WCAG 2.2 AA's minimum is 24 by 24 CSS pixels with specified exceptions; these are different requirements. See [WCAG Target Size Minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
- Test reflow at 320 CSS pixels and the equivalent of 400% browser zoom. Avoid tiny typography to fit all content in a fixed row. See [WCAG Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).
- Keep focus visible and protect anchor/focus targets from the sticky header. The implementation measures header height and disables stickiness in short viewports. WCAG AA requires focused components not to be entirely obscured; fully visible focus is the implementation goal. See [WCAG Focus Not Obscured Minimum](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html).
- Respect reduced-motion preferences. Avoid automatic carousels, scrolling logo marquees and essential hover-only explanations.

### Forms, consent and practical access

Use explicit labels, useful help text, associated field errors, a focusable error summary and truthful success states. Preserve a visitor's work after recoverable errors. In the hosted review, a successful test validates input without saving or sending it. In the downloadable local server, the default form mode records a private local receipt without delivery to YSV.

The existing consent controls provide optional categories off by default, equally discoverable accept/reject actions and a persistent settings route. No analytics or marketing integration should load merely because the interface offers a category. Review actual processing and any future integrations before publishing final notices or making compliance claims.

The venue page needs a concise assistance route plus verified information about step-free entry, accessible toilets/seating, hearing or communication support where available, service animal arrangements and how to request an accommodation. These are content requirements to confirm, not assertions that each service is offered.

Automated checks and semantic code are necessary but do not prove WCAG conformance. Final manual keyboard, screen-reader, mobile, zoom/reflow, contrast and error-recovery checks remain required. See [QA.md](QA.md) for the actual verification scope and [LAUNCH.md](LAUNCH.md) for operating requirements.

## 5. Maintain records, not duplicated paragraphs

Keep event identity and lifecycle in `src/data/site.ts`; the West profile and sector extracts in the event data files; pass evidence in [OFFER-SNAPSHOT.md](OFFER-SNAPSHOT.md); and source provenance in [CONTENT-SOURCES.md](CONTENT-SOURCES.md). Templates derive navigation and calls to action from the same event record.

For future structured event content, retain:

| Record | Required editorial fields |
| --- | --- |
| Event | Stable ID, title, edition, status, date range, time zone, venue, location, source URL and review date |
| Person | Name, firm, verified role if available, source edition, historical/confirmed status, source URL and approved image where available |
| Agenda session | Date, start/end time, time zone, room, title, description, speaker IDs, publication state and update date |
| Offer | Audience, currency, price, quantity, benefits, restrictions, effective period, fees, terms and verified checkout destination |
| Partner | Organisation, tier, current edition, approved logo, destination and publication approval |
| Access arrangement | Specific service or facility, provider, location, availability, request process, contact and confirmation date |

A current source page can contain historical records. Page URL alone is not proof of participation in that edition.

## 6. Content completeness before launch

The current official overview and registration overview exposed substantive indexed content. Some linked event sections returned an application shell or lacked a reliable current extract. This is a research limit, not evidence that the source page lacks the information. The rebuild must not claim complete migration of every linked page until the remaining fields have been reconciled.

Resolve these items against the current official material or an organiser-approved export:

1. Timed 2027 agenda, sessions, room assignments and speaker relationships.
2. Confirmed 2027 investor/speaker records, preserving the distinction from recent-summit examples.
3. Current partner tiers, names, approved logos and commercial deliverables.
4. Current presentation selection criteria, benefits, fees and deadlines; any nomination, press or Venture Nurturing terms.
5. Final registration totals, currencies, taxes/fees, refund and transfer terms, and a reliable sales-phase time zone. Do not add a countdown while the recorded phase-extension behaviour remains unresolved.
6. Check-in, travel, hotel and practical accessibility arrangements for the 2027 event.
7. Approved summit logo file and any refreshed imagery, with useful alternatives and dimensions.

Old editions can contain outdated pricing, deadlines, hotel blocks, hashtags or venue text. Preserve useful historical records as historical, and never silently migrate those details into 2027.

## 7. SEO and conversion measurement

Keep a stable URL for each event and section, meaningful unique titles/descriptions, server-rendered content, internal links, useful image alternatives and appropriate structured data. Review mode remains noindex. Verify redirects and legacy checkout paths before any domain cutover; the current registration application shares the youngstartup.com host. SEO configuration is not a ranking guarantee.

Measure the founder journey after approved analytics and consent handling are in place: event landing visits, startup versus investor/partner intent, pass comparison use, checkout handoff, verified ticket completion, presentation application start/completion and relevant enquiry completion. Do not equate a click out to checkout with a purchase. Cross-domain completion measurement needs cooperation from the ticketing/application service.

Potential experiments include event-first versus general ticket copy, the order of proof and pass benefits, and a shorter founder preparation explanation. Change one meaningful variable at a time and assess qualified completed outcomes, not only landing-page views. No conversion improvement has been measured for this rebuild.

