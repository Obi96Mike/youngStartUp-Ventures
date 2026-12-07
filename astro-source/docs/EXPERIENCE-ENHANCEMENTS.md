# Current-event journey and experience enhancements

> **8 December 2026 UI correction:** Event information, programme exploration, pass selection and account setup now remain within the rebuilt website. Older references below to old-site handoffs describe the earlier implementation and are superseded by [UI-NAVIGATION.md](UI-NAVIGATION.md). Published source URLs are retained as editorial evidence.

Implementation handoff · **7 December 2026**

## 1. Purpose and delivery boundary

The site should help a startup understand the current summit, assess its relevance and choose between attending and applying to present. Investors provide relevant participation and credibility; partners market their services to startups and investors through a distinct enquiry route. Preserve the dark design, readable hierarchy and absence of decorative eyebrows.

The current route inventory in `src/data/routes.ts` contains **40 unique reachable content routes and 39 sitemap-eligible routes**: the original 37, `/signup/`, and one application page for each existing event. The signup design preview is excluded from the indexable list and explicitly noindexed. Sitemap eligibility is not a claim that production indexing has been enabled or that search engines have indexed a page.

This document records the enhancement contract. Final release checks belong to the matching build; browser and manual acceptance remain pending. Analytics described below are an integration plan, not implemented reporting or measured conversion improvement.

## 2. The current-event path

`src/data/site.ts` selects the featured eligible summit; `src/data/navigation.ts` supplies its destinations. The top summit strip remains above the YSV navigation and leads to `/events/vsw27/`. The Summits menu exposes current-event shortcuts, all summits and past editions. Mobile navigation retains the same choices.

| Visitor intent | Path and meaningful next step |
|---|---|
| Explore the event | Home/top strip/navigation → `/events/vsw27/` → people, programme, sectors and practical information. |
| Attend as a startup | Overview → `/events/vsw27/registration/` → compare inclusions and quantities → official startup registration. |
| Present a company | Overview/startup content → `/events/vsw27/apply/` → preparation and participation explanation → official account portal. |
| Participate as an investor | `/investors/` → relevant edition context → verified registration category or investor enquiry. |
| Sponsor or market services | `/partners/` or event partners → audience, objectives and format → partnership enquiry. |

The event application page explains account creation, company-profile completion and applying for the chosen summit. Its real-account action leads to `https://account.youngstartup.com/signup`; existing applicants use the known portal root. The link does not automatically select an event. `/signup/` is a review aid, not a required step in the real application journey.

Use the approved taglines where appropriate: “Accelerate Your Capital Raise.”, “Get Noticed | Get Funded | Grow Faster.” and “Where Innovation Meets Capital”. Attendance, presentation selection and meeting access remain separate propositions. Closed, cancelled or postponed editions must not expose an active purchase/application promise.

## 3. Benchmark evidence and adaptation

The following observations come from official public pages, not conversion experiments:

