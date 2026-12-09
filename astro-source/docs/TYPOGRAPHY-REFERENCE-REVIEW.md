# Typography reference review

Reviewed 9 December 2026. Primary references: [Bits & Pretzels](https://www.bitsandpretzels.com/) and [Venture Atlanta](https://www.ventureatlanta.org/).

The live-browser measurements below were recorded by the main implementation at a **1363px viewport**. Bits & Pretzels' authored values were independently checked against its public homepage HTML and the [stylesheet linked by that HTML](https://cdn.prod.website-files.com/65a699b9cbf436f3d7fd1318/css/bitsandpretzels-dev.webflow.shared.bbb553bff.min.css), both fetched successfully. CSS-derived values are calculations, not additional browser measurements.

## Measured reference sizes

| Element | Bits & Pretzels at 1363px | Venture Atlanta at 1363px |
| --- | --- | --- |
| Hero / H1 | 63.359px; 69.695px line height; weight 900 | 56px; 67.2px line height; weight 500 |
| Main section heading | 43.559px; 52.271px line height; weight 900 | 48px; 57.6px line height; weight 500 |
| Body | 15.840px; 22.176px line height; weight 500 for `.text-size-regular` | 18px; 28.8px line height; weight 400 |
| Main button | 19.008px | Not measured in this sample |
| Testimonial | Not measured in this sample | 20px; 23px line height; weight 500 |
| Contact CTA text | Not measured in this sample | 20px; 32px line height; weight 300 |

## Bits & Pretzels: authored CSS facts

The homepage uses `.heading-style-home-header.align-left`, which matters for selector specificity. Its effective size is **4rem from 992–1439px**, **5.5rem from 1440px**, **3.3rem at 768–991px**, **3rem at 480–767px**, and **2.2rem below 480px**. The separate 1280px rule setting the single class to 4.5rem does not override the more specific compound selector.

Other authored roles:

| Role | Desktop | Responsive change |
| --- | --- | --- |
| Common section title, `.heading-style-h3` | 2.75rem, weight 900, line height 1.2 | 2.25rem at ≤991px; 2rem at ≤767px |
| Larger section title, `.heading-style-h2` | 4em, weight 900, line height 1.2 | 3rem at ≤991px; 2.25rem at ≤767px |
| Regular copy and hero introduction | 1rem, weight 500, line height 1.4 | Same authored size |
| Default paragraph | 1.125rem, weight 500, line height 1.3 | Same authored size |
| Medium copy | 1.125rem | 1rem at ≤767px |
| Large supporting text | 1.25rem | 1.125rem at ≤767px |
| Buttons | 1.2rem, weight 900 | Same authored size |
| Navigation dropdowns | Inherits 1rem | Parent sets 1.125rem at ≤991px |
| Speaker-card names | 1.5rem, weight 900 | 1.25rem at ≤767px |
| Speaker-card roles / testimonial copy | 1rem | Same authored size |

The final inline root-size stylesheet overrides an earlier fluid-root block. With the normal 16px browser default, it yields a 15.83975px root at 1363px, 16px at 1440px, and approximately 15.255px at 390px. Consequently, the hero is **88px at 1440px** and approximately **33.56px at 390px**. These two values are CSS-derived. Raw rem declarations should not be multiplied by 16 indiscriminately.

## YSV direction

The references support a clearer hierarchy and readable copy; they do not establish that every text role should be enlarged equally. The user's request for larger text supports the following deliberate YSV target. It increases reading sizes while retaining a controlled shared scale and the existing Inter family.

| Role | Desktop target | Mobile target |
| --- | ---: | ---: |
| Body / testimonial copy | 20px | 18px |
| Labels | 16px | 16px |
| Navigation and controls | 18px | 18px |
| Lead | 24px | 20px |
| Subheading | 24px | 22px |
| Card title | 28px | 24px |
| Inset title | 36px | 32px |
| Section heading | 48px; 56px at ≥1440px | 36px |
| Page heading | 64px | 44px |
| Hero heading | 72px; 80px at ≥1440px | 48px |

These are YSV design targets, not copied reference measurements. Keep 400/500/600/700 weights and readable body leading. Introduce a separate `--type-control` token for the 18px control role: existing navigation and buttons that use `--type-body` would otherwise inherit the proposed 20px paragraph size. Update the implementation's typography map when the revised targets are applied.
