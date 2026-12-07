# Editing content and maintaining evidence

The current website uses content stored in this repository. There is no CMS backend or authenticated editor interface. Content edits are code/data changes reviewed in the local preview, checked, built and released through the project’s deployment process. [LAUNCH.md](LAUNCH.md) explains the operating gates; this guide explains where to edit and what relationships to preserve.

## Content map

| Content or behavior | File/location | What to update together |
|---|---|---|
| Brand, public origin, navigation, summit records, featured-event selection and shared FAQs | `src/data/site.ts` | `astro.config.mjs` when the public origin changes; direct event references elsewhere in pages |
| Photos, official wordmark and six historical investor records | `src/data/verified-assets.json` | Actual files in `public/images/`, visible captions/alt text and [CONTENT-SOURCES.md](CONTENT-SOURCES.md) |
| Homepage | `src/pages/index.astro` | Shared event data, historical-proof context, CTA destinations and image dimensions |
| Startup participation and presentation entry | `src/pages/startups/` | The named event, official application portal, eligibility/cost guidance and update intent |
| Investor, partner, contact, media, company, FAQ, alumni and testimonial pages | Matching directories under `src/pages/` | Source/edition context, relevant form kind, any default event and support destinations |
| Resource guides | `src/data/resources.ts`, `src/pages/resources/index.astro`, `src/pages/resources/[slug].astro` | Guide slug, publisher approval, publication/review date, related actions and article metadata |
| Shared testimonials | `src/data/testimonials.json`, `src/components/Testimonials.astro` | Excerpt versus summary, publication collection versus actual experience, placements and optional local media; see [TESTIMONIALS.md](TESTIMONIALS.md) |
| Agenda, current participants, partners and venue operations | `src/data/event-content.ts` | Exact edition, publication/source fields, confirmed participation, local assets and current commercial evidence; see [EVENT-DATA.md](EVENT-DATA.md) |
| Past keynotes and original archive links | `src/data/organisation-history.ts` | Historical scope, original URL preservation and verified names/associations; see [ORGANISATION-CONTENT.md](ORGANISATION-CONTENT.md) |
| Event routes | Corresponding templates under `src/pages/events/` | Summit IDs, source URLs, independent availability, historical context, internal links and route audit |
| Header, footer, shared calls to action and event navigation | `src/components/Header.astro`, `Footer.astro`, `CTA.astro`, `EventNav.astro` | Dynamic event fallback, navigation destinations, cookie settings and accessible labels |
| Form fields and labels | `src/components/LeadForm.astro` | Server validation, receiver contract, field errors and privacy notice |
| Form validation, kinds, event IDs, intents and delivery | `src/lib/leads.ts`, `src/pages/api/leads.ts` | Client form handling in `src/scripts/forms.ts`, configured receiver and privacy notice |
| Consent choices and duration | `src/scripts/consent.ts`, `src/components/Consent.astro` | `/cookies/` and `/privacy/`, consent version, future provider loading and actual network checks |
| Titles, descriptions, canonicals and shared structured data | `src/layouts/BaseLayout.astro` and each page’s layout props | Production origin, real social image files, indexing state and visible claims |
| Shared visual styling | `src/styles/global.css` and component styles | Dark surfaces, contrast, focus visibility, small-screen layout and reduced-motion behavior |

Use `rg` to locate related fields and direct references before editing. For example:

```sh
rg -n 'vsw27|nyvs26' src
rg -n '2027-05-18|May 18|Computer History Museum' src
rg -n 'PUBLIC_SITE_LIVE|YSV_FORM_MODE|YSV_DATA_DIR' src .env.example
```

Repository ignore rules must exclude the private root `data/` storage directory without excluding `src/data/`. Confirm the content modules and asset manifest are included in the versioned deliverable.

## Add or update a summit

Start with the `Summit` record in `src/data/site.ts`. Keep one stable ID per edition, such as `vsw27` or `nyvs26`. Do not rename an old edition to create a new one, and do not overwrite an archive’s people, venue or terms with the next event’s information.

