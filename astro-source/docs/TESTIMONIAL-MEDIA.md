# Testimonial photos, video and social posts

The editorial feed keeps `schemaVersion: 1`. Existing records need no migration: `media.portrait` and `media.video` retain their original shapes, while `media.external`, the editorial `hook` and `media.reelFit` are optional. Omitting `external` or setting it to `null` keeps the record's photo-and-text media choice. The renderer presents every selected story as a reel with an associated detail dialog.

The types and validation live in `src/lib/testimonials.ts`. The collection has 17 stories: the 13 original accounts, three supplied LinkedIn stories and one supplied YouTube video used as a working preview for future individual videos. Synthetic media examples remain confined to tests.

`contentType` can be omitted or set to `testimonial` for personal or attributed company accounts. The supplied organiser footage uses `event-video` and `text.kind: 'summary'`. Its source display name identifies the event, not a testimonial speaker. Future videos of actual individuals should use their own verified identity and `contentType: 'testimonial'`.

For the working template, the user explicitly authorized an illustrative profile: **Alex Morgan, Founder & CEO, Northstar AI**. This is fictional UI content stored separately in `sampleProfile: { name, company, role }`. The reel must visibly show both **Video template** and **Sample profile**; the dialog labels it **Sample profile · Video template** and explains that the clip is supplied event footage. The actual source title, publisher and video metadata remain unchanged, and no personal quote is attributed to the sample. Validation allows `sampleProfile` only on `event-video` records and requires all three fields to be nonblank.

## Current reel and dialog behaviour

The homepage uses image-led reels in a horizontal filmstrip, with a red-to-near-black section background outside the cards. Each reel has a 9:16 portrait shape, a local image or poster, a dark fade for legible text, a short hook, published attribution and a **Watch story** or **Read story** action. The number of visible reels changes with the viewport, and phones show a swipeable row with a glimpse of the next reel. The full directory reuses the reels in a responsive grid and retains search and filters. Records without an image use a styled initials treatment.

A normal click opens the selected story in a native HTML `<dialog>` above the page. Photo and LinkedIn stories show their authentic image, editorial hook, checked quotation or summary, name and company, relevant context and original source link. Checked excerpts appear in quotation marks inside a blockquote; summaries remain ordinary prose. **Read the full post on LinkedIn** opens the original post. The dialog contains the curated account, and the source link provides access to the full original publication.

Video reels open the same dialog and start playback following that visitor action. YouTube loads its privacy-enhanced player only at that point; local videos use native controls, captions and a play attempt that leaves the controls available if the browser blocks playback. The player stays inside the dialog, so watching a video does not expand a reel or change the row height. The **Open on YouTube** source link remains available, and a readable transcript appears only when actual transcript text has been supplied.

Every reel remains a real source link. Without JavaScript, with an unavailable dialog API, or with a modified click, the source URL still works. Social stories do not load provider widgets, SDKs or embedded social players. Their reading action is distinct from the play control shown on genuine video reels.

### Story navigation and playback lifecycle

**Previous story** and **Next story** browse the stories currently included in the same collection after filtering. Reels that are merely offscreen in the horizontal row remain eligible; stories hidden by a filter do not. The buttons are disabled at the beginning and end rather than wrapping. Opening a different story stops the prior player while keeping the original reel as the session's return target.

**Close**, **Escape** and a click on the backdrop close the viewer and stop playback. YouTube iframes are removed and their posters restored; native video is paused. Focus returns to the reel that originally opened the viewer, including after browsing several stories, provided that reel remains present and displayed. Returning focus does not scroll the row. If filtering removes the open story, its viewer closes; scrolling its reel out of view does not interrupt the open dialog.

Hiding the page, leaving it or replacing its content stops active playback. Returning to a hidden-and-restored page does not automatically restart the video. Playback remains limited to one active story.

## Editorial hooks and reel image fit

Optional `hook` is a short editorial headline, separate from `text.body`. It must be a nonblank string of no more than 96 characters. Render it as a heading or headline without quotation marks; it must not replace the checked quotation or imply that the author used the editorial wording. If `hook` is omitted, the presentation helper derives a short fallback from the existing body. The complete stored excerpt or summary remains in the dialog.

