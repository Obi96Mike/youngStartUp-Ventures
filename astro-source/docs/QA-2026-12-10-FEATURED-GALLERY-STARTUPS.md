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


## Startup Page Compact Revision — Version 91

- Restored all eight requested/existing startup testimonials in one carousel. The seven screenshot records lead, followed by Scott Larson; original text, names, companies and circular portraits remain.
- Four-card-wide layout at large widths, stepping to three/two/one on smaller screens. The option is scoped to the startup caller.
- Browser checked at 320, 390, 768, 1024, 1440 and 1920px. No document horizontal overflow; eight cards and all 62 sector focus areas present at every width. The cards stay 600px tall and full quotations fit, including the longest account at 320px.
- Automatic carousel movement observed from scrollLeft 3 to 56; hovering held scrollLeft at 56 across subsequent observations. Keyboard End exposed the last four records and loaded their portraits.
- The compact three-row headline block uses one moving second word per heading. Scroll observation confirmed Faster moved from about +95px to +6px as its row entered the center of the viewport. No duplicate word remains behind it.
- The simplified page order is hero, sectors, outcome headlines, What You Get, testimonials, newsletter. Redundant journey/participation/fit/FAQ/final CTA sections are removed.
- Newsletter audience is preset to Startup; no select is rendered. First name/email remain required, last name optional. The form remains design-only.
- Astro check: 147 files, zero errors/warnings/hints. Astro build, static export and preview build succeeded. Export reports validation-only forms, no saved form entries and no messages sent.
