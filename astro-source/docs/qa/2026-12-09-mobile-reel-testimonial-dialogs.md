# Mobile hero reel and on-site testimonial viewers

## Changes

- Mobile home hero uses one portrait panel: footage, heading, actions, event logo, event details and countdown share the same background.
- Outer mobile gutters remain 12 px. The countdown uses consistent compact gaps and centers each number above its label; the narrowest layout uses a 6 px gap.
- The approved lower desktop hero placement and 320 px event logo remain intact.
- Social and video testimonial cards open native on-site dialogs. Ordinary text cards remain noninteractive and retain the full stored quotation.
- Social dialogs display the local source-post image, direct excerpt, profile and company. They do not embed a live LinkedIn feed or redirect to LinkedIn.
- Video dialogs load the YouTube privacy-enhanced embed on activation. Closing the dialog removes the iframe. Native uploaded videos are also supported by the component.
- Founder fundraising and investor-meeting accounts lead the 20-card collection. Six additional verified portraits were added; source evidence is in `../sources/testimonial-portraits-founder-2026-12-09.json`.

## Validation

- Astro check: 128 files, 0 errors, 0 warnings, 0 hints.
- Focused testimonial data, media/session and carousel tests: 46 passed.
- Astro and Worker builds succeeded; export contains 51 page entries and 117 assets.
- Desktop hero measured at 1348 px viewport: logo height 107.48 px and event-copy height 107.59 px; no page horizontal overflow.
- Mobile hero reviewed in 320, 390 and 430 px wrappers. The video and hero panel share the same bounds; no page horizontal overflow.
- At the narrowest wrapper's 305 px content viewport, countdown width is 248.30 px inside a 249 px content area.
- Margaret Seeley's dialog opens through both keyboard activation and a click on the visible card. Its source image and circle portrait load successfully.
- Previous/Next navigation, Close, Escape dismissal and focus restoration work. The carousel pauses while a story dialog is open. No external navigation anchors are added to the social dialogs.
- The mobile social dialog fits the viewport horizontally, scrolls its contents and keeps the close control at the top.
- YouTube activation creates the expected iframe on the same page; closing removes it completely.

## Playback verification limit

The supplied 57-second YouTube clip's embedded player loaded its title, controls and duration, but remained buffering at 0 seconds in the cloud preview browser. The media element reported no error and no buffered video data. One reopen and an explicit play-control click did not start playback. The in-page embed and cleanup behavior are verified; uninterrupted playback of that provider-hosted clip is not verified in this environment. The YouTube player retains its own standard provider controls and branding.

The video record remains explicitly labeled as a sample profile/template using supplied event footage. It does not present the illustrative name or company as an actual attendee endorsement.