| Official evidence | Proposed YSV adaptation |
|---|---|
| [Bits & Pretzels](https://www.bitsandpretzels.com/) presents current-event identity and a role → goal → relevant-format path. Its [checkout](https://www.bitsandpretzels.com/checkout) distinguishes categories, eligibility and inclusions. | Explain what founders can do and why each participation option fits; retain clear comparison and provider handoff. |
| [TechBBQ](https://techbbq.dk/) groups programme, speakers, partners, guide and tickets under its current edition. [Startup content](https://techbbq.dk/startups/) separates exhibiting, pitching and growth programmes. | Make the current summit easy to reach globally, while keeping the organisation’s startup/investor/partner routes useful. |
| [TechBBQ speakers](https://techbbq.dk/speakers/) distinguish the displayed 2026 archive from 2027, with search and categories. [Bits speakers](https://www.bitsandpretzels.com/speakers) are labelled as former speakers. | Preserve historical evidence separately from a confirmed current roster. Do not copy another organiser’s announcement status into YSV. |
| [Slush’s directory](https://slush.org/audience/speakers) links to edition-specific biographies, including [Sonya Huang](https://slush.org/2026-speakers/sonya-huang). | Offer useful, sourced profile detail. A company-website link is a proposed enhancement, not a feature verified on every benchmark biography. |
| [South Summit Madrid](https://www.southsummit.io/content/madrid) separates tickets from its [startup competition](https://www.southsummit.io/en/content/startup-competition), and explains attendance without competing. | Keep attendance and presentation routes explicit throughout the funnel. |

Do not import competitor statistics, prices, guarantees, deadline mechanics or programme entitlements. Some retrieved pages contain mixed edition content. These patterns support clearer decisions; no landing-page-view or conversion uplift is established.

## 4. Current YSV content and commercial boundaries

The [official West overview](https://youngstartup.com/events/vsw27/) identifies May 18–19, 2027 and Silicon Valley. Its featured investors are from a recent summit, not a verified 2027 attendance list. Preserve the source scope, full sector detail and Gold/Platinum meeting-service explanation. The planned selection of Top Innovators must not become an already-confirmed company count.

Keep the dated offer snapshot in `src/data/event-content.ts` and `docs/OFFER-SNAPSHOT.md`: Silver and Gold are individual-ticket options; Platinum includes three attendees. The registration crawler’s repeated three-ticket label is the previously documented hidden-markup issue, not fresh evidence of changed quantities. Final quantity, currency, fees, availability and terms still require review in official registration.

Unverified original West agenda/partner deep links use the verified event-overview fallback. Existing verified venue and registration destinations remain. The rebuilt internal pages are not proof of corresponding original-site URLs.

## 5. Signup design preview

The indexed [account portal](https://account.youngstartup.com/) showed required First name, Last name, Email, Company stage, Password and Confirm password fields, plus optional “Referred by? (Sponsor, Industry Partner, etc)”. Password guidance specifies eight or more characters with uppercase, lowercase, numeric and special characters.

The original stage/referral controls were selects, but their option values were not recovered. `src/pages/signup/index.astro` deliberately uses explained text inputs for the preview. Do not invent enums, country/business requirements, legal acceptance language or reset URLs and present them as observed originals.

`src/scripts/signup-preview.ts` performs browser-only checks. No account is created and no form details are sent or saved; sample passwords are cleared after each check. Its success message is a preview result. Production authentication, verified enums, account recovery, legal destinations and backend rules remain separate integration work. Direct signup retrieval was a JavaScript shell/HTTP403; this was not a completed live account audit.

## 6. Investor-card content contract

`PersonCard.astro`/`PersonCards.astro` support consistent profile presentation, with `PersonDialog.astro` and an inline fallback for detailed reading. Edit supplemental historical content in `src/data/investor-profile-details.json`; `src/data/investor-profiles.ts` composes it with the preserved West and NY source records. Confirmed-edition records remain in `src/data/event-content.ts`. The contract distinguishes:

- **Identity/context:** name, firm, verified role, edition, publication/confirmation state and source/check date.
- **Biography:** optional factual text with its own source; do not generate unsupported investment theses or accomplishments.
- **Company link:** verified HTTPS destination with its own source. Omit absent destinations rather than guessing domains or professional-profile slugs.
- **Media:** nullable portrait and company logo, each with an actual local path, alternative text and dimensions.

The delivered data retains 26 profiles: six New York historical records and 20 West recent-summit records. All 26 have sourced company destinations; 20 have sourced biography summaries. Six extended biographies and all new portrait/logo assets remain editorial inputs.

Historical supplemental records use nullable `image`, `companyLogo`, `biography: { text, source }` and `companyWebsite: { url, label, source }`. `EventParticipant` adds optional `companyLogo`, `biographySource` and `websiteSource` alongside existing fields. Historical listings do not become current confirmations because their cards gain richer styling. Keep existing media; add no synthetic portraits, invented logos or broken placeholders. Missing optional material must leave a complete text-first card; initials are a typographic fallback, not an official company logo.

## 7. Measurement and launch inputs

The following signals require a named analytics/operations owner, an agreed baseline and applicable consent before integration. Markup such as `data-journey` is an integration hook, not an active analytics system.

| Signal | Definition and authority |
|---|---|
| Landing session | Analytics-defined visit beginning on the landing page; distinguish it from advertising-platform page-view metrics. |
| Summit navigation click | User follows the summit strip/menu; record source placement and edition. |
| Pass handoff click | User leaves for official registration; not a purchase. |
| Account handoff click | User leaves for the account portal; not signup, submission or selection. |
| Completed application | Trusted application service records receipt, deduplicated by its reference. |
| Paid order/refund | Trusted ticketing/payment event, using its transaction reference. |
| Qualified enquiry | Responsible operations team receives and qualifies the investor/partner enquiry. |

Exclude form contents, email addresses and passwords from event payloads. Compare equivalent acquisition channels, devices, event phases and consent populations. Treat changes as hypotheses until measured.

Before production release, obtain the approved current agenda/participants/partners, sourced biographies and company destinations, actual local media, signup enums and account/legal integration, confirmed application/checkout terms, working lead/subscription receivers and analytics ownership. Complete keyboard, screen-reader, mobile, zoom/reflow, consent and external-journey testing on the final build. No fictitious assets or unverified programme claims are required to finish these inputs.
