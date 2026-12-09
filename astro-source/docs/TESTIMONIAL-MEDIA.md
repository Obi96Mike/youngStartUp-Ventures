# Testimonial photos, video and social posts

The editorial feed keeps `schemaVersion: 1`. Existing records need no migration: `media.portrait` and `media.video` retain their original shapes, and `media.external` is optional. Omitting `external` or setting it to `null` preserves the existing display.

The types and validation live in `src/lib/testimonials.ts`. The collection has 17 stories: the 13 original accounts, three supplied LinkedIn stories and one supplied YouTube video used as a working preview for future individual videos. Synthetic media examples remain confined to tests.

`contentType` can be omitted or set to `testimonial` for personal or attributed company accounts. The supplied organiser footage uses `event-video` and `text.kind: 'summary'`. Its source display name identifies the event, not a testimonial speaker. Future videos of actual individuals should use their own verified identity and `contentType: 'testimonial'`.

For the working template, the user explicitly authorized an illustrative profile: **Alex Morgan, Founder & CEO, Northstar AI**. This is fictional UI content stored separately in `sampleProfile: { name, company, role }`. The card must visibly identify it as **Sample profile · Video template**. The actual source title, publisher and video metadata remain unchanged, and no personal quote is attributed to the sample. Validation allows `sampleProfile` only on `event-video` records and requires all three fields to be nonblank.

## Current card behaviour

Cards place the photo or media preview above the quote/summary, name and company. The homepage shows a horizontal row with three cards across at a typical desktop width and a swipeable row on phones; the full directory uses a responsive grid. Missing personal photos use initials where an avatar is needed; the fictional sample profile uses its initials. Original excerpts appear in quotation marks, while summaries remain ordinary prose.

A YouTube poster is a real link to the video. A normal click loads the privacy-enhanced player in the card; without JavaScript, or with a modified click, the original YouTube link still works. The separate **Open on YouTube** link is always available. Closing the player restores the poster. Starting another video, moving away from its slide, filtering it out, or leaving the page stops playback.

LinkedIn and other supported social cards show a local preview and link to the original post in a new tab. They do not load provider widgets. Local videos use native controls. A readable transcript appears only when actual transcript text has been supplied. The directory calls the combined collection **stories** and supports the existing search and filters.

## Media choices

| Choice | Required fields | Behaviour the renderer must provide |
| --- | --- | --- |
| Photo and text | Existing portrait metadata, when a verified photo is available | Name, company and testimonial remain available as normal text. A missing photo should not create a broken image. |
| Local video | Existing `media.video`: local MP4/WebM, optional local poster, local VTT captions, caption language/label and transcript | Native controls, no autoplay and a readable transcript. |
| YouTube | `media.external.kind: 'youtube'`, `videoId`, local `poster`, explicit `captionsAvailable`, and `transcript` containing text or `null` | Local poster first. Load the player only after a visitor chooses to play. Keep the name, company and testimonial outside the player. |
| Social post | `media.external.kind: 'social'`, `provider`, exact reviewed `url`, and local `previewImage`; optional `transcript` | Preview card and clearly labelled outbound link. No social SDK, tracking script or embedded widget. |

A portrait may accompany either video type. A record cannot contain both a local `media.video` and `media.external`; choose one primary media source. Multiple different sources should be reviewed as separate editorial records when that is warranted.

## Add an individual video or social story

1. Add the exact source URL to `sourceCollections`, or reuse its existing collection. Record the source label and the date it was checked. Keep the person's published name, company and role accurate; a company post should retain company attribution when no individual author is identified.
2. Add a record with its own ID, source reference, review date and real reuse basis. Set `contentType: 'testimonial'`. Use `excerpt` only for checked quotation wording, keeping the combined excerpts from one source within 25 words; otherwise write a clearly identified summary. Do not infer an attendance date or create a participant release.
3. Add one media option from the table below. Keep the existing `media.portrait` field for a verified personal photo or an identified company logo, and use `null` when neither is available.
4. Choose `allowedPlacements`, `featuredPriority` and publication status, then run the focused tests. Lower priority numbers appear earlier. The homepage can require media, so a text-only record may remain available in the directory without appearing in that carousel.

| Individual story source | Fields to supply |
| --- | --- |
| YouTube | `media.video: null`; `media.external` with `kind: 'youtube'`, the actual 11-character `videoId`, a downloaded local `poster`, checked `captionsAvailable`, actual `transcript` or `null`, and `format: 'portrait'` or `'landscape'` based on the source video |
| Local video | `media.external: null`; `media.video` with local MP4/WebM `src`, preferably a local `poster`, a local VTT `captionsSrc`, `captionLanguage`, `captionLabel` and the full `transcript` |
| Social post | `media.video: null`; `media.external` with `kind: 'social'`, supported `provider`, exact source `url`, local `previewImage`, and an optional supplied `transcript` |

