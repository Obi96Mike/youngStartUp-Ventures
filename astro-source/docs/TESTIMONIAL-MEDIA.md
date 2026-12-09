# Testimonial photos, video and social posts

The editorial feed keeps `schemaVersion: 1`. Types and validation live in `src/lib/testimonials.ts`. The collection currently contains **20 stories**: 16 attributed accounts from published YSV pages, three supplied LinkedIn accounts and one supplied organiser video with an explicitly labelled sample profile. Nineteen records contain checked direct excerpts; only the nonpersonal organiser-video template retains a stored summary. Synthetic media examples remain confined to tests.

## Current cards and links

The homepage presents text-first cards in a horizontal slider, with a red-to-near-black section background. Each unified card contains the **complete stored testimonial**, followed by a circular verified portrait or initials, the person's name and the published company or affiliation, all within the same bordered surface. Cards grow to fit the text. LinkedIn accounts use this same layout; their post photographs do not fill the card. Text and attribution use the site's shared typography scale.

Checked excerpts use quotation semantics. Editorial summaries remain unquoted and must be visibly distinguishable from a person's exact words. The user's **380-character** reference, excluding decorative quotation marks, guides the current editorial selection; it is not a runtime truncation or line-clamp rule. A short authentic quote stays short. Existing curated ellipses remain source excerpts, rather than evidence of a hidden full account in this interface.

| Card type | Visible content | Activation |
| --- | --- | --- |
| Ordinary YSV text account | Full direct testimonial, then circular portrait/initials, name and company within one card | Noninteractive article; all text is already visible |
| External social account | The same full-text and attribution layout | Accessible on-site popup containing the stored original post image, verified excerpt and profile |
| YouTube or local video | Clickable poster, then circular profile/initials, name and company within one card | On-site dialog with an embedded YouTube or native video player |

Provider names and logos do not label card fronts. Social and video cards have an overlay button with an accessible popup name; card activation never navigates away. LinkedIn content uses the previously verified local post image, exact excerpt and attribution, without a LinkedIn login wall or remote social SDK. It is a local presentation of that source content, not a claim to display every live comment or the complete post. YouTube loads its privacy-enhanced iframe only after the visitor opens the video. Closing, navigating away from or hiding the player unloads/stops it. Escape, the Close button and the backdrop dismiss the dialog; focus returns to the originating card. Previous/Next story controls stay within eligible popup stories. There is no external-navigation call to action in the viewer.

A video's stored editorial summary and source metadata remain in the feed, but its card shows the poster and attribution only. The current video is a working **Video template**, using organiser footage. The user explicitly authorized the fictional **Alex Morgan, Founder & CEO, Northstar AI** profile stored separately in `sampleProfile`. Both **Video template** and **Sample profile** remain visible. No personal quote is attributed to that identity, and the actual event title, publisher and video metadata remain unchanged.

The directory reuses the same card structure in a responsive grid and retains search and filters. Source collection labels identify where an account was published, not which edition a person attended.

## Slider order and automatic movement

The homepage accepts up to **24 records**, including accounts without a portrait. All 20 current records are eligible. The homepage leads with verified accounts about founder fundraising, investor meetings and investment connections. Broader investor/community accounts follow; the video template stays last. The video has priority **1000**, so it stays last. Lower priority values sort first within the collection.

The slider moves continuously at **8 pixels per second**, more slowly than the VC logo rows. There is no Play/Pause button. Previous and Next controls and native swiping remain available. Hover and keyboard focus pause movement; touch or manual navigation gives a 20-second reading pause. Escape stops movement persistently, and Enter on the slider allows it to resume after focus leaves. It also pauses offscreen, in a hidden tab and with a reduced-motion preference. At either end the row rests for four seconds, then reverses gently without duplicated interactive cards. The full-width section heading appears above the row.

## Authentic profile images

