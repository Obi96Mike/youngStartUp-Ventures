# Future testimonial integrations

## Current state

The homepage and `/testimonials/` use the existing sourced YSV collection documented in [TESTIMONIALS.md](./TESTIMONIALS.md). No Trustpilot profile, Business Unit ID, credentials or verified YSV Trustpilot reviews were supplied. There is no live Trustpilot connection, external request, widget, scheduler or rating display in this preparation.

`src/lib/testimonial-integrations.ts` adds a separate provider-native review contract, an explicitly disabled configuration and a pure freshness gate. It has no side effects or dependencies. The current build requires no Trustpilot account.

The existing `TestimonialFeed` describes editorial accounts with published organisations and source-event collections. Native review-provider records must remain separate: do not invent an organisation, job title, summit edition or experience date to fit that schema. Do not relabel the existing YSV collection as Trustpilot reviews.

## Two supported activation routes

| Route | Use | Required later |
| --- | --- | --- |
| Official TrustBox | The simplest supported automated display, using available widget layouts | Verified YSV business profile, business-account access and the account-generated widget configuration |
| Custom API display | Keep a bespoke YSV presentation | API module entitlement, verified Business Unit ID, server-only credentials, cache, refresh/deletion jobs and a dedicated provider renderer |

Trustpilot offers responsive widgets with light/dark options. Custom integration access requires a Trustpilot Business account with the appropriate API module. Confirm the account's available features before choosing a route. [1][2]

## Custom API requirements

Trustpilot's custom-widget guidance requires API calls on the server, a cache, updates at least every 24 hours and clear disclosure of any review filtering. It recommends a 30–60 minute refresh; webhooks can trigger refreshes. API keys must never reach browser code. The guidance also requires blocking designated AI training crawlers from the review content. [3]

The API module documentation requires reflecting Trustpilot deletions and checking for deletions at least every 28 days. Fresh data must also reflect review edits. Recheck the current service-review integration and brand guidelines before activation; the custom-widget guide links to the full requirements. [3][4]

Use the public business/review endpoints for display. They require an API key; private customer email addresses and order references are not needed. Resolve the official business identity once, rather than guessing a profile or repeatedly searching for an ID. [5]

## Implementation sequence

1. Verify YSV's official business-profile URL and Business Unit ID with the account owner. Confirm account entitlement and permitted display/branding. Nothing needs to be configured to keep the existing homepage working.
2. Choose an official widget or custom server adapter. For the custom route, put the API key in server-managed secrets; never use a `PUBLIC_` environment variable, public JSON, component prop or browser request. The exported configuration intentionally contains no credential field.
3. Build a server adapter that validates the API response and emits only the public fields in `TrustpilotReviewSnapshot`. Validate the verified business identity, review IDs, HTTPS source links, dates and rating ranges. Deduplicate by provider review ID and discard private or unknown fields. Render text with normal escaping, never arbitrary provider HTML.
4. Preserve provider attribution, review wording, original dates and links. Unknown titles, language or experience dates stay null. The official business-level aggregate is separate from the selected reviews; never calculate a TrustScore from a homepage sample. Confirm exact content/branding rules against the current integration guidelines before publishing.
5. Store the validated snapshot server-side. Schedule refreshes, reconcile edits/deletions and publish each update atomically. Normalise `fetchedAt` and `expiresAt` with `Date#toISOString()`. A static export alone does not provide ongoing refreshes; it needs a scheduled rebuild with equivalent guarantees, a server-backed cache, or the official widget.
6. Run `trustpilotSnapshotFreshness(snapshot)` when serving a custom feed. Only `fresh` snapshots may be displayed. The gate caps freshness at 24 hours even if a snapshot declares a later expiry. `stale`, `future` or `invalid` snapshots must hide provider reviews and aggregates. Do not reset `fetchedAt` after a failed API call. Already-open pages also need expiry handling; this helper does not install a timer.
7. Render a distinct provider section with source links and a visible explanation of the selection. Keep the existing YSV testimonial section as the independent fallback. Do not show Trustpilot marks, stars or a live-sync claim until real, validated provider data is available and display rights are confirmed.
8. Review accessibility, loading performance, privacy/cookie behaviour and the current provider integration/brand rules before enabling the configuration. Do not automatically add `Review` or `AggregateRating` structured data: neither this contract nor a provider import establishes eligibility for search review features.

These are implementation steps, not completed integrations. The freshness helper validates timestamps and age only; TypeScript types are not runtime validation of review payloads. It does not establish authenticity, permission, attribution correctness, source-link ownership or compliance.

## Presentation seam

An optional `feed?: unknown` prop on `Testimonials.astro` can accept a future CMS response **in the existing YSV `TestimonialFeed` shape**, with `validateTestimonialFeed` run before selection/rendering. It should default to the current local JSON.

Do not pass `TrustpilotReviewSnapshot` into that prop. A separate adapter/component must understand provider ratings, source attribution, business identity, filtering disclosure and freshness. The new module is not imported into the current homepage, so the disabled integration cannot change its existing content or make external requests.

## Official sources

Reviewed 9 December 2026. Account entitlements and provider rules should be checked again when activating an integration.

1. TrustBox widgets: https://business.trustpilot.com/features/trustbox-widgets
2. Developer introduction and API access: https://developers.trustpilot.com/introduction
3. Create a custom TrustBox widget using Trustpilot APIs: https://help.trustpilot.com/s/article/Create-a-custom-TrustBox-widget-using-Trustpilot-APIs?language=en_US
4. API module overview, caching and deletion obligations: https://developers.trustpilot.com/api-module-overview
5. Business-unit and public-review endpoints: https://developers.trustpilot.com/business-units-api
