# About Page Conference Gallery

## Collection and Source

The About page and homepage About section share **22 original photographs** selected from the user's NYVS26 Drive gallery:

https://drive.google.com/drive/folders/1q6hL1dkDuLM-uFX_4EDoHF8JWO8KQKJo?usp=sharing

The supplied gallery contains 561 JPEGs. A distributed sample of 65 originals was reviewed, then 22 were selected for clear human activity, different people, varied scenes and minimal repetition. The collection includes presentations, networking, exhibitors, roundtables, audience questions, applause, panel discussions, a foyer overview and onstage recognition.

These photographs replace the temporary video-still gallery. The six newly added fallback PNGs have been removed. No Pixieset photographs were imported; the real photos were obtained from the user's subsequent working Drive gallery.

All displayed photographs have factual alt text. No names, professional roles, funding outcomes or company affiliations are inferred from appearance. Provenance is recorded in `src/data/conference-gallery-additions.json`: original Drive view links, file IDs, filenames, source dimensions, source hashes, responsive image dimensions and output hashes. The manifest contains no bearer credentials or signed download URLs.

## Responsive Image Assets

Each selected original is 6246 × 4170 pixels. The photographs were resized proportionally and encoded as WebP at quality 84, preserving the original color profile. Their original composition and photographic content are retained.

| Variant | Combined size for all 22 images |
| --- | ---: |
| 720 pixels wide | 720,974 bytes |
| 1200 pixels wide | 1,458,948 bytes |
| 1800 pixels wide | 2,956,476 bytes |
| All 66 responsive files | 5,136,398 bytes |

The slider supplies `srcset` and layout-specific `sizes`, so a browser requests an appropriate variant rather than all three. The first three photos total 88,588 bytes at 720 pixels wide or 167,504 bytes at 1200 pixels wide. Only these initial images load eagerly; the remaining images and loop copies load lazily, with an intersection observer preparing them shortly before they enter the gallery. Repeated slides reuse identical URLs and browser cache.

## Shared IDs

The following IDs remain stable because homepage audience and startup benefits components look them up:

| Shared ID | Selected original |
| --- | --- |
| `presentation` | `NYVS26_0339.jpg` |
| `window-conversation` | `NYVS26_0055.jpg` |
| `panel-discussion` | `NYVS26_0483.jpg` |
| `attendee-conversation` | `NYVS26_0158.jpg` |

The internal ID `window-conversation` is retained for compatibility; its current alt text accurately describes the new networking photograph without claiming that it is beside a window.

## Layout and Motion

- The homepage retains its approved photo height, 4:3 image presentation and spacing.
- The About page replaces its three static images with the complete shared slider, using larger photos based on their original proportions and responsive width limits.
- Movement remains continuous at approximately **20 CSS pixels per second**. A `ResizeObserver` derives loop duration from the measured original image-group width, so adding photos does not accelerate the gallery.
- Hover and keyboard focus pause motion; leaving resumes the same phase.
- Touch or pen gestures switch to native horizontal browsing without resetting the visible photo. The repeated edge remains available near the loop seam, avoiding a backward clamp. Drift resumes 1.8 seconds after the last scroll settles.
- Arrow keys, Home and End support manual browsing. Escape stops motion; Enter re-enables it after focus leaves. Keyboard use after a touch restores the focus pause.
- Reduced-motion users receive a stationary horizontal gallery with native scrolling.
- Motion pauses offscreen and when the page is hidden or inactive.

The duplicated loop group is hidden from assistive technology. Without JavaScript, the original group remains an accessible horizontal photo gallery.

## Files and Validation

- `src/components/ConferencePhotoSlider.astro`
- `src/scripts/conference-photo-slider.ts`
- `src/data/conference-gallery.ts`
- `src/data/conference-gallery-additions.json`
- `src/pages/about-us/index.astro`
- 66 `nyvs26-*-*.webp` assets in `public/images/conference-gallery/`

The asset manifest was checked for 22 unique IDs, all four required shared IDs, and the presence of every responsive image file. The owned-file diff passes `git diff --check`. Build, browser QA and deployment are performed by the parent agent.
