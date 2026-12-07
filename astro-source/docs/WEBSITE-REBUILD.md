# YSV website rebuild

> **8 December 2026 UI correction:** Event information, programme exploration, pass selection and account setup now remain within the rebuilt website. Older references below to old-site handoffs describe the earlier implementation and are superseded by [UI-NAVIGATION.md](UI-NAVIGATION.md). Published source URLs are retained as editorial evidence.

Full specification and implementation record

Prepared for Steve, 7 December 2026

## 1. The agreed website and the delivery boundary

Rebuild youngStartup Ventures as a dark, startup-focused website using fresh Astro templates. The first task of the site is to help founders decide whether to attend a Venture Summit or apply to present. Investor participation supplies relevant credibility and opportunity. Partners and sponsors have a separate commercial route to reach startups and the investment community.

This specification consolidates the chat decisions, the earlier Website Rebuild Blueprint, the attached Content Migration Audit and the current implementation. It supersedes earlier design directions wherever they conflict with the latest instructions. It preserves the original audit as an evidence record and adds an implementation record; it does not rewrite that earlier audit as though these changes already existed.

The deliverables are a standalone Astro source package, an updated restricted live review and this master document. The local package can run on a laptop after extraction and dependency installation. The current work does not install software on Steve’s physical Desktop or replace the production youngstartup.com domain.

Existing photographs and brand assets stay in place. Missing pictures and videos are optional fields or documented insertion points. Investor cards reserve portrait space with a neutral silhouette and use plain company initials until approved local portraits and logos are supplied. These are explicit fallbacks, not invented people or official logos. Steve can add the files locally later.

### Status language used in this document

| Status | Meaning |
| --- | --- |
| Implemented | Present in the delivered source and review build, with the verification scope recorded in Section 15. |
| Content pending | The template and editing structure exist, but current source material was not fully recovered or supplied. |
| Integration pending | A real external receiver, account, ticketing or measurement service still needs configuration and end-to-end verification. |
| Manual verification pending | The feature exists, but complete browser, device or assistive-technology testing has not been performed on this release. |

The build is ready for content editing and review. Production release still depends on current commercial information, operational policies, integrations, routing preservation and the manual checks below. No conversion improvement, accessibility certification or complete historical migration is claimed.

## 2. Positioning, copy and evidence rules

