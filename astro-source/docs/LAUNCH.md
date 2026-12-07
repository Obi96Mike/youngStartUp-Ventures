# Launch and operating guide

This repository is a local review build of the new youngStartup Ventures website. It has not been deployed or certified as an operational production service by this guide. The gate for public launch is evidence from the final candidate and the actual receiving systems, not the presence of a button, a successful compile or a configured URL.

## What is implemented

The project uses Astro server rendering, the standalone Node adapter, local content modules and static images. Installed dependencies checked on 7 December 2026 are Astro **7.4.14** and `@astrojs/node` **11.1.15**. `package.json` requires Node 24 or later; the local review runtime was Node **24.22.3**. Preserve the lockfile and test the actual production runtime.

| Area | Current implementation | What it does not establish |
|---|---|---|
| Public content | Repository-managed Astro pages, event data and verified assets | A CMS, editorial permissions or an approved production content workflow |
| Startup tickets | Guidance and links to the existing official registration service | A completed purchase, ticket receipt, final price or revenue reconciliation |
| Presentation applications | Handoff to `account.youngstartup.com` | Correct event preselection, a completed application, selection or a received submission |
| Enquiries and update requests | Server-side validation and private SQLite receipts; local mode by default | Delivery to YSV, an email acknowledgement, a CRM record or an active subscription in local mode |
| Optional connected form mode | HTTPS webhook delivery, with success only after a 2xx response | An already configured or verified production receiver, email workflow, unsubscribe process or lead-response owner |
| Privacy choices | First-party local-storage preferences and a settings dialog | An installed analytics, advertising or third-party consent integration |
| Policies and accessibility | Implementation notices and an accessibility target | Approved legal notices, legal compliance or completed WCAG conformance assessment |
| Hosting | Standalone server build configuration | A deployed environment, domain cutover, persistent production storage, monitoring or rollback verification |

See [CONTENT-SOURCES.md](CONTENT-SOURCES.md) for factual content and image provenance, [OFFER-SNAPSHOT.md](OFFER-SNAPSHOT.md) for the dated startup offer review, and [EDITING.md](EDITING.md) for maintenance instructions.

## Run and review locally

Use a supported Node 24 runtime. Install from the lockfile with `npm ci`. Create a local `.env` from `.env.example` if one does not already exist; do not overwrite an existing environment file containing credentials.

```sh
npm run dev
```

Use the local development address supplied by Astro. The Mac launcher explicitly binds to `127.0.0.1`, so the website is available on that computer only. Keep `PUBLIC_SITE_LIVE=false` and use fictional details when testing local forms. Full Desktop setup instructions are in [README.md](../README.md).

The repository exposes these verification commands:

```sh
npm run check
npm test
npm run build
npm run audit:routes
```

Run them against the final candidate and retain their actual results. Run `audit:routes` after a successful build: it imports the built Node handler, makes in-process requests and removes its isolated temporary form data. It does not start a listening server or contact a production receiver. Functional API tests do not replace browser tests or provider acceptance. The delivered candidate's results are recorded in [QA.md](QA.md).

After building, the standalone service starts with:

```sh
npm start
```

The start script loads `.env` when present and executes `dist/server/entry.mjs`. The production host must support this Node process and the private writable storage required by forms.

## Configuration

| Variable | Current behavior | Release requirement |
|---|---|---|
| `PUBLIC_SITE_LIVE` | Defaults to a non-live state unless its value is exactly `true`. The layout emits `noindex, nofollow` while false. | Keep false for review. Set true only for the approved production build and verify the rendered robots directives. It is read through `import.meta.env`, so rebuild when changing it. |
| `YSV_FORM_MODE` | `local` by default; `webhook` enables the configured receiver. Unsupported values fail closed. | Choose deliberately. Never describe local storage as delivery to YSV. |
| `YSV_LEAD_WEBHOOK_URL` | Connected mode requires an HTTPS URL. Redirects are rejected. | Set the approved receiving endpoint and verify its contract and ownership. |
| `YSV_LEAD_WEBHOOK_TOKEN` | Optional bearer token sent to the receiver when configured. | Use the receiver’s approved authentication mechanism and keep the secret server-side. |
| `YSV_DATA_DIR` | Optional private data directory. Otherwise the store is `data/leads.sqlite` under the server working directory. | Provide persistent, private, writable storage in both local and webhook modes. Do not place it in `public/`, build assets or a public download location. |
| `HOST`, `PORT` | Runtime bindings for the standalone server. | Match the host’s process and reverse-proxy configuration. |

Only values explicitly intended to be public should use the `PUBLIC_` prefix. Do not commit `.env`, lead databases, webhook tokens or real test submissions. Check that the private root `data/` directory is ignored without accidentally ignoring the source-controlled `src/data/` content directory.

The canonical production origin exists in both `astro.config.mjs` and `brand.site` in `src/data/site.ts`. They must agree with the deployed public domain. Validate any trusted proxy/origin configuration in the actual hosting environment.

## Preserve the existing commercial services at cutover

The current official startup registration URL is:

`https://youngstartup.com/events/vsw27/registration/startups`

It shares a domain and route namespace with the new website. Replacing the old frontend without an explicit routing plan can make that link return to the new site, loop or fail. Before cutover, choose and test one supported arrangement: retain the old registration application and its required asset/API routes behind the new host, proxy the approved legacy paths, or move the handoff to a separately verified checkout destination. A `www` hostname is not automatically a separate service if it redirects to the same origin.

Inventory all linked legacy routes, including historical sources and policy/support destinations. Preserve useful archives and approved redirects. A historical information URL must not silently become a new commercial offer.