The current YouTube example demonstrates the player, portrait layout and labelled sample-profile area. When an actual individual video arrives, create its real testimonial record with the correct video, attribution and source, and remove `sampleProfile`. The sample's name, company and role are not evidence about anyone in the current footage.

## YouTube fields

`videoId` must contain exactly 11 ASCII letters, digits, hyphens or underscores. A complete URL, HTML fragment, query string or embed snippet is not accepted. The renderer can construct its player URL from the validated ID, using its fixed player origin.

`poster` must be a root-relative local AVIF, WebP, PNG or JPEG path. Remote YouTube thumbnails are not requested on page load.

Optional `format` is either `portrait` or `landscape`. Verify it against the actual video dimensions; a landscape thumbnail does not establish a landscape video.

`captionsAvailable` is a boolean recording whether captions have been checked. `transcript` is the actual supplied transcript or `null`; it is not a claim that YouTube generates one. Published media must have captions available or a nonblank transcript. A draft may retain `captionsAvailable: false` and `transcript: null` while that review is incomplete. The other required fields still apply to drafts.

These metadata checks do not establish that the video exists, permits embedding or has usable captions. Confirm those details when reviewing the actual media.

## Social post fields

Supported provider values and display names are exported as `socialProviderLabels`: `linkedin`, `instagram`, `facebook`, `vimeo` and `tiktok`.

| Provider | Accepted source routes |
| --- | --- |
| LinkedIn | A post under `/posts/` or a feed update identified by an activity, UGC post or share URN |
| Instagram | `/p/`, `/reel/` or `/tv/` followed by the post identifier |
| Facebook | A reel, account post, account video, or a watch/video.php URL containing a numeric video ID |
| Vimeo | A numeric video URL, optionally with its unlisted hash; channel or group video permalinks |
| TikTok | An account's `/video/` URL with a numeric video ID |

The URL must use HTTPS and an explicitly allowed provider hostname. Generic home/profile pages, shortened links, redirect endpoints, embed URLs, credentials, explicit ports, deceptive hostnames, control characters and path traversal are rejected. Resolve short share links to the original post before adding them.

Validation returns the exact reviewed source URL unchanged, including legitimate tracking or share parameters. A valid URL shape does not prove the post exists or establish reuse rights. Preserve the record's existing attribution, source and review fields and record only permission information that actually exists.

`previewImage` requires a local AVIF, WebP, PNG or JPEG. `transcript` may be omitted or `null`; if supplied as text, it must be nonblank. Social cards always link to the original provider instead of loading its scripts or player automatically.

## Exports and checks

The added exports are `TestimonialExternalMedia`, `TestimonialSocialProvider`, `socialProviderLabels`, `isYouTubeVideoId` and `isSocialPostUrl`. Continue passing an incoming feed through `validateTestimonialFeed` before selection or rendering.

Run the focused contract checks with:

```sh
node --test tests/testimonials.test.ts
```

The synthetic test fixtures stay in the test file. They cover legacy compatibility, YouTube identifiers and accessibility metadata, local image requirements, exact permalink preservation, provider URL rejection and mutually exclusive media choices.

## Supplied Venture Summit West video

The user supplied [this YouTube Short](https://www.youtube.com/shorts/PM2013qxtwI). The [official watch page](https://www.youtube.com/watch?v=PM2013qxtwI) and [official oEmbed response](https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DPM2013qxtwI&format=json) were fetched successfully on 9 December 2026.

| Field | Verified metadata |
| --- | --- |
| Video ID | `PM2013qxtwI` |
| Published title | YoungStartup Venture Summit West 2026 \| Startup & VC Networking #venturecapital #entrepreneur |
| Publisher | Youngstartup Ventures Inc, through [the youngStartup channel](https://www.youtube.com/@youngStartup) |
| Duration | 57 seconds |
| Video layout | Portrait, 9:16; the player response includes 1080 × 1920 renditions and a 405 × 720 embed |
| Embedding | The fetched player response reports `status: 'OK'` and `playableInEmbed: true` |
| Captions | The official player response lists English auto-generated captions, `kind: 'asr'` |
| Transcript | None supplied; the timed-text request returned an empty body, so the transcript wording was not verified |
| Local poster | `/images/testimonials/vsw26-youtube-short.jpg`; original JPEG, 1280 × 720, 44,053 bytes, downloaded without alteration |
| Content treatment | Working **Video template** using organiser footage and an editorial summary, with a separately labelled fictional sample profile; no actual person is identified as its testimonial speaker |

The exact title spacing, original thumbnail URL, fetch status and metadata are recorded in [the source record](sources/vsw26-youtube-short.json). The preview image has a portrait montage within a wider thumbnail; the video itself remains portrait. The preview record has priority 15, following Stephen McKay's priority 10, and is eligible for the homepage only. Existing personal attributions remain unchanged. The three LinkedIn additions retain separate source collections, short checked excerpts and outbound links to their original posts.
