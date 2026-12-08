# Testimonials: content, placement and local media

## What is implemented

One versioned collection at `src/data/testimonials.json` supplies the public directory and contextual blocks. The first release contains **13 distinct attributed accounts**: nine published on the [Venture Summit West 2027 overview](https://www.youngstartup.com/events/vsw27/) and four selected from the [New York Venture Summit 2025 testimonial collection](https://www.youngstartup.com/events/nyvs25/testimonials). These sources were checked on 7 December 2026.

Six records contain short exact excerpts. Seven contain original editorial summaries, visibly identified as summaries and rendered without quotation marks or blockquote semantics. Combined exact excerpts stay within 25 words per source page. The selection includes direct recommendations from Stephen McKay and Mary Lincoln Campbell; no recommendation service or rating is implied.

This is a local content feed, not a live scraper or connected CMS. Content is rendered into HTML, so all published accounts and original source links remain available when JavaScript is unavailable. JavaScript progressively adds labelled search and audience, topic and publication-collection filters, a polite result count, reset and an empty state. Filters classify relevance, not the author's current occupation.

## Truthful attribution

The user's instruction authorises reusing existing published YSV content for this YSV rebuild. Seed records therefore use `reuseBasis: "existing-ysv-publication"`. Their `permissionRecord` is **null**: the rebuild has no newly collected consent form or signed permission evidence to claim. No headshots, job titles, star ratings or new outcomes were added.

`sourcePageEventId` records where the account is published. It must never populate `experienceEventId` or `experienceDate` automatically. All 13 original experience editions and dates remain null. A West 2027 publication does not turn an older account into a West 2027 result, an upcoming attendee endorsement or a confirmed investor meeting. Dave Kirkpatrick's longer historical account refers to a New York summit; its edition remains unverified and the directory states this context.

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

The homepage defaults to Stephen McKay, Scott Larson and Chenoa Farnsworth. The West overview defaults to Stephen McKay, Chenoa Farnsworth and Dennis Kambeitz. Selection follows `featuredPriority`, permitted placement and publication state, rather than duplicating quotations inside page templates.

## Add or update an account

1. Match the person and account against existing IDs. Carousel duplicates are one account. Preserve a stable `personId` and distinct account `id`.
2. Check the source's name, company, wording and immediate attribution together. Do not attach text to a person by proximity in a truncated snippet.
3. Add or verify the source collection URL and check date. Keep actual experience edition/date null unless independently established.
4. Choose `text.kind: "excerpt"` for exact source words or `"summary"` for a concise original paraphrase. A summary must describe the account without pretending to be the author's exact words. Keep source excerpts within the applicable usage allowance.
5. Select editorial `audiences`, `themes` and `allowedPlacements`. Assign a `featuredPriority` number; smaller numbers come first. These fields control relevance, not current roles.
6. Set `status: "draft"` while preparing the record. The same required attribution fields apply to drafts so the collection remains structurally valid. Only `published` entries appear. Set `retired` to remove an account from every public placement while retaining provenance.
7. For a newly collected account use `reuseBasis: "organiser-approved-submission"` and a private internal `permissionRecord` reference before publishing. Keep personal email addresses and permission documents outside the public JSON. Record permission scope, media usage, known summit context and withdrawal process in the editorial system.
8. Record `reviewedAt` and `sourceCheckedAt`; run `node --test tests/testimonials.test.ts`, then the project's normal `npm run check` and `npm run build` gates. Confirm the source links and the final display attribution before release.

`src/lib/testimonials.ts` validates the collection when it is consumed. Duplicate IDs, blank attribution or text, unknown source collections, impossible dates, invalid placement tags and unsafe media paths stop validation. Filtering helpers are shared with the browser script and tested independently. Runtime schema validation does not prove factual accuracy or permission; an editor must still review the underlying evidence.

## Add local photographs or videos later

No existing asset was changed. Every seed has `media.portrait: null` and `media.video: null`, so the current layout has no missing-photo blocks or broken video controls. Leave these fields null until you have the approved asset; do not invent remote URLs.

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

The examples do not assert that those files exist. `poster` can remain null. Supported video formats are MP4 and WebM; caption tracks use WebVTT. Paths must be root-relative public assets, with no external URL, query string or traversal. Video rendering uses native controls, `preload="none"`, no autoplay and a visible transcript disclosure. No third-party video player or additional tracking is introduced.

Caption and transcript presence is enforced, but their accuracy needs human review. Check keyboard playback, speech/music/speaker identification, caption synchronisation and whether meaningful visual information needs audio description. Asset existence, actual dimensions, decoding and caption quality still need verification after you add files. Keep the written account usable if video playback fails. Avoid recording private information in captions or transcripts.

## Editorial operations and later CMS

The existing contact enquiry route remains the “Share your experience” handoff. It does not automatically publish testimonials, prove consent or subscribe the sender to marketing. A future CMS can expose this same schema, but publication should still require editorial approval, safe media, permission where applicable and a known owner for corrections/withdrawals. Do not scrape the old website on each page request.

Testimonial visibility and progression to participation, application and registration can be measured through the site's consent-aware analytics plan after integration. No conversion uplift is claimed by this implementation. Do not publish Review or AggregateRating structured data for these personal accounts; there are no verified star ratings or rating totals.

## Verification boundary

The focused automated suite checks record provenance structure, seed count, excerpt allowance, publication/placement selection, combined filters and local-media rules. Manual screen-reader, browser, caption-quality and local-asset review remain release checks. The implementation does not certify WCAG conformance by itself.


## Homepage placement and future providers — 9 December 2026

The homepage block is placed immediately after Why attend, with the heading “What founders and investors say.” It still selects the same three sourced records and keeps summary/excerpt distinctions. The full directory and its richer context remain at /testimonials/.

`Testimonials.astro` accepts an optional `feed?: unknown` prop. It always passes that input through `validateTestimonialFeed`, and defaults to the existing local collection when omitted. This is a seam for a server-loaded feed from the organiser's testimonial application or CMS. It does not fetch a remote service and does not loosen provenance, permission or media validation.

Trustpilot and other native review-provider records must not be forced into YSV's testimonial schema by inventing organisations or event affiliations. The separate contract and explicitly disabled provider configuration are in `src/lib/testimonial-integrations.ts`; activation requirements are recorded in [TESTIMONIAL-INTEGRATIONS.md](TESTIMONIAL-INTEGRATIONS.md). No Trustpilot connection, score, review count, widget, API key or background sync is active in this preview.
