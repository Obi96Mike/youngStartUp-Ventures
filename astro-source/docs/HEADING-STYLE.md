# Heading Style

The site uses **Title Case** for authored page titles and page, section, card, form, dialog and footer headings. Example: **Accelerate Your Capital Raise.**

- Capitalize the first and last words and the main words in a heading.
- Lowercase short articles, conjunctions and prepositions in the middle: a, an, the, and, but, or, nor, for, as, at, by, in, of, on, per, to, via and vs.
- Capitalize the first word after a colon or a new sentence within a heading.
- Preserve brand spelling, personal names and abbreviations, including youngStartup, LinkedIn, PayPal, VCs, AI and FAQs.
- Preserve intentional punctuation. A full stop is a punctuation choice rather than part of Title Case.
- Body paragraphs, testimonial quotations, form instructions and full FAQ questions retain natural sentence casing.
- Author the capitalization in source content. Do not use CSS text-transform: capitalize, which cannot handle connecting words or proper brand spelling correctly.

Examples:

| Heading | Casing |
| --- | --- |
| Accelerate Your Capital Raise. | Title Case |
| Who Should Attend? | Title Case |
| Why Attend a Venture Summit? | Title Case |
| Explore Our Venture Summits. | Title Case |
| Real People. Lasting Connections. | Title Case |
| 25+ Years Connecting Founders and Investors. | Title Case |
| What Is youngStartup Ventures? | Title Case with preserved brand spelling |

Applied 10 December 2026 after the homepage five-W marketing update. The pass updates authored content in pages, components and the data fields that feed headings. URLs, element IDs, data identifiers, image assets and quoted testimonials are unchanged.

## Verification

- Updated 53 source files across pages, components and shared heading data.
- Scanned 1,106 rendered H1–H6 headings after export; no inconsistent authored heading casing remained.
- Confirmed rendered paragraphs, quoted text, links and authored anchors match the preceding published version. Generated form UUIDs vary normally between builds.
- Astro build, 41-route export and Worker build passed.
- About page desktop review and responsive checks at 390, 320 and 768 pixel frame widths found no clipped headings or horizontal page overflow.
- The event programme link lookup was aligned with its newly capitalized heading data so its existing links remain available.
