# YSV homepage and event landing

Updated 8 December 2026. This direction supersedes the earlier shared homepage/current-event overview.

## Homepage purpose

The homepage explains what youngStartup Ventures does across its Venture Summit series: connecting startups, investors and strategic partners through company presentations, investor perspectives and networking. Startups remain the primary audience. Investors and partners have clear participation paths.

The video hero retains “Where Innovation Meets Capital” and general YSV introductory copy. Its main actions are “Explore Venture Summits” and “Present your startup”. Venture Summit West 2027 remains in a compact hero feature with dates, venue, ticket link and a days-to-summit counter, as well as in the top announcement and one contained current-event feature further down the page.

The remaining homepage sections cover YSV’s purpose, why to attend, who attends, presenting a startup, historical investor profiles, shared testimonials, general FAQs and general updates. The homepage no longer repeats West-specific audience targets, pass tiers, full programme or a standalone venue section.

## General FAQs

The homepage answers:
1. Who should attend Venture Summits?
2. Why should I attend a Venture Summit?
3. Can I attend without presenting my company?
4. How can my startup apply to present?
5. What types of investors take part?
6. How can I connect with investors and other attendees?
7. Can sponsors, partners and service providers participate?
8. Where can I find upcoming summits and ticket information?

The general FAQ page also leads with audience and benefits. Copy is adapted from official YSV descriptions and FAQ topics; dates, ticket entitlements, refund terms, prices and individual-edition counts are not generalized across the series.

Sources reviewed:
- https://youngstartup.com/about-us
- https://youngstartup.com/events/nyvs26/faq
- https://www.youngstartup.com/upcoming/startups
- https://youngstartup.com/events/vsw27/

## Light and dark section rhythm

| Area | Treatment |
| --- | --- |
| Header and full-width video hero | Dark with light text and crimson actions |
| YSV introduction | Warm white #F3F1EC |
| Current summit feature and benefits | Dark / charcoal |
| Who should attend | Warm white #F3F1EC |
| Startup and investor community | Dark |
| Shared testimonials | Graphite #282D33 |
| General FAQs | Warm white #F3F1EC |
| Closing action and footer | Graphite / dark |

Light sections scope their text and focus colours: #111312 primary text, #4D5456 supporting text, #C7CBC7 separators and #8E1726 focus/hover. Calculated contrast on warm white is 16.53:1 for primary text, 6.84:1 for supporting text and 8.09:1 for focus colour. These calculations do not establish complete rendered accessibility conformance.

No decorative eyebrows or generic photograph captions appear on the landing pages. “Scenes from past Venture Summits” was removed from the hero. Testimonial attributions and historical investor context remain because they identify the evidence being shown.

## Countdown and media

The countdown measures calendar days in the event’s timezone. It does not assume an unverified opening hour. It renders on the server and updates in the browser without animated ticking or live-region announcements. Opening-day, in-progress, ended, postponed and cancelled states are handled explicitly.

The existing locally hosted desktop/mobile clips and motion controls remain; see LANDING-MEDIA.md. Reduced motion and Save-Data avoid automatic video loading. User Pause persists through viewport and visibility changes. The video falls back to the still image on error. No third-party player is embedded.

The announcement strip retains its user-requested hover/focus/reduced-motion behaviour. Its missing persistent pause mechanism remains a WCAG 2.2.2 review item. This update is not a full WCAG conformance claim.

## Routes and SEO

The homepage and Venture Summit West overview have separate content, titles and self-referencing canonical URLs. The homepage carries YSV organisation metadata; the event overview carries Event metadata with its own URL. Summit overview links resolve to `/events/{id}/` throughout the rebuilt UI. There are 40 declared public routes and 39 sitemap-eligible routes; the signup design preview remains excluded. The review site remains noindexed.

## Maintenance

- Brand homepage body: `src/components/BrandLanding.astro`
- General FAQs and event facts: `src/data/site.ts`
- Shared video hero: `src/components/HomeHero.astro`
- Countdown: `src/components/SummitCountdown.astro` and `src/lib/summit-countdown.ts`
- Detailed current-event landing: `src/components/CurrentSummitLanding.astro` and `src/data/landing-content.ts`
- Testimonials: `src/data/testimonials.json`
- Investor details/assets: `src/data/investor-profile-details.json`

Historical investor profiles remain explicitly identified. Confirmed current-edition portraits, company logos and participation details can replace them when supplied. Forms remain validation-only in the review, without purchases, account creation, message delivery or subscriptions.

## Verification

Astro diagnostics: 98 files, zero errors/warnings/hints. Standalone build passed. Route audit: 40 pages, 246 anchors, 12 forms, 160 footer social destinations and zero old-site navigation links. Review export: 49 page/endpoint entries, 34 assets, 148 verified inline-script CSP hashes. Worker validation: 106 requests passed, including seven video-range cases. Fourteen pure countdown date/state checks passed, including Pacific midnight, DST and event lifecycle states.

Source review found no light-on-light text conflicts in the new white sections. Rendered-browser, real-device playback and assistive-technology acceptance remain pending.
