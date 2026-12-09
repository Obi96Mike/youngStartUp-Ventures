# Typography system

YSV uses its existing Inter Variable family with a shared reading-first scale. The December 9, 2026 revision responds to the user's feedback that the previous 16px body and 40px section headings felt too small. The reference review covers live typography on Bits & Pretzels and Venture Atlanta; see [the benchmark](TYPOGRAPHY-REFERENCE-REVIEW.md).

The values below assume the browser's default 16px root size. Implementation uses `rem` without shrinking the root, so browser text preferences still apply.

## Shared size and use map

| Token | Desktop, 1101–1439px | Wide, 1440px+ | Mobile, 700px and below | Intended use |
| --- | ---: | ---: | ---: | --- |
| `--type-meta` | 14px | 14px | 14px | Secondary metadata and the video-template note |
| `--type-label` | 16px | 16px | 16px | Form labels, company names, event dates, supporting notes and compact controls |
| `--type-control` | 18px | 18px | 18px | Navigation, primary buttons, form inputs and other compact interface text |
| `--type-body` | 20px | 20px | 18px | Paragraphs, testimonials and profile names |
| `--type-lead` | 24px | 24px | 20px | Short introductory copy |
| `--type-subhead` | 24px | 24px | 22px | Subheadings, person-card names and agenda session titles |
| `--type-card-title` | 28px | 28px | 24px | Card headings and summit cities |
| `--type-title` | 36px | 36px | 32px | Content subsections, pricing and countdown figures |
| `--type-section` | 48px | 56px | 36px | Main section headings |
| `--type-page` | 64px | 64px | 44px | Standard page titles and major numerical figures |
| `--type-hero` | 72px | 80px | 48px | Primary homepage/event hero headings |

At tablet widths of 701–1100px, the page and hero tokens step down to 56px and 64px; the other desktop reading values remain. Long mobile hero introductions use the 18px body role to keep the hierarchy practical. Display sizes change only at these shared breakpoints rather than growing independently in each component.

## Reading and hierarchy

Body copy and testimonials retain generous line spacing. Larger reading text is supported by wider testimonial cards, natural card heights, and complete quotation rendering. The cards never use line clamping, ellipsis added by the renderer, or a reduced font size to force a long account into a fixed box.

Navigation and primary buttons use the separate control token so a 20px paragraph does not crowd the header. Event city names use the card-title token; dates and statuses remain readable at 16px while preserving the photographs. Testimonial names use the body token with semibold weight, and company names use the 16px label role.

On phones at 400px and below, impact statistics use a single column with the label alongside each large figure. Form fields also stack when their own panel is narrow, including tablet layouts with a form beside another column. These layout changes keep the larger type legible without forcing it back down in size.

The existing weight system remains 400 for regular copy, 500 for medium emphasis/navigation, 600 for headings and most actions, and 700 for stronger emphasis. Typeface-specific weight choices from reference websites are not copied mechanically into Inter. Existing logo artwork and wordmark treatments remain intact.

## Coverage and maintenance

The shared scale covers the homepage, organization sections, event pages, summit cards, speakers, testimonials, navigation, forms, signup, registration, FAQs, resources, directory and footer. Component CSS should select a token by the role of the text. It should not introduce a separate intermediate pixel size to compensate for a crowded layout; adjust width, wrapping or spacing instead.

Deliberate exceptions are brand/summit wordmark styling, the impact statistics' proportional `.65em` plus sign, and the 11pt print body. The main `25+` history figure is a user-requested display exception at 128px, rising to 160px from 1440px and stepping down to 96px at 700px and below. Its adjacent statement and the relocated homepage introduction retain the shared heading and body roles. These exceptions do not define normal screen reading text.

The benchmark is design evidence, not a claim that all text on either reference website is larger. Bits & Pretzels combines fluid sizing with very heavy display headings; Venture Atlanta's measured body and testimonial text provide direct reading-size comparisons. YSV deliberately uses 20px desktop body text to address the user's readability preference.