Margaret Seeley's circular avatar is the exact named photograph published beside her biography on [LOULOU's Who We Are page](https://www.loulou.ai/who-we-are). The unmodified [official JPEG](https://images.squarespace-cdn.com/content/v1/6913642475078111422f1c3e/76ba78d3-3847-4749-a1ac-7caa5088b3aa/Headshot_Margaret.jpg) is saved as `/images/testimonials/margaret-seeley.jpg`, **585 × 813**, **69,830 bytes**. Its image association does not change the testimonial's historical organisation or add a job title.

Jack Liu retains initials because no verified individual portrait was available. Do not crop an unidentified face from his registration-team photograph. Fiercely retains its verified company logo and company attribution; do not assign an individual author. Existing verified portraits for Stephen McKay, Scott Larson, Chenoa Farnsworth and Dan Burstein remain unchanged. Exact URLs, hashes, dimensions and identity evidence are in [the portrait provenance](TESTIMONIAL-PORTRAIT-PROVENANCE.json) and [LinkedIn source record](sources/ysv-linkedin-posts.json).

## Editorial hooks and image-fit metadata

Optional `hook` is a nonblank editorial headline of at most 96 characters, separate from `text.body`. It is not a quotation and must not replace the actual testimonial. The current text-first cards do not use it as their visible testimonial body.

Optional `media.reelFit` accepts `cover` or `contain`, with `cover` as the metadata default. It is retained for media presentation; it does not turn a post image into a profile portrait. Jack's `contain` value records the need to preserve his group photograph's context. The current text cards do not display those large preview images.

## Source text and current expansion

The user supplied Dan Burstein's complete **380-character, 56-word** testimonial and the reference URL `https://youngstartup.com/testimonials` in chat on 9 December 2026. Official YSV testimonial collections corroborate **Dan Burstein — Millenium Technology**, retaining that historical spelling. His exact text, hash, prior record and permission reference are recorded in [the supplied-text provenance](sources/dan-burstein-user-supplied-quote.json). Only that exact user-supplied text qualifies for its record-specific external-quotation allowance exception; an approval field alone is insufficient. This evidence records the supplied chat text and authorized rebuild use, not a separate legal release.

Dan's real portrait comes from [Millennium's named biography](https://mtvlp.com/2024/12/31/daniel-burstein/), which directly publishes [the photograph](https://mtvlp.com/wp-content/uploads/2024/07/team_burstein-2.jpg). The unchanged local JPEG is **333 × 500**, **139,066 bytes**. His published collection remains `vsw27`; publication does not establish an attended edition or date.

The three added accounts are **Cora Leibig — Chromatic 3D Materials**, **Daniel Ellis — InRoad Ventures**, and **Samantha Scott — Junebrain**. Official YSV testimonial and startup pages verify their attribution and source meaning. They now use their original verified words, with unverified roles/dates kept null and initials where no portrait has been checked. Nine former third-person summaries were replaced with direct wording, and Stephen McKay and Mary Lincoln Campbell were expanded to their full published accounts. Exact originals, chosen excerpts and hashes appear in [the verbatim-source check](sources/testimonial-verbatim-2026-12-09.json), which supersedes the earlier summary copy. The exact main testimonials URL returned a JavaScript shell to the web opener and HTTP 403 to an ordinary request; this is a sourced selection from accessible official collections, not a verified complete import of that main page. See [the expansion provenance](sources/testimonial-expansion-2026-12-09.json).

## Media data contract

`contentType` can be omitted or set to `testimonial` for personal or attributed company accounts. Organiser footage uses `event-video` with `text.kind: 'summary'`. Validation permits `sampleProfile` only on `event-video` and requires its name, company and role to be nonblank. Future videos of real individuals should use their verified identities and `contentType: 'testimonial'`, without a sample profile.

| Media choice | Fields |
| --- | --- |
| Portrait | `media.portrait`: local path, accurate alt text, observed width and height; use `null` when no verified image is available |
| Local video | `media.video`: local MP4/WebM, optional local poster, local VTT captions, caption language/label and actual transcript |
| YouTube | `media.external`: `kind: 'youtube'`, actual 11-character `videoId`, local `poster`, checked `captionsAvailable`, actual `transcript` or `null`, optional observed `format` |
| Social post | `media.external`: `kind: 'social'`, supported `provider`, exact reviewed permalink, local `previewImage`, optional actual `transcript` |

A portrait may accompany either video type or a social post. A record cannot contain both `media.video` and `media.external`. The stored social preview remains evidence and available media even though the current text-first card does not show it.

YouTube IDs accept only 11 ASCII letters, digits, hyphens or underscores—not a URL or embed snippet. Posters and social preview images must be root-relative local AVIF, WebP, PNG or JPEG paths. YouTube `format` is `portrait` or `landscape`; verify the video itself, since a thumbnail may have a different aspect ratio. Published video metadata requires checked captions or a nonblank transcript. That structural check does not prove that a provider still serves the video or captions.

Supported social providers are `linkedin`, `instagram`, `facebook`, `vimeo` and `tiktok`. The reviewed HTTPS permalink must use an allowed provider hostname and a supported post/video route. Generic profile pages, shortlinks, redirect endpoints, embedded HTML, credentials, explicit ports, deceptive hostnames, control characters and traversal are rejected. Resolve share links before adding them. Validation preserves the exact reviewed URL, including legitimate share parameters; a valid URL shape is not evidence of the account's truth or permission.

## Add or update a story

1. Match the real author, organisation and wording against the original source. Add its exact URL to `sourceCollections`, with a check date. A company post stays attributed to the company if no individual author is established.
2. Use `excerpt` for verified speaker words from the original YSV account or an appropriately bounded external quotation. Do not publish a third-person paraphrase as the testimonial or invent first-person wording. Do not infer an attended edition, role, result or participant release.
3. Preserve the complete approved body in `text.body`. Hooks remain separate editorial metadata. Add a verified portrait or retain `null`; never substitute an unidentified face.
4. Add one valid media choice, publication state, relevant placements, priority and truthful reuse evidence. Keep video after the text accounts. New stories are drafts until their content and sources have been checked.
5. Run the focused contract tests and review the final name/company/text association. A future individual video should replace the sample with its actual speaker, company and source, not reinterpret the organiser footage as a personal endorsement.

```sh
node --test tests/testimonials.test.ts
```

The existing checks cover the collection's counts and order, original attributions, checked verbatim wording, bounded social excerpts, Dan's exact supplied text, safe media fields, nonblank hooks and allowed fit values. Current featured bodies fit within the 380-character editorial reference; the renderer still displays each stored body in full.

## Supplied Venture Summit West video

The user supplied [this YouTube Short](https://www.youtube.com/shorts/PM2013qxtwI). The official watch page and oEmbed response were fetched on 9 December 2026. Exact source title spacing, thumbnail URL, fetch status and player metadata are in [the source record](sources/vsw26-youtube-short.json).

| Field | Verified metadata |
| --- | --- |
| Video ID | `PM2013qxtwI` |
| Published title | YoungStartup Venture Summit West 2026 \| Startup & VC Networking #venturecapital #entrepreneur |
| Publisher | Youngstartup Ventures Inc, through [the youngStartup channel](https://www.youtube.com/@youngStartup) |
| Duration | 57 seconds |
| Video layout | Portrait, 9:16; observed renditions include 1080 × 1920 and a 405 × 720 embed |
| Provider metadata | The fetched player response reported `status: 'OK'` and `playableInEmbed: true`; the current card opens an embedded YouTube player in an on-site dialog |
| Captions | Official player response listed English auto-generated captions, `kind: 'asr'` |
| Transcript | No verified transcript text; the timed-text response was empty |
| Local poster | `/images/testimonials/vsw26-youtube-short.jpg`; unchanged JPEG, 1280 × 720, 44,053 bytes |
| Treatment | Labelled Video template / Sample profile using organiser footage; no real person is identified as its testimonial speaker |

The thumbnail contains a portrait montage inside a wider frame; the video itself is portrait. The record is homepage-only at priority **1000**. Its stored summary and **Your next connection starts here.** editorial hook remain metadata; the card displays a clickable poster and visibly labelled illustrative profile without a play overlay. Clicking opens the on-site video dialog.
