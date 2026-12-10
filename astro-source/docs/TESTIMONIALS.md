# Testimonials: content, placement and local media

## What is implemented

One versioned collection at `src/data/testimonials.json` supplies the public directory and contextual blocks. It now contains **20 stories**: the 13 original attributed accounts, three added YSV accounts, three supplied LinkedIn accounts and one supplied organiser video with a clearly labelled illustrative profile. Eight YSV accounts are published on the [Venture Summit West 2027 overview](https://www.youngstartup.com/events/vsw27/) and eight are selected from the [New York Venture Summit 2025 testimonial collection](https://www.youngstartup.com/events/nyvs25/testimonials). The three additions are Cora Leibig, Daniel Ellis and Samantha Scott; their original source associations are recorded in [the expansion provenance](sources/testimonial-expansion-2026-12-09.json). The latest wording and attribution are recorded in [the verbatim-source check](sources/testimonial-verbatim-2026-12-09.json), which supersedes those earlier editorial summaries.

The current collection contains **19 direct excerpts and one nonpersonal video-template summary**. The user requested the original speakers’ words from the existing YSV site. Each restored account is checked against the named source record, with the original text, selected text and hash recorded in [the verbatim-source check](sources/testimonial-verbatim-2026-12-09.json). LinkedIn excerpts retain their separate source links and concise quotation lengths. Dan Burstein’s exact 380-character testimonial supplied in chat remains unchanged; see [the supplied-text provenance](sources/dan-burstein-user-supplied-quote.json). No third-person summary is presented as a speaker’s quotation.

This is a local content feed, not a live scraper or connected CMS. Accounts are rendered into HTML; social and video cards open local dialogs when JavaScript is available. Ordinary text accounts remain fully readable without JavaScript. Ordinary text cards are noninteractive articles. JavaScript progressively adds labelled search and audience, topic and publication-collection filters, a polite result count, reset and an empty state. Filters classify relevance, not the author's current occupation.

## Truthful attribution

The user's instruction authorises reusing existing published YSV content for this YSV rebuild. Most original records retain `reuseBasis: "existing-ysv-publication"` and a null `permissionRecord`. Dan's updated record uses `organiser-approved-submission` with a truthful reference to the exact text the user supplied in chat; this records the supplied text and its authorized use, not a separate legal release. The initial seed import added no headshots, job titles, star ratings or new outcomes. Later portrait additions require a documented name-to-image source match and a verified local file; they do not establish a new role or event attendance.

`sourcePageEventId` records where the account is published. It must never populate `experienceEventId` or `experienceDate` automatically. All 16 accounts curated from YSV pages retain null experience editions and dates. A West 2027 publication does not turn an older account into a West 2027 result, an upcoming attendee endorsement or a confirmed investor meeting. Dave Kirkpatrick's longer historical account refers to a New York summit; its edition remains unverified.

Names and organisations remain as published, including “Millenium Technology.” No current job or affiliation is inferred. Any later correction needs an attributable source or organiser-approved record. Published accounts give personal context; they do not establish typical fundraising results.

## Component contract

```astro
---
import Testimonials from '../components/Testimonials.astro';
---
<Testimonials placement="home" limit={3} />
<Testimonials
  placement="event-overview"
  collection={event.id}
  id="testimonials"
  limit={3}
  title="Experiences from the Venture Summit community"
/>
```

Use one instance per page, or provide distinct `id` values for multiple instances. Supported placements are `home`, `event-overview`, `startups`, `investors`, `partners` and `alumni`. `collection` filters **publication** collection; it does not claim attendance at that edition. Unknown collections or placements without eligible evidence render no section. The partners placement intentionally has no seed records: founder or investor praise is not relabelled as sponsor evidence.

The dedicated `/testimonials/` route uses `<Testimonials directory />` and imports `src/scripts/testimonials.ts`. Directory mode ignores placement and limit and renders every published record. `/testimonials/?collection=vsw27` preselects the publication filter when JavaScript is available; all accounts remain available without it. Query values not represented in the source collection options are ignored. Search data contains only public text and editorial tags; private permission references are never rendered to the client.

The homepage accepts up to 24 stories and includes all 20, prioritising accounts that speak directly to founders about investor meetings, fundraising and investment connections. Broader community accounts follow; the video example remains last at priority 1000. The video remains explicitly labelled as a sample profile; no personal endorsement is attributed to its fictional identity. The West overview defaults to Stephen McKay, Chenoa Farnsworth and Dennis Kambeitz. Selection follows `featuredPriority`, permitted placement and publication state, rather than duplicating quotations inside page templates.

Text cards display the full stored account, circular portrait or initials, name and company inside **one continuous card surface**. The 380-character reference guides editorial selection without truncating the interface. The homepage heading spans the section above the cards, with its introduction and directory link aligned left. Ordinary YSV cards are nonclickable; social and video cards open accessible dialogs on the site. LinkedIn popups show the verified local post image and exact excerpt; YouTube plays in an embedded player loaded on activation. Provider labels on cards, video play overlays and a carousel play button are absent. Popup close/navigation controls stop playback and restore focus. The slider drifts automatically at **8 pixels per second**, with hover/focus, keyboard, reduced-motion and offscreen pauses. See [TESTIMONIAL-MEDIA.md](TESTIMONIAL-MEDIA.md) for the interaction details.

## Add or update an account

1. Match the person and account against existing IDs. Carousel duplicates are one account. Preserve a stable `personId` and distinct account `id`.
2. Check the source's name, company, wording and immediate attribution together. Do not attach text to a person by proximity in a truncated snippet.
3. Add or verify the source collection URL and check date. Keep actual experience edition/date null unless independently established.
4. Use `text.kind: "excerpt"` for verified speaker wording. Preserve the speaker’s actual language and attribution; do not convert a third-person paraphrase into a first-person quote. The current YSV rebuild reuses the organiser’s existing published accounts, with source evidence in the verbatim-source check. Keep other external quotations within their applicable usage allowance. Reserve `"summary"` for clearly nonpersonal video metadata rather than published testimonial copy. A short authentic testimonial does not need padding to reach the 380-character editorial reference.
5. Select editorial `audiences`, `themes` and `allowedPlacements`. Assign a `featuredPriority` number; smaller numbers come first. These fields control relevance, not current roles.
6. Set `status: "draft"` while preparing the record. The same required attribution fields apply to drafts so the collection remains structurally valid. Only `published` entries appear. Set `retired` to remove an account from every public placement while retaining provenance.
7. For a newly collected account use `reuseBasis: "organiser-approved-submission"` and a private internal `permissionRecord` reference before publishing. Keep personal email addresses and permission documents outside the public JSON. Record permission scope, media usage, known summit context and withdrawal process in the editorial system.
8. Record `reviewedAt` and `sourceCheckedAt`; run `node --test tests/testimonials.test.ts`, then the project's normal `npm run check` and `npm run build` gates. Confirm the source links and the final display attribution before release.

`src/lib/testimonials.ts` validates the collection when it is consumed. Duplicate IDs, blank attribution or text, unknown source collections, impossible dates, invalid placement tags and unsafe media paths stop validation. Filtering helpers are shared with the browser script and tested independently. Runtime schema validation does not prove factual accuracy or permission; an editor must still review the underlying evidence.

## Add local photographs or videos later

The initial seed import left every `media.portrait` and `media.video` null. These are seed defaults, not a statement that later releases cannot contain verified portraits. Leave an individual field null until its asset is available and checked; do not invent remote URLs or add unavailable image paths. A null field renders no missing-photo block or broken video control.

For an optional portrait, put the file in `public/images/testimonials/` and update only the relevant record:

```json
{
  "portrait": {
    "src": "/images/testimonials/stephen-mckay.webp",
    "alt": "",
    "width": 400,
    "height": 400
  },
  "video": null
}
```

The filename is an example, not a bundled asset. An empty portrait alt is appropriate when the adjacent visible name supplies the same identity and the photo adds no further information. Use accurate intrinsic dimensions. Portraits load lazily and do not replace text attribution.

For an optional local video, place the approved files in `public/media/testimonials/`:

```json
{
  "portrait": null,
  "video": {
    "src": "/media/testimonials/stephen-mckay.mp4",
    "poster": "/images/testimonials/stephen-mckay-video.webp",
    "captionsSrc": "/media/testimonials/stephen-mckay.en.vtt",
    "captionLanguage": "en",
    "captionLabel": "English",
    "transcript": "The approved full transcript, including relevant visual information."
  }
}
```

The examples do not assert that those files exist. `poster` can remain null. Supported video formats are MP4 and WebM; caption tracks use WebVTT. Paths must be root-relative public assets, with no external URL, query string or traversal. The current card links directly to the local media file; it does not mount an inline player or story dialog. Caption and transcript metadata remain part of the validated content contract. External YouTube and social-post media have their separate contracts in [TESTIMONIAL-MEDIA.md](TESTIMONIAL-MEDIA.md).

Caption and transcript presence is enforced, but their accuracy needs human review. Check keyboard playback, speech/music/speaker identification, caption synchronisation and whether meaningful visual information needs audio description. Asset existence, actual dimensions, decoding and caption quality still need verification after you add files. Keep the written account usable if video playback fails. Avoid recording private information in captions or transcripts.

## Editorial operations and later CMS

The existing contact enquiry route remains the “Share your experience” handoff. It does not automatically publish testimonials, prove consent or subscribe the sender to marketing. A future CMS can expose this same schema, but publication should still require editorial approval, safe media, permission where applicable and a known owner for corrections/withdrawals. Do not scrape the old website on each page request.

Testimonial visibility and progression to participation, application and registration can be measured through the site's consent-aware analytics plan after integration. No conversion uplift is claimed by this implementation. Do not publish Review or AggregateRating structured data for these personal accounts; there are no verified star ratings or rating totals.

## Verification boundary

The focused automated suite checks record provenance structure, record count, the verified YSV wording and attribution, bounded LinkedIn excerpts, the exact user-supplied Dan text, publication/placement selection, combined filters and media rules. It also checks Dan's unchanged official portrait bytes and the featured accounts against the 380-character reference. Manual screen-reader, browser and caption-quality review remain release checks. The implementation does not certify WCAG conformance by itself.


## Homepage placement and future providers — 9 December 2026

The homepage block follows Why attend. It selects the 20 current stories described above, uses direct testimonial wording and accepts a designed initials treatment when no verified image is available. The full directory and its filters remain at /testimonials/.

`Testimonials.astro` accepts an optional `feed?: unknown` prop. It always passes that input through `validateTestimonialFeed`, and defaults to the existing local collection when omitted. This is a seam for a server-loaded feed from the organiser's testimonial application or CMS. It does not fetch a remote service and does not loosen provenance, permission or media validation.

Trustpilot and other native review-provider records must not be forced into YSV's testimonial schema by inventing organisations or event affiliations. The separate contract and explicitly disabled provider configuration are in `src/lib/testimonial-integrations.ts`; activation requirements are recorded in [TESTIMONIAL-INTEGRATIONS.md](TESTIMONIAL-INTEGRATIONS.md). No Trustpilot connection, score, review count, widget, API key or background sync is active in this preview.

## Original portrait release — historical implementation note

The following records the earlier three-portrait release. Its layout, featured count and validation totals have been superseded by the current card structure in [TESTIMONIAL-MEDIA.md](TESTIMONIAL-MEDIA.md). The original asset provenance remains valid. Dan's subsequent official Millennium portrait and the exact user-supplied text are recorded separately in [dan-burstein-user-supplied-quote.json](sources/dan-burstein-user-supplied-quote.json).

The homepage treatment places the person's portrait beside the testimonial on larger screens and above it on mobile. The layout allows a portrait up to 224 pixels on desktop and 144 pixels on mobile; other testimonial placements use a compact 88-pixel portrait above the text. Stephen McKay, Scott Larson and Chenoa Farnsworth now have local portraits. The other ten records retain null portrait fields; no placeholder or unrelated face is rendered.

Only exact excerpts receive visible opening and closing quotation marks and semantic `blockquote` markup. Editorial summaries remain visibly identified and unquoted. The person's published name and organisation stay adjacent to the text. Portrait alt text may be empty where that visible attribution supplies the same identity.

The saved official VSW27 application records associate Stephen McKay (record 52), Scott Larson (91) and Chenoa Farnsworth (51) with named portrait URLs. Those YSV image URLs returned Cloudflare 403 responses and were not bypassed. Instead, the active photographs come from separately published professional profiles: The Org's CIRQ+ profile for Stephen, University of Hawaiʻi PACE for Chenoa, and Geointelligence Indo-Pacific 2023 for Scott. The historical YSV name/company labels and YSV testimonial sources are retained; new job titles or current-event participation are not inferred from those image sources.

The local originals are Stephen 750×750 JPEG (70,478 bytes), Scott 400×400 JPEG (24,301 bytes), and Chenoa 640×427 single-frame GIF (182,451 bytes). All three were decoded and visually inspected; source bytes are unchanged and square framing is CSS only. The exporter now serves the static GIF as image/gif. Exact URLs, hashes, dimensions and identity associations are recorded in TESTIMONIAL-PORTRAIT-PROVENANCE.json. This provenance does not assert copyright-free or independently licensed status.

Stephen's homepage excerpt now uses the source sentence about meeting potential investors. VSW27 and NYVS25 retain 23 quoted words each across the collection. The three featured cards have visible opening/closing quotation marks, names and companies. Per-card source labels for exact homepage excerpts are consolidated into the existing section-level publication note; the directory retains the detailed source context, and summaries remain visibly labelled and unquoted.

Validation: all six existing testimonial tests passed after updating the initial no-media assertion for the three featured portraits. Astro check reported no errors, warnings or hints across 122 files. Astro build, in-process export and Worker build passed. Focused Worker requests verified both home routes, three quote/portrait cards, original image checksums and JPEG/GIF MIME types, all 13 directory accounts and the distinction between six excerpts and seven labelled summaries. The same checks confirmed four text-only city labels without location pins, with current-summit emphasis retained. No new browser/device visual or screen-reader acceptance check was performed.


## Directory Simplification — 10 December 2026

The organiser requested that `/testimonials/` display the testimonial cards without filters. The page now contains its page heading followed by the complete published card grid. Search, audience/topic/collection dropdowns, reset controls, counts and filter instructions are removed, along with the page-only filtering script import. The duplicate section introduction, source-review metadata and secondary advice/CTA blocks are omitted from this page so the focus remains on the cards.

`directory` still selects every published testimonial and retains the responsive directory layout. The new `cardsOnly` option suppresses duplicate section chrome while retaining an accessible region name. Shared card markup, portraits, full quotations, media dialogs, carousel scripts and media scripts are preserved. Homepage and Startups placements use their existing defaults. Directory links now point to `/testimonials/`; old collection query strings no longer hide cards.


Verification: Astro check returned zero errors, warnings or hints. The browser preview showed one page heading, all 23 published cards, zero filter controls/counts and zero hidden cards, including when opened with a legacy `?collection=nyvs25` query. Margaret Seeley's original LinkedIn post loaded inside its dialog, and the YouTube video player loaded inside the on-site video dialog. Both dialogs closed normally. The card components and carousel/media scripts are unchanged.


## Larger Directory Cards and Subtle Red Gradient — 10 December 2026

**Latest layout update:** the organiser subsequently requested four cards per row on larger screens. At 1280px and wider, the directory now uses four columns inside a maximum 1600px container. The intermediate three-column layout remains between 1100px and 1279px, with two columns at 1100px and below and one at 760px and below. Browser review at 320, 390, 768, 1024, 1440 and 1920px confirmed all 23 cards, four columns at both large widths, complete quotations and no horizontal overflow. Homepage and Startups carousel layouts are unchanged. The earlier three-column release is recorded below for chronology.

The dedicated Testimonials page uses three columns on desktop, two at 1100px and below, and one at 760px and below. This increases card width while preserving the existing typography, content-driven height and 600px minimum height. Homepage and Startups slider widths are unchanged.

Directory cards receive a decorative red glow rising from the bottom, using the site's #D70026 at low opacity over the dark-gray card background. Text and profile details render above the glow. The page-specific GSAP module gives each glow a single 2.4-second entrance as its card enters the viewport; it does not animate the text, profile or card dimensions. The CSS gradient remains visible without JavaScript, and reduced-motion preferences receive the static version. Forced-colour mode hides the decorative layer. GSAP matchMedia and Astro before-swap cleanup revert animations and remove their ScrollTriggers.

Verification: Astro check reported no errors, warnings or hints across 145 files; the Astro build, in-process export and Worker build succeeded. Browser review confirmed all 23 cards, the wider three-column desktop grid, a running then completed GSAP entrance with inline animation styles cleared, and the static gradient with scripts disabled. At 320, 390, 768, 1024 and 1920px frame widths, the document had no horizontal overflow and the quotation/profile blocks had no clipped content. The homepage keeps its 20-card slider, removes the testimonial section's Get Tickets action, retains Explore all testimonials and uses the organiser's shorter introduction: “Connect with founders, investors and corporate teams at youngStartup Venture Summits.”
