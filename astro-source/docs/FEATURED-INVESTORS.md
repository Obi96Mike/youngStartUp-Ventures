# Featured Investor Profiles

Updated 10 December 2026.

The Venture Summit West speakers route now opens directly into a 20-person featured investor grid. Its concise page introduction identifies these as investors featured at recent Venture Summits; the recent-summit data is not converted into confirmed 2027 participation.

Each card contains a real portrait, name, company and official company logo. The entire card opens a native on-site dialog with the person's role, company identity, full sourced biography, LinkedIn profile and company website. A circular plus control, red hover treatment and keyboard focus make the action discoverable without an extra text label. With JavaScript unavailable, the existing inline details disclosure remains available.

All 20 biographies, roles and LinkedIn destinations were matched to the cached original YSV records. Photo and logo sources, file hashes and event attribution are in `docs/sources/featured-investor-profiles.json`. The Mercury Fund photo credit appears in Heath Butler's dialog. Dark plates preserve the contrast of white logos; CSS frames the padded Sixty Degree asset more tightly without altering its source image.

## Validation

- Source review verified all 20 identity/biography/link mappings and all 40 photo/logo assets.
- The profile validation suite passed 5 tests, including rejection of a spoofed LinkedIn hostname.
- Astro check passed for 147 files with no errors, warnings or hints before the final gallery integration.
- Desktop browser review confirmed all 40 grid images loaded, native dialog opening, full long biography scrolling and the LinkedIn/company destinations.
- Escape closes the dialog and restores focus to the triggering card.
- The 320px responsive frame rendered the long Kareem Afzal profile without horizontal overflow; the close button and links remained usable.
- Source data keeps recent-summit attribution and does not invent current-edition attendance.

The final combined build and publication include the startup benefit sections, expanded About gallery and four-column testimonial directory.
