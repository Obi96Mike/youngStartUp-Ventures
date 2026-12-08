# YSV homepage and event landing

Updated 8 December 2026. This direction supersedes the earlier shared homepage/current-event overview.

## Homepage purpose

The homepage explains what youngStartup Ventures does across its Venture Summit series: connecting startups, investors and strategic partners through company presentations, investor perspectives and networking. Startups remain the primary audience. Investors and partners have clear participation paths.

The video hero retains “Where Innovation Meets Capital” and general YSV introductory copy. Its main actions are “Explore Venture Summits” and “Present your startup”. Venture Summit West 2027 remains in a compact hero feature with dates, venue, ticket link and a days/hours/minutes/seconds countdown, as well as in the top announcement and one contained current-event feature further down the page.

The remaining homepage sections cover YSV’s purpose, why to attend, who attends, presenting a startup, historical investor profiles, shared testimonials, general FAQs and general updates. The homepage no longer repeats West-specific audience targets, pass tiers, full programme or a standalone venue section.

The original transparent Venture Summit West PNG appears directly above “Venture Summit West 2027” inside the hero's event block, including its compact homepage feature. `heroLogo` is a separate event field so this placement does not alter the navigation mark. The same locally hosted asset is used in the West event hero. See LANDING-MEDIA.md for provenance.

## FAQs by audience

The homepage presents four audience selectors with three key questions per group. Native disclosures expand the answers. The complete `/faq/` page keeps all four groups visible with audience jump navigation and 28 answers:

| Audience | Full answers | Key topics |
| --- | --- | --- |
| Attendees | 8 | Who attends, value, experience, passes, networking, venue, accessibility and booking changes |
| Startup founders | 8 | Attend or present, application, value, company fit, preparation, fees and attendance support |
| Investors | 6 | Eligibility, value, connections, company fit, current participants and programme contributions |
| Partners & sponsors | 6 | Audience fit, value, enquiries, formats, package terms and the distinct startup route |

Copy is adapted from official YSV descriptions and FAQ topics; dates, ticket entitlements, refund terms, prices and individual-edition counts are not generalized across the series. TechBBQ and Slush inform audience grouping; Bits & Pretzels informs placing practical startup questions within the startup journey. Competitor policies are not used as YSV policies. The two homepage selector widgets enhance ordinary links and server-rendered content; all groups remain readable without JavaScript.

Sources reviewed:
- https://youngstartup.com/about-us
- https://youngstartup.com/events/nyvs26/faq
- https://www.youngstartup.com/upcoming/startups
- https://youngstartup.com/events/vsw27/
- https://www.youngstartup.com/events/nevs25/partners
- https://techbbq.dk/faq/
- https://slush.org/faq/
- https://www.bitsandpretzels.com/startups

## Homepage interaction direction

The user requested more interactivity inspired by TechBBQ and Slush, followed by a section-by-section review. This pass adds a focused layer to the existing structure:

| Section | Interaction | Purpose |
| --- | --- | --- |
| Hero | Four-part countdown | Make the current event approachable and time-specific |
| Why attend | Native benefit disclosures with relevant internal next steps | Let visitors explore the value that matters to them |
| Community | Three audience selectors with role-specific copy and actions | Help founders, investors and partners choose their route |
| Investor profiles | Existing accessible profile dialogs and no-JS disclosures | Explore people and firms without leaving the rebuilt UI |
| Testimonials | Manual Previous/Next browsing on the homepage; no automatic rotation | Read each attributed account at the visitor's pace |
| FAQs | Four audience selectors plus native question disclosures | Find relevant answers quickly |
| Section entrances | One-time 12px movement for selected off-screen headings/content | Add gentle pacing without concealing content or controlling scroll |
| Footer | LinkedIn, YouTube, Facebook and Instagram SVG links | Provide direct, recognisable social destinations |

Reduced-motion preferences disable entrance movement. Content is visible before scripts run; native controls and all server-rendered routes remain available. The hero and announcement retain their established motion behavior. Keyboard focus, touch targets and selected-state underlining support the new controls without relying on red/green distinctions.

Current official competitor homepage evidence: TechBBQ exposes event/audience navigation, a Play Reel entry, speaker previews and ticket-category choices. Slush links opening benefits to investors, speakers, meetings and event information, and exposes expandable homepage FAQs. These observations justify useful interactions; text retrieval does not establish their precise animation behavior or measured conversion impact.

- https://techbbq.dk/
- https://slush.org/

The original YSV adaptation does not copy competitor claims, numbers, event entitlements or visual branding. Review order: hero/current-event panel, introduction, current summit feature, benefits, audience paths, startup section, investor profiles, testimonials, FAQs, updates, footer. Work through one section at a time after this baseline.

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

Venture Summit West's countdown uses the owner-approved working target of **18 May 2027 at 4:00 p.m. Pacific**, encoded as `2027-05-18T16:00:00-07:00`. The label explicitly says **planned** because the owner's “4PM ish” guidance is not a confirmed agenda time. Calendar reminders and Event metadata retain date-only values. Change the two countdown fields together when the final opening time is confirmed.

The countdown renders four units on the server and recalculates against the fixed instant every second while the page is visible. It does not flash or announce each update to screen readers. Its visible Pause/Resume control was removed at the owner's explicit request on 8 December 2026. Opening, ended, postponed, cancelled and unavailable states are handled. Other editions without an explicit target retain the date-only calendar-day fallback.

The existing locally hosted desktop/mobile clips and motion controls remain; see LANDING-MEDIA.md. Reduced motion and Save-Data avoid automatic video loading. User Pause persists through viewport and visibility changes. The video falls back to the still image on error. No third-party player is embedded.

The announcement strip retains its user-requested hover/focus/reduced-motion behaviour. Its missing persistent pause mechanism, and the countdown's automatically updating seconds without a user stop control, remain WCAG 2.2.2 review items. This update is not a full WCAG conformance claim.

## Routes and SEO

The homepage and Venture Summit West overview have separate content, titles and self-referencing canonical URLs. The homepage carries YSV organisation metadata; the event overview carries Event metadata with its own URL. Summit overview links resolve to `/events/{id}/` throughout the rebuilt UI. There are 40 declared public routes and 39 sitemap-eligible routes; the signup design preview remains excluded. The review site remains noindexed.

## Maintenance

- Brand homepage body: `src/components/BrandLanding.astro`
- Audience FAQs: `src/data/audience-faqs.ts`
- Event facts and countdown target: `src/data/site.ts`
- Audience paths: `src/components/AudiencePaths.astro` and `src/scripts/audience-paths.ts`
- Homepage motion: `src/scripts/home-interactions.ts`
- Testimonial browsing: `src/components/Testimonials.astro` and `src/scripts/testimonial-carousel.ts`
- Footer icons: `src/components/SocialIcon.astro` and `src/data/social.ts`
- Shared video hero: `src/components/HomeHero.astro`
- Countdown: `src/components/SummitCountdown.astro` and `src/lib/summit-countdown.ts`
- Detailed current-event landing: `src/components/CurrentSummitLanding.astro` and `src/data/landing-content.ts`
- Testimonials: `src/data/testimonials.json`
- Investor details/assets: `src/data/investor-profile-details.json`

Historical investor profiles remain explicitly identified. Confirmed current-edition portraits, company logos and participation details can replace them when supplied. Forms remain validation-only in the review, without purchases, account creation, message delivery or subscriptions.

## Verification

See the latest entry in QA.md for build and behavioral results. Source checks and automated handler/controller checks do not establish rendered-browser, real-device or assistive-technology acceptance. Those reviews remain pending. The review has not been assessed as a complete WCAG conformance audit.
