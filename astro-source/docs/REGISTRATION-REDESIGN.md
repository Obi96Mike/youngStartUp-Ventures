# Venture Summit West registration redesign

## Design brief

Rebuild the existing `/events/vsw27/registration/` page as a clear, responsive ticket-selection experience. Use the hierarchy and category-based selection of the Bits & Pretzels checkout and the comparison clarity of Venture Atlanta pricing, expressed in the YSV homepage’s own typography, spacing, light surfaces, charcoal and Get Tickets red. Make the three access tiers easy to compare, show attendee quantities beside prices, preserve full benefit information, and provide a clear handoff to the appropriate official registration category. Do not imply that a local selection creates an order or reserves tickets.

Reference pages supplied by the user:

- https://www.bitsandpretzels.com/checkout
- https://www.ventureatlanta.org/pricing/

Competitor ticket prices, eligibility requirements, packages and policies are not YSV content and must not be copied as YSV entitlements.

## Official content verified on 10 December 2026

The live registration pages below were opened and the audience categories selected in the browser. The reported verification date follows the user’s Africa/Nairobi date.

- Startups: https://www.youngstartup.com/events/vsw27/registration/startups
- Investors: https://www.youngstartup.com/events/vsw27/registration/investors
- General: https://www.youngstartup.com/events/vsw27/registration/general

| Audience | Silver | Gold | Platinum Package | Published full prices, respectively |
|---|---:|---:|---:|---|
| Startups | $397 | $497 | $1,297 | $797 / $897 / $1,697 |
| Investors | $497 | $597 | $1,397 | $897 / $997 / $1,797 |
| General | $597 | $697 | $1,897 | $997 / $1,097 / $2,297 |

Silver and Gold are individual tickets. Platinum is a package for three attendees. Gold carries the official Most Popular designation. Published access differences are the same across the three audience categories; full benefit lists and comparison rows are held in `src/data/registration-pricing.ts`.

The visible schedule lists Super Early Bird through March 25, Early Bird through April 15, Final Savings through May 6, then Full Price. Dates belong to the 2027 event. They are stored as editorial calendar dates, without an inferred timezone or automatic expiry behavior. See `OFFER-SNAPSHOT.md` for the earlier source-data inspection and its cutoff-time caveat.

## Content boundaries

The prices above are displayed ticket/package amounts, not verified final payable totals. Additional fees apply and the official checkout remains responsible for the final total. The public display uses the dollar symbol; no ISO-currency offer schema is added from that symbol alone.

Official category links do not preselect a specific tier. Do not fabricate cart, ticket-ID or coupon parameters to imply a preselected official order. Local controls can help compare an audience and tier; the receiving checkout must confirm the final selection.

The current research did not verify exact VSW27 refund, transfer, tax or startup-eligibility rules. Do not import terms from VSW25, NYVS26, Bits & Pretzels or Venture Atlanta. Any policy help should use a verified YSV contact or official registration handoff.

Purchasing an attendee pass does not itself establish selection to present a startup, a confirmed meeting, or an investment commitment. Keep presentation applications separate from ticket selection.

## Regression protection

Focused registration-data checks cover all nine verified current/full price pairs, the one/one/three attendee quantities, consistent tier benefits, and the official audience-specific handoff paths. Browser checks should cover category switching, tier selection, price/quantity updates, benefit disclosure, keyboard operation and narrow-screen overflow.

## Implementation and verification

Implemented the light registration page, three audience tabs, three pass cards per audience, full inclusion comparison, expandable pricing schedule, practical FAQs, and separate presentation and partnership routes. Selecting a pass opens a native dialog with the relevant category, price and attendee quantity, followed by the verified official registration link. No order or payment is created locally. Normal links remain usable without JavaScript.

The header ticket action retains `/events/vsw27/registration/`. The registration page omits the duplicate summit announcement and offers a direct jump from the compact introduction to the category selector. Other pages retain the announcement.

The follow-up visual refinement separates the page into distinct black and white areas: a nearly white hero, neutral pricing background, white Silver and Platinum cards, solid charcoal Gold cards, a dark savings strip, a black comparison section containing a white comparison table, contrasting black presentation and white partnership panels, and a white FAQ. Brand-red actions remain #D70026. White-on-red labels and local light text tokens keep the charcoal cards readable; only the hero retains a faint blue tint.

Pass names use restrained solid metallic tones: brushed silver (#687079), champagne gold (#D6B66B), and cool platinum (#4E6372). The dark comparison header uses lighter silver (#C5CBD2) and platinum (#D9E4EB), with the same gold. The display names are consistently Silver, Gold and Platinum, with the attendee quantity directly beneath each card heading. Platinum still includes three attendees and is priced per package. These accents preserve the existing typography and contrast with the card backgrounds, and respect the reader's forced-color settings.

Browser review covered 320, 390, 768, 1024 and 1440-pixel frames; desktop card alignment, readable mobile content, internal comparison scrolling, tab keyboard navigation, Escape and focus restoration, the expandable date schedule, category-specific dialog data, and category-specific comparison actions were checked. No document-level horizontal overflow was observed. Brand action red was verified as `rgb(215, 0, 38)` and cards as white. Dynamic comparison fee text retains the 16px label token.

Astro build and type checking completed with zero errors or warnings. Twenty focused registration, event-content and event-lifecycle tests passed. The official checkout links and page content were verified; no purchase, attendee submission or payment test was performed.

## Testimonial refinement — 2026-12-10

Four authentic, complete YSV quotations now sit after the ticket cards and before the detailed comparison. This placement supports the pass decision while keeping the pricing near the top. The white section, two-column charcoal cards, circular portraits and red edge treatment adapt the testimonial pattern at https://www.bitsandpretzels.com/checkout to YSV's typography and #D70026 action red.

The selected records are Cora Leibig / Chromatic 3D Materials, Stephen McKay / CIRQ+, Sonali Vijayavargiya / Augment Ventures and Samantha Scott / Junebrain. Their existing shared records provide the exact published wording, attribution, verified portraits and source URLs. The focus is investment connections, fundraising, real investments and investor meetings. The four source quotations match `docs/sources/testimonial-verbatim-2026-12-09.json` without paraphrasing or shortening.

Cards are static because the complete quotation is visible. The heading offers an Explore all testimonials link. There are no card-level read/watch labels, play buttons, truncation or invented quotations. The layout becomes a single column on phones. Browser review at desktop, 390px and 320px confirmed all portraits, complete visible text, equal card heights at each viewport and no page overflow. Quote text uses the existing 20px desktop / 18px mobile body tokens.