Optional `media.reelFit` accepts `cover` or `contain`, with `cover` as the rendering default. It controls the reel's preview image, not the source video's dimensions. Jack Liu's record uses `contain` to retain the context of the landscape registration-team photograph. The other six featured reels use `cover`. Do not identify a particular person in Jack's group photograph as his portrait. Images in the story dialog use contained presentation so the original framing remains available.

## Media choices

| Choice | Required fields | Behaviour the renderer must provide |
| --- | --- | --- |
| Photo and text | Existing portrait metadata, when a verified photo is available | Image-led reel opens a story dialog with the quotation or summary, attribution and original source link. Missing photos use an initials treatment. |
| Local video | Existing `media.video`: local MP4/WebM, optional local poster, local VTT captions, caption language/label and transcript | Reel opens a dialog and starts video after the visitor's action. Keep native controls, captions and a readable transcript available. No playback on page load. |
| YouTube | `media.external.kind: 'youtube'`, `videoId`, local `poster`, explicit `captionsAvailable`, and `transcript` containing text or `null` | Local poster first. The visitor's reel activation opens the dialog and loads the player. Attribution, the account and source link stay beside or below the player. |
| Social post | `media.external.kind: 'social'`, `provider`, exact reviewed `url`, and local `previewImage`; optional `transcript` | Reading reel opens a story dialog with a checked excerpt or summary and clearly labelled source link. No social SDK, tracking script or embedded widget. |

A portrait may accompany either video type. A record cannot contain both a local `media.video` and `media.external`; choose one primary media source. Multiple different sources should be reviewed as separate editorial records when that is warranted.

## Add an individual video or social story

1. Add the exact source URL to `sourceCollections`, or reuse its existing collection. Record the source label and the date it was checked. Keep the person's published name, company and role accurate; a company post should retain company attribution when no individual author is identified.
2. Add a record with its own ID, source reference, review date and real reuse basis. Set `contentType: 'testimonial'`. Use `excerpt` only for checked quotation wording, keeping the combined excerpts from one source within 25 words; otherwise write a clearly identified summary. Do not infer an attendance date or create a participant release.
3. Add a concise editorial `hook` when useful, keeping it separate from the verified quote. A hook may describe the experience but must not invent funding outcomes, a person's role or a claim absent from the source.
4. Add one media option from the table below. Keep the existing `media.portrait` field for a verified personal photo or an identified company logo, and use `null` when neither is available. Choose `media.reelFit: 'contain'` when preserving the complete preview image matters; otherwise use the `cover` default.
5. Choose `allowedPlacements`, `featuredPriority` and publication status, then run the focused tests. Lower priority numbers appear earlier. The homepage can require media, so a text-only record may remain available in the directory without appearing in that carousel.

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

`previewImage` requires a local AVIF, WebP, PNG or JPEG. `transcript` may be omitted or `null`; if supplied as text, it must be nonblank. A normal social-reel activation opens the local story dialog, which includes a link to the original provider. The reel's source-link fallback remains intact. Opening the story does not load the provider's scripts or player.

## Exports and checks

The added exports are `TestimonialExternalMedia`, `TestimonialSocialProvider`, `socialProviderLabels`, `isYouTubeVideoId` and `isSocialPostUrl`. Continue passing an incoming feed through `validateTestimonialFeed` before selection or rendering.

Run the focused contract checks with:

```sh
node --test tests/testimonials.test.ts
```

The synthetic test fixtures stay in the test file. They cover legacy compatibility, bounded nonblank editorial hooks, accepted reel-fit values, YouTube identifiers and accessibility metadata, local image requirements, exact permalink preservation, provider URL rejection and mutually exclusive media choices.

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

The exact title spacing, original thumbnail URL, fetch status and metadata are recorded in [the source record](sources/vsw26-youtube-short.json). The preview image has a portrait montage within a wider thumbnail; the video itself remains portrait. The preview record has priority 5, ahead of Stephen McKay's priority 10, and is eligible for the homepage only. Its editorial hook is **Your next connection starts here.** Existing personal attributions remain unchanged. The three LinkedIn additions retain separate source collections and short checked excerpts, now presented in story dialogs with outbound links to their original posts.
