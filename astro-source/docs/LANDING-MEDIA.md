# Landing page media

Prepared 8 December 2026 for the YSV review site. The clips are derived from the video already published on the official Venture Summit West 2027 overview:

https://youngstartup.com/events/vsw27/assets/backgroundvideo4-BWgSeKMm.mp4

The original is a 21.021-second, 1280 × 720 H.264/AAC montage (23,973,599 bytes). It remains only in the scratch research workspace and is not included in the site source. It shows networking, handshakes, audiences and panels from earlier events. Do not describe the footage as coverage of the future 2027 summit or identify the pictured people as confirmed 2027 attendees.

## Published derivatives

| File | Dimensions | Duration | Frame rate | Size |
| --- | --- | --- | --- | --- |
| `/media/ysv-hero-desktop.mp4` | 1280 × 720 | 16 seconds | 24 fps | 1,600,803 bytes |
| `/media/ysv-hero-mobile.mp4` | 480 × 600 | 16 seconds | 24 fps | 750,080 bytes |

Combined payload is 2,350,883 bytes (about 2.35 MB). Both files are H.264, yuv420p, fast-start MP4 and contain no audio stream. They use the first 16 seconds of the official montage. Desktop retains the full frame. Mobile uses a centred 576 × 720 crop, resized to 480 × 600 (4:5). The mobile montage was visually checked as an eight-frame contact sheet: primary faces, the handshake and the audience remain readable; secondary people at the edges are cropped. The original montage contains editorial cuts, so this is not a seamless single-shot loop.

The existing `/images/startups-banner-desktop-B1huye5A.webp` remains suitable as a still fallback. Playback should be decorative, paused when reduced motion is requested, and controlled by an accessible play/pause button. The page's event information and calls to action must remain readable without video playback. The derivatives are locally hosted so the hero does not require a third-party media player.

Fresh approved YSV footage can replace these two files later. Keep the same public paths, retain a useful poster, and preserve the reduced-motion and playback controls. This note records provenance; it does not claim that the original video has an open stock-media licence.

## Venture Summit West hero logo

The organiser supplied `image(1).webp` in the design conversation on 8 December 2026. The original 1036 × 348 transparent WebP is used unchanged at `/images/vsw27-hero-logo.webp` (13,852 bytes). The summit's `heroLogo` property scopes it to the homepage hero feature without changing the navigation wordmark.

It appears beside the event title, dates and venue at 192px wide on desktop and at 176px wide above those details on mobile. Intrinsic dimensions reserve its aspect ratio; the image has empty alternative text because the adjacent event name conveys the same information. The countdown moves below the identity group at 1100px and below; the logo stacks above the name at 600px and below.
