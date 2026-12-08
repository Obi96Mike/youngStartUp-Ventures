# Landing page media

## Venture Summit West logo

The authentic transparent PNG is hosted locally at `/images/venture-summit-west-logo.png` and appears directly above the event name in the hero. Its dimensions are 1036 × 348 pixels, its size is 12,660 bytes, and its SHA-256 is `a1c91ab6a5b44ddfba63efb58c4d884bae1880070ebc58998c7842e9ddb53d6f`.

Original image: https://youngstartup.io/storage/uploads/models/Events/event_logo_67c0441c8535a.png

Verified 8 December 2026: the official VSW27 HTML references `/events/vsw27/assets/index-DOfdqOWm.js`. That bundle exposes this exact URL through its event logo data and renders it as the event mark. The original asset was downloaded and inspected; no screenshot, redrawing, recolouring or format conversion was needed. It contains only the white and teal/green Venture Summit West artwork on transparency. Its intrinsic dimensions and proportional CSS sizing preserve the artwork on desktop and mobile. The adjacent visible event name supplies the accessible text, so the repeated logo image uses an empty alternative.

## Hero video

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