The editorial foundation is the [YSV website](https://youngstartup.com/) and the [Venture Summit West 2027 overview](https://youngstartup.com/events/vsw27/). Retain the Venture Summit identity, Top Innovator opportunity, founder participation choices, investor perspectives and relevant networking explanation. New connective copy makes those choices easier to understand without inventing benefits.

### Approved taglines

**Accelerate Your Capital Raise.**

Use as the leading startup acquisition headline, including the homepage and suitable campaign landing pages, posters or captions.

**Get Noticed | Get Funded | Grow Faster.**

Use selectively in startup promotion and presentation campaigns. Preserve the exact wording and separators. Explain the actual opportunity around it; it is an aspirational brand line, not a guarantee of investment.

**Where Innovation Meets Capital**

Use as the enduring brand signature, including the footer and suitable event or About material. Do not add a period to the stored brand signature or turn it into a decorative label above every heading.

Use one leading message per decision area. Buttons state the next action: Get Startup Tickets, Apply to Present, Explore the Summit, Investor Participation or Partner with Us. The compact global ticket button can say Get Tickets while still leading to the startup pass route.

### Audience priorities

| Audience | Question the page should answer | Primary route |
| --- | --- | --- |
| Startup attending | Is this summit relevant, what access do I receive, and what will registration cost? | Event overview, startup pass comparison, official registration |
| Startup presenting | Is my company a fit, what does applying involve, and what happens if selected? | Startups, presentation guidance, official application portal |
| Investor | What companies and peers are relevant, and how do I participate? | Investors, edition-specific evidence, investor enquiry or official registration |
| Partner or sponsor | How can my organisation reach startup teams and investors through this event? | Partners, commercial goals and a focused enquiry |

Use “family offices,” not “family homes.” Venture capital, corporate venture, angels, family offices and private equity are audience categories where appropriate. A category is not evidence that a named firm or investor type is confirmed for an upcoming event.

Historical keynote appearances, historical investor listings, participant testimonials, current speaker confirmations and sponsor relationships remain separate evidence types. Do not convert one into another. A photograph is not an attendance log; a logo is not automatically an endorsement; a testimonial about funding is not a typical result.

The original About page publishes aggregate scale claims, and the homepage publishes a mixed newsletter-audience claim. Those figures remain out of the rebuilt public copy until their definition, period and supporting record are established. A mixed subscriber audience must not become a claim about verified investors or event attendees. The internal content notes retain the unresolved claims for later reconciliation.

## 3. Design and navigation

### Visual system

Use solid charcoal backgrounds, warm light text, a restrained red action colour and generous spacing. The current source defines the base background as #111312, primary text as #F3F1EC and muted text as #B9BDB6. Inter is hosted with the project. Layout should follow the material: editorial text, event details, people, quotations, timelines and comparisons each receive an appropriate form.

No decorative eyebrows, uppercase overlines, preheading pills or repeated tiny category labels belong above headings. Functional form labels, event dates, archive status and navigation labels remain necessary. Avoid decorative neon gradients, glow effects, floating capsule navigation, invented statistics and repeated generic three-card sections. Use authentic event photography where it already exists.

The homepage begins with the proposition and actions. The event page begins with the event name and facts. Essential text is server-rendered and readable before optional interaction code runs. Media must never delay access to the date, location, ticket route or application route.

### Header order

The upcoming summit strip sits at the very top, above the youngStartup Ventures brand navigation. For the currently featured event it shows Venture Summit West, 2027, May 18–19, the Computer History Museum, Silicon Valley, CA, and a contextual action. Organisation pages use Explore Summit; the current event uses View Startup Passes; its pass page offers Apply to Present. The identity itself links to the event overview. The full event page gives Mountain View and the venue address.

Below it, the global header contains the YSV logo, Summits, Startups, Investors, Partners, Resources, About and Get Tickets. The Summits menu adds current-event shortcuts; the other items lead to audience and organisation pages. Testimonials are discoverable through the content pages and the footer’s explicit Testimonials link. Contact, FAQ, accessibility, applicant login and privacy choices are available through the relevant support areas and footer.

The summit identity is presently a live-text Venture / Summit / West treatment. It has an accessible full-name label. It is not represented as an official retrieved summit logo. An optional approved image can replace it through the summit record while preserving dimensions and the accessible name.

### Event navigation

Every local event edition uses the same eight sections, with its own edition’s data:

| Label | Destination within an edition | Purpose |
| --- | --- | --- |
| Overview | `/events/{event}/` | Event identity, proposition, participation choices and contextual proof |
| For Startups | `/events/{event}/startups/` | Attendance, presentation, sectors and relevant preparation |
| Investors & Speakers | `/events/{event}/speakers/` | Correctly labelled participant evidence and any verified current confirmations |
| Programme | `/events/{event}/agenda/` | Actual approved schedule when available, programme formats and official information |
| Startup Passes | `/events/{event}/registration/` | Startup access comparison and transaction handoff |
| Venue & Travel | `/events/{event}/venue/` | Address, directions and approved practical guidance |
| Partners | `/events/{event}/partners/` | Edition-specific organisations and partnership route |
| FAQs | `/events/{event}/faq/` | Participation, logistics and commercial decision support |

Desktop exposes all eight destinations. At widths up to 1100px, a native disclosure identifies the event and shows “Explore this summit” with the current section. The main mobile menu is a named native dialog with a close action and focus return. On event pages, the brand header scrolls away and the local event navigation stays visible. Its expanded mobile disclosure has a bounded scrollable list; short viewports use nonsticky navigation. Measurements of the active sticky navigation inform scroll offsets, and breakpoint changes close hidden menus with appropriate focus handling. These controls still need the complete keyboard, screen-reader and narrow-screen checks in Section 10.

Featured-event selection is shared rather than copied into each header. When no eligible upcoming event remains, general ticket prompts fall back to summit updates. Tickets, application availability and offer expiry need separate operational facts; an event being in the future does not prove that every commercial route is open.

The standalone Node site evaluates event eligibility when it handles a request. The hosted review contains exported page snapshots, so its event rollover and content changes require a new export and publication. It is not a live event-data feed.

## 4. Page-by-page content specification

The release has 40 reachable content routes: 22 organisation, audience, resource, account-preview and policy routes, plus nine sections for each of two local event editions. The sitemap contains 39 eligible routes; the signup design preview is excluded. Additional historical editions are links to original pages, not invented local migrations.

### Organisation and audience pages

| Route | Content and intended next step |
| --- | --- |
| `/` | Startup-led hero, relevant historical investor evidence, attend/present choice, selected testimonials, meeting-access summary, next summit, past keynotes, preparation resources, About, FAQs and updates. Primary actions: Explore the current summit and Apply to Present. |
| `/summits/` | Upcoming event with dates and venue; New York 2026 archive; selected older editions with year/series filtering; summit update form. Distinguish local event pages from original archive links. |
| `/startups/` | Visibility, investor conversations, attendance and presentation routes, relevant participant experiences, preparation and support. Use the approved startup message without promising funding. |
| `/startups/apply/` | Featured summit, official portal handoff, company preparation, application and selection explanation, financial-commitment prompts, contextual testimonials, support and presentation updates. |
| `/startups/venture-nurturing/` | Explain the attendance-support purpose and its separation from Top Innovator selection. Offer programme updates and historical context. Do not import old eligibility or free-ticket conditions into 2027. |
| `/investors/` | Company discovery and participation proposition, appropriate historical evidence, investor experiences and enquiry form. The investor-type field describes the enquirer, not a future attendance claim. |
| `/partners/` | Commercial opportunity to reach founders and investors, relevant participation formats and enquiry fields for event/goals. Add a prospectus or named partner proof only when supplied and current. |
| `/about-us/` | Organisation purpose, Venture Summit model, distinct past-keynote module, community evidence and links to summits/testimonials. Hold unsubstantiated aggregate metrics. |
| `/alumni/` | Selected company experiences and source context, with a route to testimonials and participation. Later fundraising must be separately sourced before becoming a causal case study. |
| `/testimonials/` | Shared catalogue of 13 curated published accounts, with search and audience/topic/publication-collection filters. Show clear attribution, source links and historical context. |
| `/contact-us/` | Clear enquiry entry, useful event context, privacy explanation and truthful submission status. It is not a confidential pitch-deck upload. |
| `/faq/` | General attendance/presentation distinction, application review, meeting access, startup passes and service-provider participation; link to edition-specific answers. |
| `/media/` | Media enquiry route and verified event facts. Media credentials, releases and downloadable kits require actual approved material before being offered. |
| `/signup/` | Dark account-form design preview using the recovered official field structure; isolated browser-only validation and explicit live-portal handoffs. |

### Resources and policies

| Route | Content and intended next step |
| --- | --- |
| `/resources/` | Three useful, populated preparation guides. Avoid empty article categories or fabricated recording libraries. |
| `/resources/company-introduction/` | Practical company-introduction guidance, clearly fictional example and route to presentation preparation. |
| `/resources/summit-preparation/` | Participation choices, access, travel and meeting planning; route to the currently featured summit or updates. |
| `/resources/follow-up/` | Specific, permission-aware follow-up, agreed next steps and useful record keeping. |
| `/privacy/` | Current build’s actual collection/delivery limits and a place for approved production entity, providers, retention and rights information. |
| `/cookies/` | Actual preference storage, optional-category behaviour and settings access. Explain that no analytics/advertising provider is installed. |
| `/terms/` | Website-use and external-service boundaries; production purchase terms remain with their approved authority. Do not manufacture refunds or transfer rules. |
| `/accessibility/` | Accessibility target, implemented features, known testing limits and support route. Do not claim certification or full conformance prematurely. |

The three resource articles are original editorial material written for the rebuild. They are not described as migrated articles from the old website. Publisher approval and final editorial ownership remain production-release tasks.

### Event editions

Venture Summit West 2027 is the featured upcoming edition. The verified project record gives May 18–19, 2027, at the Computer History Museum, 1401 N Shoreline Blvd, Mountain View, California, with the America/Los_Angeles event timezone. New York Venture Summit 2026 is a past edition, dated November 18–19, 2026 at the Javits Center. The [original New York page](https://youngstartup.com/events/nyvs26/) supplies its historical identity. New York ticket/application actions remain closed or direct to future updates.

The eight routes in the navigation table and an additional `/apply/` guide exist for both `vsw27` and `nyvs26`. The application guide is reached through the presentation actions, keeping the event navigation concise. Current West sections use West content; New York sections retain historical identity. A future event’s details must never overwrite a previous edition’s people, terms, agenda or venue.

West’s overview should move through these decisions: event facts, founder relevance, attend or apply, investor evidence, meeting process, participant experiences, programme/logistics links, then the next action. “What happens at the summit” describes formats; it must not masquerade as a timed agenda.

The current West investor directory preserves 20 names and firms published as examples from a recent summit, with six examples on the overview. The exact past edition is not established for that selection. It remains distinct from confirmed 2027 participants. The startup sector section preserves seven categories and 54 specialisms, with eight separate Seed Stage focus examples; stage is not treated as an additional industry.

The startup pass page compares Silver, Gold and Platinum Package. The dated 7 December 2026 snapshot records displayed prices of $397, $497 and $1,297 before additional fees, with one, one and three included tickets respectively. Gold and Platinum have published matchmaking access. The [official registration overview](https://youngstartup.com/events/vsw27/registration) and existing startup checkout remain the commercial handoff. Final currency code, payable total, taxes, policies and actual offer cutoff still need transaction-level confirmation. No countdown, scarcity message or numeric price schema is added from incomplete evidence.

## 5. Homepage and conversion copy

Keep the homepage headline “Accelerate Your Capital Raise.” Supporting copy should explain the event mechanism plainly: selected company presentations, relevant investor perspectives and opportunities to build relationships. Give founders a visible choice between attending and applying to present.

The homepage sequence has a deliberate purpose:

1. Establish who the event is for and name the next event. Lead into the current summit, with a separate presentation action and a direct pass-comparison link.
2. Give relevant investor evidence with its historical scope visible.
3. Explain attending and presenting as separate choices.
4. Place a small, credible testimonial selection beside that decision.
5. Summarise meeting access and networking, linking to the event’s fuller process and mutual-acceptance explanation.
6. Present the next summit with its date, venue and participation route.
7. Show past keynote speakers as distinct historical evidence.
8. Offer practical preparation and organisation context.
9. Answer common objections and offer intent-specific updates.

Use direct benefit statements with a mechanism behind them. For example, “Introduce your company to the Venture Summit community” can lead into the actual presentation or attendance route. Avoid “guaranteed investor meetings,” “get funded at the event,” unsupported “best/largest” claims, false sold-out messages or generic promotional filler.

Each major page has one dominant next step and a relevant alternative. A ticket click is a registration handoff; an application click is a portal handoff. Neither is a completed conversion. Success messages must reflect the receiving system’s actual response.

### Competitor patterns applied

| Reference | Useful observed pattern | YSV application |
| --- | --- | --- |
| [CES Eureka Park](https://www.ces.tech/explore-ces/eureka-park/) | Distinct startup participation information and clear routes into the event | Keep the startup offer discoverable and distinguish attendance, presentation and partnership. CES is an adjacent large-event reference, not an identical business model. |
| [Web Summit startup journey](https://websummit.com/startups/startup-journey/) | Explain the startup journey and participation expectations | Show application preparation, selection and next steps before the portal handoff. |
| [Slush meetings guidance](https://slush.org/meetings-info) | Make meeting preparation and practical use understandable | Explain profile setup, matching, requests, acceptance and planning according to YSV’s actual access rules. |
| [Slush event information](https://slush.org/event-info) | Keep practical information close to event planning | Provide dedicated agenda and venue routes with current operational fields. |
| [Startup Grind](https://www.startupgrind.tech/) | Founder-oriented event/community presentation | Give preparation and founder experiences a clear role alongside the event action. |
| [Bits & Pretzels](https://www.bitsandpretzels.com/) | Current event identity and a role, goal and relevant-format path | Explain what attending or presenting helps a founder pursue, then lead to the appropriate action. |
| [TechBBQ](https://techbbq.dk/) | Named current-event navigation and separate startup/investor routes | Provide an event menu and an edition-specific path without losing the organisation pages. |
| [South Summit Madrid](https://www.southsummit.io/content/madrid) | Separate ticket and startup-competition actions | Explain that founders can attend without applying to present. |
| [Slush speaker profile](https://slush.org/2026-speakers/sonya-huang) | A portrait, person, firm and edition-specific biography | Add readable VC details while retaining the source and event context. |

These are design and content hypotheses. They are not proof of competitor conversion rates, YSV conversion uplift or competitor accessibility conformance. No competitor policy, sponsor benefit, meeting guarantee or scale claim becomes a YSV fact.

## 6. Shared content architecture

Use one set of reusable content records, rendered in the relevant places. This release uses local TypeScript and JSON data with validation. It has no authenticated CMS/editor interface and no automatically connected old-site feed. [Astro’s collection model](https://docs.astro.build/en/guides/content-collections/) supports local and remote sources; a later CMS can supply the same editorial contracts without redesigning the public pages.

| Content group | Source location | Control that must remain intact |
| --- | --- | --- |
| Brand, navigation and summit identity | `src/data/site.ts` | One stable event ID, dates/timezone, source, status, featured priority and optional summit logo |
| Event operational content | `src/data/event-content.ts` | Edition-bound agenda, confirmations, partners, venue guidance and offer evidence |
| Testimonials | `src/data/testimonials.json` | Quote/summary separation, source collection versus actual experience, placement and publication state |
| Historical keynotes and archive | `src/data/organisation-history.ts` | Historical labels, verified spelling/association, original source URLs and bounded archive coverage |
| West people and sectors | `src/data/vsw27-published-people.json` and `src/data/vsw27-published-sectors.json` | Preserve published historical scope and separate stage from sector |
| Investor profile detail | `src/data/investor-profile-details.json` | Local portraits/logos, sourced biographies and verified company destinations; retain historical scope |
| Event journey and breadcrumbs | `src/data/navigation.ts` and `src/data/breadcrumbs.ts` | Stable edition-specific destinations and meaningful page hierarchy |
| Existing media and six New York profiles | `src/data/verified-assets.json` | Real local files, dimensions, descriptive alternatives and provenance |
| Preparation articles | `src/data/resources.ts` | Original editorial status, date, content owner and a useful next action |

A record needs a stable ID, its content, a source or editorial basis, status and a review date where appropriate. Public templates must not emit private permission documents, contact details, operational notes or unpublished records. Unknown facts remain explicit unknowns in data; the visitor sees concise useful guidance rather than internal TODO text.

Content changes follow a controlled sequence: edit the approved record, validate it, inspect the affected pages, build, then release. If a future remote import fails, retain the last approved dataset. Do not scrape the old frontend on every visitor request. Do not use a source page’s year as a substitute for an attendee’s actual experience year.

## 7. Testimonials and recommendations

YSV already publishes recommendation content. The [historical NYVS25 collection](https://www.youngstartup.com/events/nyvs25/testimonials) and current West overview contain attributed participant accounts. The implementation uses a curated set of 13: the nine West-overview authors plus Scott Larson, Nicole Shimer, Mary Lincoln Campbell and Mo Hamzian from the historical collection. This is a useful starting catalogue, not a claim that every original testimonial has been migrated.

The catalogue keeps short quotations separate from original editorial summaries. Only verbatim excerpts receive quotation formatting. Attributions retain the published organisation; missing roles and experience dates stay unknown. The source collection describes where the account was found, not where the speaker necessarily attended. The shared public note identifies these as experiences from past Venture Summits.

The publication basis records the user’s instruction to reuse YSV’s existing published content. It does not invent a new release form, an independent review platform or a current job title. Optional portraits and video stay absent unless an approved asset is added.

The shared component supplies short selections to the homepage, startup/application pages, investors, alumni and West overview. The full directory offers labelled search and audience, topic and publication-collection filters; it announces the result count and provides reset/empty states. The text remains present without JavaScript. Partners receive a partner testimonial only when an actual relevant account exists.

### Editorial feed process

1. Add an approved record with a stable ID and the original source.
2. Store the approved excerpt or a separate editorial summary. Keep the full original in the editorial system if available; do not invent missing text.
3. Record the source collection separately from the actual experience edition and date.
4. Set suitable audience/topic/placement classifications without creating an unsupported role.
5. Attach media only after verifying identity, rights, captions and transcript.
6. Validate and preview the record, then publish it through the normal site release.
7. Correct or retire it centrally so all page placements update together.

A future testimonial submission form should collect event context and publication permission, keep newsletter permission separate and send entries to review. It must never publish raw submissions automatically. That intake and a remote CMS feed are not connected in this release.

No rating stars or aggregate score are inferred from selected quotes. [Google’s review guidance](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) restricts self-serving organisation review snippets. Historical accounts are not marked up as reviews of a future event.

## 8. Event data, archives and source gaps

The event data structure is ready for approved programme and operational records. Each published record must belong to the correct edition and carry its verification/source context. A current confirmed participant needs explicit current-edition confirmation. An agenda session needs a real date/time, timezone, title, location/room where applicable, related people and access information.

Agenda rendering groups sessions by day and uses ordinary semantic content. Partner rendering supports tiers, organisation names, descriptions, links and optional logos. Venue guidance supports practical and accessibility information without asserting step-free access, parking, hotel codes or shuttle services that were not verified.

Current 2027 agenda sessions, confirmed people and partner rosters remain empty in the local dataset where evidence has not been recovered. That says only that the rebuild lacks verified records. It does not claim that the organiser has no agenda, no confirmed investors or no partners. The public fallback provides useful context and a route to official information.

The archive now exposes a selected set of older West, New York and New England editions alongside the two local editions. Original event links preserve access to their own content. The wider [public event directory](https://www.youngstartup.com/events/?ysveid=74) is a discovery aid, not a complete sitemap or a reliable event count.

The nine added links cover West 2024–2026, New York 2023–2025 and New England 2023–2025. Before replacing the youngstartup.com host, preserve these original paths or move the links to an approved working archive host; the new local route set does not contain those nine historical websites.

### Remaining content reconciliation

| Input | Why it is needed | Current treatment |
| --- | --- | --- |
| Current agenda export | Publish actual sessions, timing, rooms, speakers and access | Structured fields and official-information fallback |
| Current confirmed people | Distinguish current participation from useful history | Separate empty confirmation dataset; historical evidence remains labelled |
| Partner roster and prospectus | Show real tiers, deliverables, contacts and current organisations | Editable structure and commercial enquiry route |
| Venue operations | Arrival/check-in, access arrangements, parking, travel, accommodation and support | Verified venue identity plus practical-enquiry guidance |
| Application terms | Current eligibility, required material, charges, package terms and selection communications | Portal handoff and preparation guidance; no invented conditions |
| Checkout terms | Final currency, fees, taxes, refund/transfer terms, availability and cutoff | Dated offer snapshot and official registration authority |
| Full legacy route export | Preserve search value and old commercial/source paths | Selected archive links and migration inventory; no blanket homepage redirects |
| Complete approved testimonial/media export | Extend the curated collection accurately | Shared schema and optional media fields ready |

Retrieval limitations are documented as limitations. The research did not recover every current event subpage body or original route destination. Failed sitemap/robots retrieval did not prove those files were absent. A full-site migration claim requires the missing source inventory and reconciliation.

## 9. Pictures, video and local editing

Keep the existing image files unchanged in this pass. The current source includes authentic YSV event scenes, YSV brand artwork and six historically scoped New York participant portraits. General event scenes are not captioned as a particular year unless that year is established.

Add future images under `public/images/`. A file at `public/images/my-event-photo.webp` is referenced by the public path `/images/my-event-photo.webp`. Use safe filenames, proportional dimensions, useful alt text and a source/rights note. Update the relevant manifest and every width/height attribute when replacing a file. Do not enlarge the small existing profile composites into large portraits.

For the summit logo, add the approved image and set the summit’s optional `logo` record with `src`, `width` and `height`. Until then, retain the readable text treatment. For testimonial media, use the documented optional image/video fields. An absent portrait should remain a text-led testimonial, not a silhouette pretending to be a real person.

For a testimonial video, use the documented `public/media/testimonials/` convention, provide an appropriate poster, captions and a readable transcript, and update that record’s `media.video` fields. The component then uses native controls. Adding a file alone does not display it, and this release has no general homepage/hero video renderer. Do not autoplay audio or use video as the sole place where essential event facts appear. Caption files can live alongside the video. Review important visual information for an equivalent description where required.

Third-party players need a separate provider review before embedding. Their actual storage/network behaviour determines the consent treatment. A provider link is acceptable while an embed is unconfigured. No new tracking-heavy player, remote portrait fetch or generated event image is introduced by this release.

The project’s editing guides identify the exact data and component locations. Existing media remains usable while Steve adds the final files locally.

## 10. Accessibility acceptance

The design target is [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/), assessed across complete tasks. Semantic templates and automated checks support that target; they do not establish conformance by themselves. This release does not add an accessibility overlay or claim a score as certification.

| Area | Required acceptance evidence |
| --- | --- |
| Structure | Useful landmarks, skip link, logical headings, descriptive links, visible labels and meaningful reading order |
| Keyboard | Every control works without a pointer; menu, disclosure, consent dialog, search/filter and form recovery have predictable focus |
| Forms | Instructions precede input; errors identify the field and remedy; error summary/status is announced; entered values survive recoverable failure |
| Media | Meaningful alternatives, captions and required descriptions; optional video does not block essential text |
| Motion | Reduced-motion preferences respected; no essential interaction depends on animation or autoplay |
| Status | Search counts and submission outcomes are understandable without colour alone; unavailable/closed states give a useful next step |

Verify [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) at 4.5:1 for ordinary text and 3:1 for qualifying large text, with applicable exceptions. Check actual rendered backgrounds, image overlays, links, errors and states. Required non-text contrast must also be checked for meaningful controls and graphics.

Meet [target-size requirements](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html): the AA minimum is 24 by 24 CSS pixels or an applicable exception. This design generally prefers 44-pixel controls. Those are different claims.

Test [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) at 320 CSS pixels and 400% zoom from a 1280-pixel viewport, plus text resizing and spacing. A genuinely two-dimensional comparison table may scroll within its own region, while the surrounding page remains usable.

Check [focus visibility around sticky content](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html). The summit band, global header, event navigation and cookie banner must not entirely hide the focused element. Test forward and reverse tabbing, short screens and the mobile dialog’s internal sticky toolbar.

Manual release tasks include the startup pass journey, application handoff, investor/partner forms, newsletter permission, cookie choices, testimonial filters and archived-event navigation. Use representative desktop/mobile browsers and at least the relevant screen-reader combinations. Record the build, task, observed result and fix rather than reporting an unqualified automated accessibility percentage.

## 11. Consent, privacy and forms

The current site stores a first-party preference in local storage and loads no optional analytics or advertising provider. Accept optional, Reject optional and settings are comparably discoverable. Optional categories start unchecked. The footer reopens settings, and the current preference lifetime is 180 days. That duration is a product implementation choice, not a universal legal requirement.

Before adding analytics, advertising or an embedded player, inventory the provider, purpose, storage, duration and data flow; update notices and consent version; then verify actual network behaviour for new, rejected, accepted, changed and expired choices. A banner alone does not control a vendor. The [ICO’s storage/access guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/) is a relevant UK reference; applicable obligations depend on the actual deployment, processing and audience. The document sets product behaviour, not a jurisdiction-independent compliance certificate.

Cookie preferences and email permission are separate. A contact or partner enquiry does not require optional newsletter permission. Updates should retain the event and purpose the user requested. No private pitch material, email address or free-form enquiry belongs in analytics payloads or URLs.

### Form modes

| Environment | Actual behaviour |
| --- | --- |
| Signup design preview | Browser-only field checks. Sends and saves nothing, clears both passwords after each check and never creates an account. |
| Hosted review lead forms | Validates fictional test entries and returns a test response. It saves nothing and sends nothing to YSV. |
| Downloaded local build | Validates and stores a private SQLite receipt by default. It does not email or deliver the enquiry to YSV. |
| Configured webhook mode | Sends validated data to an approved HTTPS receiver and records acceptance/failure privately. A 2xx response means receiver acceptance under the current contract. |

The server validates fields, checks the origin, bounds payload size, uses a honeypot, applies process-local rate controls and handles duplicate request references. A webhook timeout or rejected response must not appear as successful delivery. There is no automatic background delivery worker, CRM dashboard or email-subscription system installed.

Before live collection, verify receiver routing, idempotency, permissions, failure/retry behaviour, notification and operator ownership. Separately prove any activated subscription and unsubscribe process in the email provider. Protect the private data directory, define retention/deletion and test backup restoration. A private file permission is not encryption or a complete operational privacy programme.

## 12. SEO, performance and measurement

Every reachable content page has a descriptive title, description, canonical URL, social metadata and server-rendered content. Known inner pages also expose visible breadcrumbs and matching BreadcrumbList structured data. The signup preview remains noindex even when the production indexing switch is enabled. The event identity should supply the visible facts and structured data from the same record. [Google’s Event guidance](https://developers.google.com/search/docs/appearance/structured-data/event) supports date-only values when a start time is unannounced. Do not invent midnight, precise prices or availability to fill schema fields.

Keep one stable URL per event edition. Preserve accurate past, postponed and cancelled identity. Include only appropriate canonical routes in the sitemap. Resource articles are useful editorial pages; internal filtering must not create a large set of thin indexable URLs. Structured data eligibility does not guarantee a rich result or ranking.

The preview remains non-indexable, and the hosted review retains restricted access. The local source defaults to `PUBLIC_SITE_LIVE=false`. [Google’s noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing) explains that a crawler must access a page to observe its noindex directive; a robots block is not a reliable removal mechanism or access control. Production indexing must be enabled deliberately on the approved host.

### Migration and commercial routing

Inventory legacy URLs, their purpose and the best equivalent destination. Preserve useful old pages or create direct permanent redirects to relevant replacements. Do not redirect every historical event to the homepage. Check trailing-slash and www/non-www behaviour, genuine 404 responses, chains and loops.

The existing startup registration application shares the youngstartup.com domain and `/events/` namespace. Replacing that host without preserving its routes, assets and APIs could break checkout. Before cutover, retain or proxy the required application paths, or use a separately verified destination. The `account.youngstartup.com` presentation portal also needs a complete event-selection and receipt test. This release preserves the handoffs but does not certify those external journeys.

### Performance goals

Use the [Core Web Vitals](https://web.dev/articles/vitals) field targets at the 75th percentile: LCP at or below 2.5 seconds, INP at or below 200 milliseconds and CLS at or below 0.1. Check mobile and desktop separately. These are targets; no field results or measured uplift are claimed for this rebuild.

Keep dimensions on images, serve suitable sizes, defer below-fold media, avoid unnecessary JavaScript and third-party tags, and keep the hero readable before optional media loads. Establish final media budgets after the new assets are supplied. Build output size alone does not establish user-perceived performance.

### Conversion measurement plan

| Signal | Meaning and source |
| --- | --- |
| Landing session | An analytics-defined visit beginning on a landing page, subject to consent and attribution limits |
| Startup registration click | Handoff from YSV content to the official checkout; not a purchase |
| Presentation application click | Handoff to the official portal; not a submitted or accepted application |
| Completed application | Confirmed record from the application service, deduplicated by its trusted reference |
| Paid order | Confirmed transaction from the ticketing/payment system, with refunds/cancellations treated correctly |
| Qualified enquiry | Received investor/partner record classified by the responsible operations team |

Do not equate an ad platform’s landing-page views with analytics sessions. Keep personal data out of event payloads. Connect outcome reporting only after consent, receiver and transaction semantics are settled. Compare campaigns, devices and event phase consistently. Candidate experiments include testimony placement, attendance/presentation wording and pass-comparison clarity; retain a baseline and do not claim improvement before measurement.

## 13. Technical delivery and local operation

The source uses Astro 7.4.14, TypeScript and the standalone Node adapter 11.1.15, with the existing lockfile. The local runtime requires Node 24 or newer. These are the delivered dependency versions, not a claim that they are the newest possible versions. No additional frontend framework or CMS is required to edit ordinary content.

Extract the downloaded source package, move `ysv-website` to the intended folder and run its supplied launcher. On macOS, the README gives `bash Start-YSV.command` from the project directory; Windows has `Start-YSV.cmd`. The launcher installs dependencies on the first run, binds to loopback and checks readiness. The launchers were supplied for those operating systems; execution verification has been on Linux.

The standard development checks are `npm run check`, `npm test`, `npm run build` and `npm run audit:routes`. The route audit invokes the built handler in-process and prevents external requests and listening servers. The hosted review uses a separate export/Worker adapter with test-only forms. It is a review deployment, not a substitute for configuring the standalone production runtime.

Keep secrets in private environment configuration. Exclude `.env`, local databases, installed dependencies and generated build output from the source download. Public content, tests, documentation, lockfile, scripts and media are included. The canonical origin in application data and Astro configuration must agree when production hosting is chosen.

The response layer includes no-sniff, referrer, framing and permissions controls, preview indexing controls and a reviewed content-security policy. Validate the actual deployed headers and any future embeds in their real environment. Process-local rate limiting and local SQLite storage need an explicit scaling/storage plan before a multi-instance production launch.

## 14. Implementation sequence and release work

| Step | Deliverable and present state | Completion requirement |
| --- | --- | --- |
| 1. Consolidate decisions | This master specification and the preserved audit | Latest user decisions take precedence; unresolved evidence is explicit |
| 2. Establish the design/navigation | Implemented dark templates, top summit strip, YSV navigation and eight event sections | Verify representative mobile, keyboard, zoom and focus tasks |
| 3. Migrate verified content | Implemented founder copy, source-qualified people/sectors, past keynotes and selected archive | Keep source/edition scope; reconcile the remaining export |
| 4. Create reusable proof | Implemented 13-record testimonial catalogue and contextual selections | Validate attribution, summary/quote format, filters and optional media |
| 5. Structure current event detail | Implemented agenda/people/partner/venue data and renderers | Populate approved current records; test real schedule and commercial changes |
| 6. Retain media and document insertion | Existing assets preserved; optional local media fields/instructions | Add final approved files, captions, alternatives and dimensions |
| 7. Verify source and review | Automated diagnostics, tests, build, route and review checks recorded below | Resolve any failing candidate check; publish the matching source/build |
| 8. Connect operations | Integration pending | Verify ticketing/application handoffs, lead receiver, subscriptions, privacy and support ownership |
| 9. Complete manual acceptance | Manual verification pending | Exercise complete founder/investor/partner tasks, assistive technology and consent states |
| 10. Cut over and monitor | Production cutover pending | Preserve legacy services, enable correct indexing, record rollback and monitor real outcomes |

The roles needed for production are content/event operations, ticketing, application support, partnerships/investor operations, email/CRM, privacy, engineering/hosting and accessibility/QA. These are responsibilities to assign, not invented named commitments or deadlines.

## 15. Verification record for this release

| Check | Result and scope |
| --- | --- |
| Astro and TypeScript diagnostics | 85 files checked; zero errors, warnings or hints |
| Automated tests | 48 passed, covering forms, lifecycle and action retirement, testimonials, event isolation, profile provenance, signup validation and credential-serialization boundaries |
| Standalone production build | Passed with the delivered lockfile and Node runtime |
| Built-handler route audit | 40 content pages, 41 internal destinations, 171 anchors, 26 referenced assets, 12 lead forms and 84 handler requests passed |
| Hosted review build/check | 40 content pages, 29 packaged assets and 94 in-process requests passed; lead forms remain validation-only and signup remains browser-only |
| Script policy integrity | 102 inline scripts and their content-security-policy hashes verified during export |
| Content structure | Validated 26 investor profiles with 26 sourced company destinations and 20 sourced biographical summaries, alongside 13 testimonial records, seven historical keynotes and nine legacy links |
| Media preservation | All 16 files in the public asset directory matched the prior source; no added, changed or removed media |

The in-process route/export checks made no external network requests and opened no listening server. The route audit removed its fictional form fixtures. It was corrected to inspect CSS URLs only in CSS contexts, avoiding a false asset report from JavaScript’s URL constructor; caption tracks and query-linked local destinations are included in its reference checks.

Automated verification cannot establish the final rendered experience. Complete mobile interaction, screen-reader output, keyboard traversal, 400% reflow, text spacing, rendered contrast and external transaction journeys remain to be exercised on the final build. Earlier selected desktop/consent observations are documented in the project QA history and are not promoted to fresh coverage of every changed page.

The hosted review’s form success says that the test passed without saving or sending. The local package’s success describes its private local receipt. Neither should be presented to reviewers as a completed YSV enquiry or email subscription.

## 16. The material needed to finish production content

The remaining input is concrete: the approved current agenda, confirmed participant roster, partner roster/prospectus, venue operations, application and checkout terms, production privacy/retention contacts, exact legacy route inventory and final media. The reusable layouts and editing structures are already in place for those records.

Steve can add pictures and videos locally without changing the overall design. Populate verified facts, run the relevant checks, and inspect the affected pages. Keep the operational gaps visible until they are actually closed; do not remove a truthful limitation merely to make the review appear production-ready.

Maintain this document with `docs/DESIGN-PASS-01.md`, `docs/EXPERIENCE-ENHANCEMENTS.md`, `docs/EDITING.md`, `docs/EVENT-DATA.md`, `docs/TESTIMONIALS.md`, `docs/ORGANISATION-CONTENT.md`, `docs/OFFER-SNAPSHOT.md`, `docs/LAUNCH.md` and `docs/QA.md`. The source files contain the complete current page copy and implementation. The document records why that structure exists, what can be edited and what evidence is still required before production release.


## 17. Current-event marketing, signup and VC profiles

### A defined path for the summit being marketed

The homepage’s main event action leads to Venture Summit West 2027. The summit strip stays above the YSV navigation, and the desktop Summits disclosure exposes the current edition’s startup, investor, programme, venue, pass and application routes. The mobile menu supplies the same event shortcuts. Breadcrumbs help visitors understand where they are and return to the summit.

| Intent | Path | Meaning of the final action |
| --- | --- | --- |
| Attend as a startup | Home or campaign link, West overview, investor/programme context, startup passes, official registration | A checkout handoff; purchase requires confirmation from the ticketing system |
| Present a startup | West overview or startup page, West application guide, official signup/account portal, company profile, available event application | Account creation and application are completed by the existing portal; selection remains a later decision |
| Participate as an investor | Investor page, current-event context, programme and participation enquiry | An enquiry or category-specific registration; startup prices do not define investor access |
| Market services to the community | Partner page, current-event partnership context, sponsorship enquiry | A request to discuss audience, format and deliverables; it does not purchase a package |

The new application pages are `/events/vsw27/apply/` and `/events/nyvs26/apply/`. The New York page preserves its closed state and account-support route. Upcoming status alone does not establish an open application window: the West guide tells users to select the event if its applications are available in the portal. The real signup URL is not treated as a way to preselect an event automatically.

Use the West overview as the landing destination for general event campaigns. More specific campaigns may link directly to the startup or pass page when their message matches that destination. CTA markers provide a later analytics integration point; no analytics provider or conversion tracking was activated. Measurement should distinguish a landing visit, route choice, registration handoff, account creation, submitted application and paid order. Compare results against an actual baseline before claiming a conversion improvement.

### Account design and production integration

The recovered official [account portal](https://account.youngstartup.com/) presents first name, last name, email, company stage, password and confirm password as required, plus an optional referral field. Its progression is account creation, company profile and presentation application. Direct retrieval of the requested signup URL yielded an unreadable application shell and a plain HTTP request was refused. The indexed form supplies the field evidence; this is not a completed registration audit.

The rebuilt `/signup/` page applies the dark design, visible labels, appropriate autocomplete tokens, password visibility controls, linked errors and a responsive composition. Company-stage and referral option lists could not be recovered; the preview uses explicitly labelled text-entry controls instead of inventing choices. The password check follows the published length and character-class guidance without claiming to replicate the portal’s server validation.

This is a design preview. Inputs have no submission names, the submit control starts disabled, and the cancelling handler is attached before enabling interaction. Both password fields are cleared after every check. No credentials enter the lead receiver, SQLite, browser storage or an external request. The result says that no account was created. Separate links open the real account portal and signup service.

Before making this page the production account experience, obtain the actual stage/referral values, account-service contract, approved policy links and response states. Integrate and test account creation, existing-account handling, verification, authentication and recovery through the chosen account system. Do not turn local validation into a fabricated success page or reuse the lead-enquiry endpoint for passwords.

### VC card content and local media

Every reusable investor card supports a portrait, name, published role, company name and local company logo. Activating its profile button opens a native dialog with biographical text or an honest published-profile summary, source context and the verified company website. Escape, focus containment, focus return and a visible close control are implemented; an inline disclosure retains the content without JavaScript. Manual interaction checks remain part of acceptance.

The implementation preserves six New York profiles and 20 West recent-summit records. All 26 have sourced company destinations, and 20 have sourced biographical summaries. The remaining six show an honest published-profile summary. Biographies and company links are maintained separately from the original event affiliation. Where those sources differ, the copy keeps their scopes explicit. An extended biography is never invented from a person’s job title. The historical collection remains distinct from the separate current-edition confirmation dataset.

To add assets locally, place approved files under `public/images/` or `public/assets/`, then update that person’s entry in `src/data/investor-profile-details.json`. The `image` and `companyLogo` fields each accept a local path, alternative text and intrinsic width/height. Keep biographical and company-link source URLs and review dates beside the text. Run the build and route audit so a missing file or invalid profile is caught before release. The full field contract and competitor rationale are also recorded in `docs/EXPERIENCE-ENHANCEMENTS.md`.
