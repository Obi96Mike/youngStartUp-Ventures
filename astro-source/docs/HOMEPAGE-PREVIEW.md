# Homepage proof and summit layout preview

Prepared 8 December 2026 in response to the owner's request to see the proposed arrangement first.

## Review route

`/homepage-preview/` renders the proposed homepage using the same hero, brand copy, audience paths, benefits, testimonials and audience FAQs as the main homepage. It is explicitly noindexed and excluded from the sitemap. The three-row VC logo slider is now included on both `/` and `/homepage-preview/`, immediately below the hero. The main homepage retains the completed countdown cleanup; the additional keynote and summit layout remains available on the preview route for review.

The proposal introduces:

1. A three-row VC logo slider immediately below the hero, now also applied to the main homepage.
2. A larger current-summit feature followed by three past-edition links.
3. Six past keynote speakers with original portraits, historical role/company text and original company logos, replacing the four historical investor profiles in this preview.
4. A clear internal link from those past keynotes to the selected current summit's speaker and investor information.

The proposed order is hero, VC trust section, YSV introduction, current and past summits, benefits, audience paths, startup participation, past keynotes and current-speaker link, testimonials, FAQs, updates, footer. The preview's update action links to the existing summit update form; it does not create another form instance.

## Source evidence and assets

The official corporate homepage explicitly publishes both **TRUSTED BY TOP VCS** and **PAST KEYNOTE SPEAKERS**. Its public application bundle was read as text to locate the exact original asset references. Fetched JavaScript was never executed.

- Corporate source: https://youngstartup.com/
- Published bundle: https://youngstartup.com/static/js/main.0761bb41.js
- Bundle SHA-256: `68a3ef4b4d0676f475a5ba82e84cc5caaf1a5cb652afb8b2a13485844f9e1050`
- Integrated records and per-asset hashes: `src/data/homepage-proof.json`
- Original local assets: `public/images/homepage-proof/`

The six keynote cards are Peter Thiel (PayPal), Uri Levine (Waze), Bob Metcalfe (3Com), Jeff Hoffman (Priceline), Eric Ly (LinkedIn) and Nick Sears (Android). No keynote edition/year is invented. Eric Ly is presented as a historical co-founder, without repeating the ambiguous source's “CEO” label beside LinkedIn. Bob Metcalfe's company capitalisation is normalized to 3Com. Ram Shriram remains in the complete existing keynote history; his source has a Google/Sherpalo logo mismatch, so he is not included among the six image cards.

All 18 VC logos come from the corporate homepage's general trust collection. The collection does not identify confirmed current-summit attendees, event-specific sponsorship or particular attendance years. The original light wordmarks are retained on a dark background, without redrawing or recolouring.

The current summit reads its dates, venue, location and destinations from the central event record. Past editions use existing records: New York 2026 has a local event page; West 2026 and New England 2025 link to the existing local archive. There are no old-site navigation handoffs in the preview.

The current-event speaker link leads to `/events/vsw27/speakers/` while that edition is featured. The currently approved per-edition participant collection is empty; that page distinguishes recent historical profiles from current-edition information. The prototype does not promote past keynotes or corporate trust logos into the 2027 roster.

## Slider and accessibility behavior

All logos are server-rendered in one list arranged in three rows. Desktop shows four columns; touch screens expose part of the next column. Native horizontal scrolling and a visible scrollbar work without JavaScript. Previous/Next controls move the viewport and use guarded `aria-disabled` states at either end so focused buttons remain focusable. Reduced motion uses immediate scrolling. There is no automatic logo movement and no pause control.

Original image dimensions are set, off-screen images load lazily and the assets are locally hosted. Portraits repeat the adjacent person's name, so their alternative is empty; logos in the trust collection have firm-name alternatives. The site retains the existing video control separately from the removed timer control.

## Maintenance and next step

- `BrandLanding.astro` always renders the VC logo slider after the hero; `proofPreview` controls the additional keynote and summit layout variation.
- `VentureLogoSlider.astro` and `venture-logo-slider.ts` implement the trust section.
- `SummitShowcase.astro` implements current and past events.
- `PastKeynoteSpeakers.astro` implements historical keynote cards and the event-specific CTA.

Use this route for visual review before applying the variation to `/`. Full browser/device and assistive-technology acceptance remain pending; source and automated checks are recorded in QA.md.
