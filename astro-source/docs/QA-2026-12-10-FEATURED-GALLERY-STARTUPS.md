# Combined UI Release Validation

## Build and data

- Astro check: 147 files; 0 errors, 0 warnings, 0 hints.
- Profile data suite: 5 tests passed.
- Astro production build, in-process route export and Sites Worker build succeeded.
- Export: 41 public routes, 51 page entries, 250 assets; no network requests, saved form entries or sent messages during export.
- The shared gallery contains 22 selected NYVS26 photographs with 720/1200/1800px WebP alternatives. All 66 optimized assets total 5,136,398 bytes.

## Browser verification

Investor cards display 20 real portraits and 20 company logos. The full-card buttons open on-site native dialogs containing identity, full biography and valid LinkedIn/company links. The long Kareem Afzal dialog scrolls; Escape closes it and restores focus. At a 320px iframe width, its contents fit without horizontal overflow. The padded Sixty Degree logo was visually checked after tightening its CSS frame.

The testimonial directory renders 23 cards. Responsive checks at frame widths 320, 390, 768, 1024, 1440 and 1920px confirmed four columns at both large widths, one/two-column smaller layouts, complete blockquotes and no horizontal overflow. The existing quote/profile designs and homepage/startup carousels remain intact.

The startup benefits render three full-width sections, using the existing typography and brand red. Browser observation confirmed the scroll-linked GSAP word transform progresses from its offset to its aligned state. At 320, 390, 768 and 1440px, the complete headings and images fit within the page. The semantic word remains present beneath its decorative moving overlay; reduced-motion/no-JavaScript behavior is handled in CSS and script guards.

The About gallery renders all 22 originals plus an accessibility-hidden repeated group. In the browser, automatic movement advanced approximately 88px over 4.4 seconds, matching 20px/second. Hover set playback to paused and held the transform unchanged over a subsequent observation; leaving the area resumed it. ArrowRight switched to manual browsing while focused, and Tab plus pointer exit restored automatic playback. Mobile/tablet/desktop frame checks at 320, 390, 768, 1440 and 1920px showed 22 images and no page-level horizontal overflow. The browser selected the 720px image from the supplied responsive alternatives on the reviewed desktop display.

Touch momentum and reduced-motion paths were reviewed in source. No physical-device touch or screen-reader test is claimed.