Keep the visible date label, ISO start/end dates, year, timezone, city, venue, address and source consistent. The verified records currently describe Venture Summit West on **18–19 May 2027** at the **Computer History Museum in Mountain View**, and New York Venture Summit on **18–19 November 2026** at the **Javits Center**. The latter is a past edition as of the content review. Verify again when making changes; a source link alone does not make a new value approved.

The featured-event selection uses upcoming eligibility and priority, with date ordering as a tie-break. Set priority deliberately rather than moving records into array positions. Exercise the no-upcoming-event case after a change. Check event-timezone boundaries and long-running-server behavior; an event should not stay promoted because a server module was loaded before its end date.

Event status, ticket availability, application availability and individual offer expiry are separate facts. The current summit record is not a complete commercial availability system. Review the registration and application routes independently; an upcoming event does not by itself establish that either journey is open. Preserve a truthful closed or updates state when details are unavailable.

Search for direct uses of the event ID and date after updating the central record. Some editorial pages and form options contain explicit event references. In particular, update all of these when a new event should accept enquiries:

1. The summit record and the relevant event routes.
2. `EVENT_IDS` and related validation in `src/lib/leads.ts`.
3. The event option list and any defaults in `src/components/LeadForm.astro`.
4. Page-specific form defaults, application guidance, FAQs, media facts and support links.
5. The receiver’s event/intent routing and the documented source evidence.

A content edit does not create a new checkout, application or email destination. Verify the handoff separately before enabling its CTA.

## Keep the taxonomies separate

Startup sectors, startup stage and investor organization type are different dimensions. The sector list may contain software/AI, fintech, climate technology, medtech, digital health, life sciences and hardware/deep technology. A seed-stage company is a stage, not an eighth industry. Do not use a stage label as a sector filter.

The investor enquiry taxonomy includes venture capital, corporate venture, angels, family offices, private equity and another-investor option. These choices describe the requester; they are not proof that an investor category or a particular firm is confirmed for an event. Keep the human-readable options in `LeadForm.astro` and accepted values in `INVESTOR_TYPES` aligned. Do not require an organization name from an individual angel unless the operational requirements actually change.

## Maintain historical investor proof

`historicalParticipants` in `verified-assets.json` contains six people from the official NYVS26 published roster. Each record includes the name, firm and role as published for that edition, its event label, local image, official source and supporting record ID.

The current display label is **“Listed for New York Venture Summit 2026.”** It establishes a published historical listing, not independently verified attendance. Keep that context visible wherever the records appear, including the homepage and an upcoming-event directory that uses them for background. Do not relabel them as confirmed for Venture Summit West 2027.

To add a person, obtain the official edition-specific record, verify the spelling and historical role/firm, record the source URL and review date, and obtain the appropriate publication approval. Keep a stable person identity separate from an edition’s participation state if the model is expanded. A present-day profile does not silently replace the title used at an earlier summit.

The `image` string and `imageMeta.src` should point to the same local asset. Keep image dimensions, alt text and original source URL accurate. The provided 220-pixel portraits are official circular composites with firm badges. Do not enlarge them into large portraits, extract the badge as a new sponsor claim or infer current endorsement from the image.

## Replace or add images

Use authentic, authorized YSV photography and brand files. Save optimized deliverables under `public/images/` and record their public URL as `/images/filename.webp`. Keep a safe filename and avoid spaces. The image manifest records the original source, dimensions, transformation and a hash; update those fields when changing the file.

The current photographs are general event scenes. Their exact photographed edition/year is unknown. Use **“Scenes from YSV events.”** or another accurate general caption. Do not assign a capture year from an asset bundle’s event folder. Alt text should describe what is visible; do not identify an unnamed attendee as an investor or founder without evidence.

Resize photographs proportionally, generally no wider than 1800 pixels for a hero, and do not enlarge small sources. Retain sufficient quality for the actual rendered size. Keep the image’s intrinsic width/height correct in both the manifest and the component using it to reduce layout movement. Some page markup supplies dimensions directly, so replacing a file alone does not update every rendered attribute.

