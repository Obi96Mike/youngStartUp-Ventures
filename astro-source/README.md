# youngStartup Ventures — Astro website

A fresh website built from the chat decisions, the YSV Website Rebuild Blueprint and the Content Migration Audit. The complete current specification is [Website rebuild](docs/WEBSITE-REBUILD.md). The project uses Astro 7.4.14, TypeScript and the standalone Node adapter. Its default is a dark, startup-focused local preview, with authentic YSV images and source-dated historical investor records.

## Start on your Mac Desktop

1. Extract the downloaded ZIP. It contains a folder named `ysv-website`.
2. Move that folder onto your Desktop.
3. Install Node.js **24 or newer** from [nodejs.org](https://nodejs.org/en/download) if it is not already installed. The project was built and checked on Node 24.22.3.
4. Open Terminal and run:

```sh
cd "$HOME/Desktop/ysv-website"
bash Start-YSV.command
```

The launcher installs dependencies on the first run, starts the site at **http://127.0.0.1:4321/** and opens your browser after its health check succeeds. It binds to your computer's loopback address. Keep Terminal open while using the website. Press **Control+C** in Terminal to stop it. Run the same command to start it again.

If Terminal reports that port 4321 is occupied, stop your other development process or use the manual command with another port. The launcher does not terminate other applications or silently switch ports. If another YSV copy is already running, it asks you to stop that process before launching this folder.

The folder also contains `Start-YSV.command`, which can be launched from Finder where your Mac permits local command files. The Terminal command above is the consistent way to start it. Do not enter your administrator password; this project does not require `sudo` or an administrator installation.

### Windows Desktop

Extract the ZIP and move `ysv-website` to your Desktop. Install Node.js 24 or newer, then double-click **`Start-YSV.cmd`** in that folder. Keep its terminal window open while using the website. The same local address and Control+C shutdown apply.

You can also open a terminal in the extracted folder and run `npm ci`, followed by `npm run dev -- --host 127.0.0.1 --port 4321`. The app source is portable; native macOS and Windows startup have not been executed in the Linux build environment.

### Manual commands

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 4321
```

Use `npm ci` again if the dependency lockfile changes. Do not copy `node_modules` between Linux and macOS; the source archive deliberately excludes it.

To build and run the standalone server:

```sh
npm run build
```

Then, in the same folder:

```sh
HOST=127.0.0.1 PORT=4321 npm start
```

`npm start` reads a local `.env` file if present. See `.env.example` for the supported settings. Copy the example only if you do not already have a local environment file; preserve any existing secrets.

## Included pages

There are **40 reachable content routes**, with **39 sitemap-eligible routes**, plus error, calendar and API endpoints:

| Area | Routes |
| --- | --- |
| Home and summits | `/`, `/summits/` |
| Startups | `/startups/`, `/startups/apply/`, `/startups/venture-nurturing/` |
| Supporting participation | `/investors/`, `/partners/`, `/contact-us/` |
| Company and community | `/about-us/`, `/alumni/`, `/testimonials/`, `/media/`, `/faq/` |
| Resources | `/resources/` and three complete preparation guides |
| Account design | `/signup/`, a noindex browser-only design preview |
| Policies | `/privacy/`, `/cookies/`, `/terms/`, `/accessibility/` |
| Venture Summit West 2027 | Overview, investors/speakers, agenda, passes, venue, FAQs, partners, startup participation and application guide |
| New York Venture Summit 2026 | The same nine sections, with historical context and closed participation states |

The upcoming summit strip sits **above** the youngStartup Ventures logo and global navigation. It includes a live-text Venture Summit [West] wordmark, dates, location and a link to the summit. The global navigation is **Summits, Startups, Investors, Partners, Resources, About, Get Tickets**. Every event exposes all eight sections, with an **Explore this summit** disclosure on mobile. The main startup actions are **Get Startup Tickets** and **Apply to Present**. Decorative eyebrows are omitted throughout the templates.

The first paired homepage/event design pass is recorded in [Design pass 01](docs/DESIGN-PASS-01.md). It retains existing media and refines the event panel, contextual summit-strip actions, local event navigation and mobile reading order.

The subsequent [UI navigation update](docs/UI-NAVIGATION.md) keeps event details, programme exploration, pass selection and account setup within this interface. It removes visitor links back to the old YSV site and adds the published social profiles to the shared footer.

## What works locally

- Responsive page layouts, global navigation, mobile menu and event navigation.
- Native FAQ disclosures and searchable investor cards with accessible profile dialogs, company links and inline fallbacks.
- A clear current-event path, edition-specific application guides and breadcrumbs.
- A dark signup design preview with browser-only validation and local account-support links; no account creation.
- A shared 13-record testimonial catalogue with contextual selections, labelled directory filters and optional local portraits/videos.
- Seven distinctly historical keynote names and nine historical summit records with year/series filters.
- Editable, validated edition-specific agenda, confirmed people, partner tiers and practical venue records; unrecovered current records remain empty without broken media placeholders.
- Startup offer comparison with a dated price snapshot, local pass selector and selection summary; no order or payment.
- Application guidance leading to the local signup design and support information.
- LinkedIn, X / Twitter, YouTube and Facebook links in the shared footer.
- Contact, sponsor, investor, event-update and newsletter forms with server validation.
- Private local SQLite receipts, duplicate prevention, retry handling and useful field errors.
- Optional HTTPS webhook delivery with acceptance/error semantics and stable idempotency references.
- Consent choices, a keyboard-accessible settings dialog, persistence, withdrawal and blocked-storage handling.
- Event-timezone-aware promotion and an empty state when no upcoming event remains.
- Calendar-date downloads, metadata, social image, canonical URLs, event, organisation and breadcrumb structured data, sitemap and robots controls.
- Security response headers and Astro-generated CSP hashes in production builds.

### Local form receipts are not delivery

This section describes lead-enquiry forms only. The signup preview never stores or delivers credentials.

The default mode is `YSV_FORM_MODE=local`. A valid submission is stored privately in **`data/leads.sqlite`** on the computer running the server. The form explicitly says it is a local receipt: no message is sent to YSV, no email is issued, and no real subscription is created. Use fictional information for testing. The supplied archive contains no submitted records or credentials.

For connected forms, configure an approved HTTPS receiver and set `YSV_FORM_MODE=webhook`. A successful receiver response means acceptance under the documented contract; it does not independently prove an email was sent or a marketing subscription activated. See [the launch guide](docs/LAUNCH.md).

## Content and assets

The copy retains useful YSV programme names and wording, with adapted body content. The three preparation guides are original drafts created for this rebuild. West's event directory contains the 20 people and firms listed on its official overview under the recent-summit heading; these are explicitly historical examples, not confirmed 2027 attendees. New York profiles retain their own edition label. The West startup page includes the source's seven sector groups, 54 specialisms and eight separate Seed Stage focus areas.

Real YSV event photography and a logo derivative are included. Their photographed editions have not been established, so captions identify general YSV event scenes. You can replace these with your fresh approved assets while preserving dimensions and relevant alt text.

- [Experience enhancements](docs/EXPERIENCE-ENHANCEMENTS.md): current-event paths, Bits & Pretzels/allied benchmarks, VC cards, signup and measurement boundaries.
- [Editing guide](docs/EDITING.md): exact files for text, events, images, navigation and design.
- [Full rebuild specification](docs/WEBSITE-REBUILD.md): agreed design, navigation, all page requirements, content architecture, acceptance and release sequence.
- [Testimonial guide](docs/TESTIMONIALS.md): shared accounts, publication context, filters and adding local portrait/video files.
- [Event data guide](docs/EVENT-DATA.md): exact fields for agenda, confirmed people, partners, venue operations and offers.
- [Organisation content guide](docs/ORGANISATION-CONTENT.md): historical keynotes, archive scope, source records and unpublished claims.
- [Content sources](docs/CONTENT-SOURCES.md): image and historical participant provenance.
- [Event experience](docs/EVENT-EXPERIENCE.md): event content map, competitor findings, accessibility requirements and details still requiring current confirmation.
- [Offer snapshot](docs/OFFER-SNAPSHOT.md): observed prices, benefits and unverified commercial details.
- [Launch guide](docs/LAUNCH.md): integrations, policies, deployment and operating requirements.
- [Verification record](docs/QA.md): checks performed and remaining validation.

Content is maintained in the repository. A CMS, lead-management dashboard and custom investor-matching platform are not part of this local project. Ticketing and account setup remain local design previews until connected services are implemented.

## Checks

```sh
npm run check
npm test
npm run build
npm run audit:routes
```

Run the route audit after a successful build. It exercises the built Node handler without opening a listening server. Automated checks supplement browser and assistive-technology testing; they are not a WCAG certificate.

## Before public launch

This build defaults to **noindex** and blocks crawling in its robots response. Keep `PUBLIC_SITE_LIVE=false` while reviewing. A public release needs approved event/offer data, production notices, a tested receiver and email workflow, connected registration and application journeys, accessibility assessment, and deployment/operating ownership.

Before changing the live domain, implement connected registration and application journeys inside this interface and preserve existing customer account and booking access. This frontend does not migrate account data or complete commercial transactions.

A separate hosted review is available at [ysv-website-review.cyborgonacid.chatgpt.site](https://ysv-website-review.cyborgonacid.chatgpt.site). It validates test form entries without storing or sending them. This download is the standalone local Astro project and uses the local receipt behaviour described above. You can run it without connecting a hosting, CRM or analytics account.
