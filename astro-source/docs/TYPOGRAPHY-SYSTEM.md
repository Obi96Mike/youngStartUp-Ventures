# Typography system

The site uses the existing Inter Variable family and a shared, named scale in `src/styles/global.css`. Sizes below assume the browser's default 16px root size; the implementation uses `rem` so user text-size preferences continue to apply.

## Size and use map

| Token | Desktop | At 700px and below | Intended use |
| --- | ---: | ---: | --- |
| `--type-meta` | 12px | 12px | Secondary metadata with a limited role; never main copy or form fields |
| `--type-label` | 14px | 14px | Labels, supporting notes, breadcrumbs, compact controls and event metadata |
| `--type-body` | 16px | 16px | Paragraphs, form inputs, primary controls, navigation and readable supporting content |
| `--type-lead` | 18px | 18px | Short introductory copy and emphasized supporting text |
| `--type-subhead` | 20px | 20px | Person names, compact subheadings, agenda session titles |
| `--type-card-title` | 24px | 24px | Card headings, summit cities, grouped content headings |
| `--type-title` | 32px | 32px | Inset panel titles, content subsections, pricing and countdown figures |
| `--type-section` | 40px | 32px | Main section headings, including the homepage and event landing pages |
| `--type-page` | 48px | 36px | Standard page titles and major numerical figures |
| `--type-hero` | 56px | 40px | Primary homepage/event hero headings and the main years figure |

Responsive components may deliberately move introductory copy from `--type-lead` to `--type-body` on a narrow layout. They should not introduce a separate intermediate size. The centralized heading values replace independent viewport/container-based display-size calculations.

## Weights and readability

- **400:** regular copy.
- **500:** medium emphasis and navigation.
- **600:** headings, labels that need emphasis, and most actions.
- **700:** strong emphasis where the existing design calls for it.

Non-brand heading weights such as 550, 570 and 650 were normalized to these four values. The tightest display tracking was reduced to `-.03em`; unusually compressed heading line heights were raised to 1.15. Existing readable paragraph leading and control dimensions remain in place.

## Coverage

The shared rules and component overrides cover the homepage, organization sections, summit cards, event hero and landing sections, audience tabs, people cards/dialogs, agendas, event programme, registration/pass selection, applications, lead forms, signup, FAQs, resources, archive, navigation, footer and consent interface.

Only typography declarations were changed in the Astro files. Content, data, routes, component invocations, grid definitions, spacing, media assets and logo artwork were preserved. `BrandLanding.astro` was edited only within its style block.

The three testimonial components (`TestimonialReel.astro`, `Testimonials.astro`, `TestimonialStoryDialog.astro`) are coordinated separately by the main implementation and can use the same token names. Their typography should follow this scale without a new independent display system.

## Deliberate exceptions

1. Existing brand wordmark styling, including summit wordmarks and their panel variants, is preserved. It is part of the branding rather than general interface typography.
2. The impact figure's plus sign remains `.65em`, keeping its proportion relative to the figure rather than defining another fixed text size.
3. The print stylesheet retains its 11pt body size.

## Maintenance

Choose the token by the element's role, not by the closest attractive number. A section heading should use `var(--type-section)` everywhere; a compact card heading should use `var(--type-card-title)`. Adjust the shared token when the overall scale needs to change. Use a documented exception only when the element has a distinct functional or branding requirement.

This is a visual scale update. Source review confirmed the component markup was preserved and the edited non-brand font sizes use the shared tokens. Build and browser verification are performed by the main implementation; no new unit tests are needed for these size substitutions.