The current header/footer wordmark at `/images/ysv-wordmark.webp` is derived from YSV’s actual logo. The original full image is `/images/ysv-logo512.png`. Keep the logo’s proportions, white/red artwork and readable contrast. Do not replace it with an invented mark or a typed imitation when the authentic file is available.

After an asset change, open the image at its actual size and inspect the page on a small screen. Check crop, face placement, overlaid text contrast, file size, alt text and source attribution. Decorative repeated images may need empty alt text; meaningful content images need a useful description.

## Edit prices, access and deadlines

Use [OFFER-SNAPSHOT.md](OFFER-SNAPSHOT.md) as a dated source record, not as an evergreen price feed. It documents the published startup Silver, Gold and Platinum Package offers checked on 7 December 2026. The official checkout remains the transaction authority.

Recheck prices, currency, quantity, fees, eligibility, access, refund/transfer terms and expiry before changing commercial copy. Only Platinum explicitly includes three attendees in the inspected offer. Text extraction of the old ticket cards exposed a hidden three-ticket label on the other options; do not repeat that error.

Do not derive a payable total from a raw fee field or reuse a prior edition’s promo code. Do not create a countdown without the actual sales cutoff and timezone. The source’s encoded pricing offsets differ from the event timezone, so guessing Pacific Time would introduce an unsupported claim.

Registration clicks, application handoffs, received enquiries, accepted applications, subscriptions and paid orders are different outcomes. Preserve those distinctions in CTA text, confirmation messages and reporting.

## Forms and communication permissions

Edit visible labels and accepted values together. Client validation improves feedback, but `validateLead` in `src/lib/leads.ts` controls what the server accepts. If a field or intent changes, update the server, client error behavior, receiver schema and privacy notice, then test success and failure.

`contact`, `sponsor`, `investor`, `updates` and `newsletter` are the current form kinds. Event update intent is separate from general newsletter permission. A contact request does not require optional marketing consent. Subscription requests require their own requested-communications permission. Keep those checkboxes unselected by default and do not turn cookie consent into email permission.

The local form mode deliberately says that submissions remain on the preview server. Do not change its message to “sent” or “subscribed.” Webhook mode reports receiver acceptance only; active email subscription and operational notification still belong to the connected provider. See [LAUNCH.md](LAUNCH.md) for the receiver contract and release checks.

Never paste credentials, real lead records, private pitch material or payment details into repository content. The form is not a confidential deck upload mechanism, and the public image directory is not private storage.

## Copy, resources, testimonials and metadata

Keep the startup audience first. Preserve the approved phrases where they fit: **“Accelerate Your Capital Raise.”**, **“Get Noticed | Get Funded | Grow Faster.”** and **“Where Innovation Meets Capital”**. Use literal, descriptive headings. Do not add decorative eyebrow labels above headings. Maintain the dark default, restrained red accent and authentic event imagery.

Keep attendance and presentation routes distinct. Investors and partners have clear supporting participation routes. A partner benefits statement must match the actual agreement; a logo alone does not establish sponsorship, stage access, attendee-list access or endorsement.

Publish resources only when useful content exists, with an identifiable content owner, review date and relevant next step. Keep general preparation advice separate from an event’s actual application requirements. Do not invent editorial authorship, event services or qualification rules to fill a template.

Testimonials and alumni references must retain the source collection and any uncertainty about the attendance year. A collection published under a 2025 URL may contain accounts from different editions. Verify quotation wording, attribution, permission and context; do not turn an attendee’s fundraising story into a causal or guaranteed outcome claim.

Every page’s title and description must describe its visible content. Review canonical URLs and structured data when routes or event details change. Historical investor cards must not appear as current performers or confirmed participants in event schema. Offer schema needs verified currency, availability and offer terms. Social image paths must resolve to actual files. Do not add ratings, fabricated totals, organizations or awards to structured data merely to populate fields.

## Review and release an edit