The application portal uses the separate `account.youngstartup.com` host. Test its selected-event behavior, sign-in/account path, required materials, fees, receipt, error handling and support route. Do not infer event selection from a generic portal link.

## Form receiver and private records

`POST /api/leads/` is the sole public submission endpoint. It accepts the supported enquiry/update kinds, validates fields on the server, checks origin, limits payload size, uses a honeypot, applies bounded in-memory rate controls and records private request references. Those controls require verification behind the intended proxy and deployment topology; in-memory limits are process-local.

Both form modes use SQLite. A local receipt records a request without sending it to YSV. Webhook mode also retains the payload privately to support delivery status, retry and duplicate prevention. The application requests restrictive file permissions; that is not encryption, a retention schedule or a backup policy.

The webhook request contains `schemaVersion`, a stable receipt, submission timestamp and the validated payload. It sends the receipt as `Idempotency-Key` and the configured bearer token when present. A **2xx HTTP response means acceptance under this implementation’s receiver contract**. Redirects, non-2xx responses and an eight-second timeout are treated as unconfirmed delivery. There is no automatic background retry worker; a user retry preserves the relevant reference. The receiving service must deduplicate the stable key, including when it accepted a request before the browser or server timed out.

Before live collection, exercise the receiver using test records for contact, sponsor, investor, event updates and newsletter requests. Verify event and intent routing, optional marketing permission, receipt handling, duplicate prevention, failure/retry behavior, operator notification and the resulting private record. For subscriptions, separately verify the provider’s confirmed state, topic/event scope and unsubscribe process. A webhook acceptance is not proof that an email was sent or a subscription activated.

Assign a lead-response owner and an incident owner. Establish private access, retention/deletion, backup restoration and monitoring for undelivered requests. This build has no lead-management dashboard or automatic purge job. Do not rely on an ephemeral filesystem or an untested multi-instance SQLite arrangement. Ensure failed and local records cannot be mistaken for delivered requests in operational reporting.

## Required release evidence

Record the candidate commit/build, environment, date, reviewer and result for each gate. Assign named owners before release; the roles below are responsibilities to fill, not a claim that someone has already accepted them.

| Gate | Evidence to retain | Responsible role |
|---|---|---|
| Event truth and lifecycle | Verified dates/venues, named editions, independent ticket/application availability, event-timezone behavior and a no-upcoming-event fallback | Content and event operations |
| Startup pass handoff | Correct official checkout destination and preserved routes; offer quantities, currency, fees, eligibility, access, expiry and receipt match the purchased offer | Ticketing owner |
| Presentation handoff | Correct event/application, required materials and charges, receipt, failure path and support routing | Application owner |
| Investor and partner enquiries | Receiver acceptance, correctly routed records, permission fields, notification and response ownership | Partnerships/investor operations |
| Updates and newsletter | Real provider routing, intended topic and event, confirmed subscription semantics and working unsubscribe | Email/CRM owner |
| Historical proof | Source, edition, role at the time, image/quote permission and explicit separation from future confirmations | Content owner |
| Privacy and policies | Approved responsible entity, providers, contacts, retention, purchase-policy links and actual consent inventory | Accountable privacy/legal owner |
| Accessibility | Keyboard, screen reader, contrast, focus, error recovery, zoom/reflow and representative mobile tasks, including external journeys | Accessibility/QA owner |
| SEO and migration | Final HTTP statuses, canonicals, metadata, real social image, redirects, sitemap, robots behavior and production indexability | SEO/engineering owner |
| Runtime and recovery | HTTPS, runtime compatibility, private persistent storage, proxy behavior, headers, monitoring, backup restore and rollback | Engineering/hosting owner |

The current offer review does not verify final checkout currency, taxes or payable fees. Do not add an all-inclusive total, scarcity message, price schema or countdown by extrapolating from [OFFER-SNAPSHOT.md](OFFER-SNAPSHOT.md).

## Privacy, consent and public wording

No optional analytics or advertising service is installed. Accepting an optional category only saves a preference; it does not load a tracker. The local-storage key is `ysv-consent:v1`, and the implemented lifetime is 180 days. That duration is an implementation choice to review with the accountable owner, not a universal legal requirement.

When adding a provider, inventory its actual storage and network behavior, update the notices, change the consent version and require a new choice. Verify a clean session, rejection, acceptance by category, withdrawal, reload, expiry and blocked-storage behavior. Earlier preview permission must not silently enable a new vendor. Forms and commercial handoffs must remain usable with optional tracking rejected.

The current privacy, cookies, terms and accessibility pages intentionally disclose implementation limits. Before public launch, replace draft operating details with approved production information that matches the deployed service. Do not remove the limitation text while leaving the underlying operational gap unresolved. Preserve the dark visual direction and accessible, equally discoverable accept/reject controls.

## Production checks and rollback

Build and test the exact deployment candidate. Confirm source-controlled content and static assets are included. Check that the Open Graph image URL resolves to the intended 1200 × 630 artwork, production canonicals use the correct host, protected preview environments remain non-indexable, and application/API/error pages have appropriate indexing behavior. `noindex` is not access control for a private preview.

Exercise the four priority journeys on the production host after cutover: startup attendance, presentation application, investor participation and partner enquiry. Recheck the event update route independently. Use the receiving system’s receipt or transaction evidence; an outbound link click is only a handoff.

Retain the previous deploy and routing configuration, and document how to restore them without losing private form data. Verify backups and restoration rather than assuming the host provides them. Monitor failed forms, registration/application handoffs, route errors, stale offers and consent failures. Define who receives alerts and who can roll back.

Keep `PUBLIC_SITE_LIVE=false` until the approved public-release conditions are met. Switching the flag changes indexing intent; it does not complete these operational gates.