Preview the changed page and its connected journey. Check the mobile layout, headings, keyboard focus, links, image dimensions, closed/empty states and the exact form or commercial outcome affected by the edit. Run the applicable repository checks and build. Broaden testing when a concrete change affects another journey, not merely to accumulate checks.

Record the source and decision for factual changes, then have the responsible content or operations owner review commercial, policy and participation changes. Production release remains subject to [LAUNCH.md](LAUNCH.md). A successful local edit or build does not deploy the site or verify external integrations.


## Summit details in the navigation

The summit strip is the first row of the header, above the youngStartup Ventures logo and global navigation. It uses the same selected upcoming summit as the ticket button. It shows the event wordmark, year, dates, venue and compact location. On small screens it retains the mark, dates and compact location; the full venue and city remain inside the mobile navigation dialog.

Edit the summit record in `src/data/site.ts`: `name`, `dates`, `venue`, `city` and the optional `navigationLocation` field. The compact location currently reads “Silicon Valley, CA”, matching the official event's regional wording. The link is derived from the event `id`; the ticket button goes to that event's registration page. Keep `startDate`, `endDate`, `timezone` and `status` accurate as well.

`SummitWordmark.astro` currently renders the published Venture / Summit / [West] naming in live text. This is a rebuild typography treatment, not a retrieved official logo file. An approved local SVG, PNG or WebP can replace it through the event's optional `logo` object: `src`, `width` and `height`. Keep the image separate from changing dates and retain the full event name for assistive technology.

Each event page also has navigation for Overview, For Startups, Investors & Speakers, Agenda, Passes, Venue & Travel, Partners and FAQs. These links wrap on desktop. On small screens, a native “Explore this summit” disclosure makes every section available without horizontal scrolling. The event navigation scrolls with the page; only the global header is sticky when the viewport has sufficient height.

`getFeaturedSummit()` chooses eligible upcoming events by promotion priority and then start date. When no eligible event remains, the header omits the summit row and shows the existing updates action. With multiple future events, set priority deliberately; the selected featured summit is not necessarily the chronologically earliest one.

Rebuild after editing source content. The Node site checks event eligibility at request time. The hosted review is a snapshot and needs re-exporting and republishing to reflect content changes or an event rollover. The header height is measured for anchor and sticky-sidebar offsets; short viewports use a scrolling header.


## Current-event path and investor-card detail

The shared summit destinations live in `src/data/navigation.ts`; event-specific application guides use `src/components/EventApplication.astro`. Main ticket and application actions are selected from `src/data/site.ts` and retire when the featured event ends. Keep the eight navigation sections distinct from the additional `/apply/` route.

Edit optional VC detail in `src/data/investor-profile-details.json`, using the existing stable person IDs. Place a fresh approved portrait or company logo under `public/images/` or `public/assets/`, then set `image` or `companyLogo` to an object with `src`, `alt`, `width` and `height`. Paths start with `/images/` or `/assets/`; do not prefix them with `public/`. Null media uses the neutral fallback. Existing historical New York images are inherited from `verified-assets.json` until replaced with an approved local asset.

Set `biography` to `{ "text": "Approved summary", "source": { "url": "https://the-primary-source.example/", "checkedOn": "YYYY-MM-DD" } }` only after verifying the source. Set `companyWebsite` to `{ "url": "https://verified-company.example/", "label": null, "source": { "url": "https://the-primary-source.example/", "checkedOn": "YYYY-MM-DD" } }`. These are editing examples, not real publishable records. Keep both fields null when unverified. Never update the historical YSV affiliation just to match a current biography; label any difference explicitly.

The signup preview uses `src/pages/signup/index.astro` and `src/scripts/signup-preview.ts`. Its text-entry stage/referral controls await the actual live option list. It has no account backend and must never use the lead-form API. Keep `/signup/` outside `indexableRoutes` until its purpose and production account architecture are deliberately changed. All event and account integration details are documented in `docs/EXPERIENCE-ENHANCEMENTS.md`.
