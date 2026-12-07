# Verification record

Reviewed **7 December 2026**. This record applies to the source supplied in the YSV Astro website download. The build environment was Linux with Node **24.22.3**, Astro **7.4.14** and `@astrojs/node` **11.1.15**. No public deployment, live commercial transaction or message delivery was performed.

## Completed checks

| Check | Result | Scope |
| --- | --- | --- |
| `npm run check` | Passed: 51 files, 0 errors, 0 warnings, 0 hints | Astro and TypeScript diagnostics |
| `npm test` | Passed: 20 tests | Server validation, private local receipts, origin checks, payload limits, honeypot, rate limits, idempotency, mocked webhook acceptance/failure, native form responses and event lifecycle |
| `npm run build` | Passed | Standalone Node production build |
| `npm run audit:routes` | Passed: 77 handler requests | Built pages, destinations, anchors, assets, metadata, endpoints and integrated form storage |
| Launcher syntax | Passed | `node --check scripts/start-local.mjs` and `bash -n Start-YSV.command` |
| Launcher review | Completed | Quoted paths, Node prerequisite, official installed CLI options, health readiness and explicit port-conflict handling |
| Desktop visual review | Completed for selected pages | Homepage, startup pass comparison, dark appearance, authentic imagery and primary actions |
| Consent browser spot checks | Passed for the exercised flow | Reject optional choices, persistence across navigation, reopen settings, unchecked optional categories, Escape close and focus return |

The npm client printed a warning about the execution environment's `http-proxy` configuration. It did not cause a failed command and is not a project configuration setting.

## Built route and integration audit

The audit imports the generated Node handler with automatic server startup disabled. It prevents both network fetches and listening servers during the run. Its fictional form records use a separate temporary directory, which is removed afterward.

| Item | Verified count or result |
| --- | --- |
| Public content pages | 37 direct successful responses |
| Internal link destinations | 38 |
| Linked anchors | 119 |
| Referenced assets | 22 |
| Rendered lead forms | 12, all using `POST /api/leads/` |
| Missing routes | 4 genuine 404 responses with noindex |
| Form POST checks | 8 |
| Startup health check | Correct application/status response and no-store |
| Private form listing | GET is rejected with 405 |
| Supporting endpoints | Robots, sitemap and calendar files passed |
| Temporary fixture cleanup | Confirmed |

The eight POST checks cover contact, partner, investor, summit-update and newsletter requests; a same-reference retry; missing subscription permission; and a native HTML form submission. The audit checks the resulting private records and truthful local receipt responses. It does not contact the configured production receiver.

During browser review, the form action lacked the trailing slash required by the routing configuration. That was corrected to `/api/leads/`. The integrated compiled-handler POST checks passed after the correction. A complete post-correction browser submission was not observed because further browser interaction was blocked.

## Accessibility scope

The implementation includes semantic headings and landmarks, a skip link, explicit form labels and error summaries, visible focus, native dialogs and disclosures, reduced-motion styling, descriptive image alternatives and consent controls with equally discoverable accept/reject choices. Mobile breakpoints and horizontal table handling are implemented.

These features and the checks above do **not** establish WCAG 2.2 AA conformance. Further cloud-browser interaction was blocked after the desktop and consent checks. The following remain to be exercised on the local final build:

- Mobile layouts and complete mobile tasks, including the menu, forms and ticket comparison.
- Keyboard traversal through every template and error state.
- Screen-reader announcements, landmarks, forms and dialog interactions.
- Text scaling, 400% zoom/reflow, text spacing, target spacing and rendered contrast.
- Browser form submission and recovery after the trailing-slash fix.
- Consent expiry, blocked-storage behavior and cross-tab changes in real browsers.
- Production CSP behavior with all interactive components.

No accessibility score or certification is claimed. Record findings against actual tasks and fix them before declaring public conformance.

## Platform and external-service limits

The website was built and tested on Linux. The macOS and Windows launchers are provided, but have not been executed on those operating systems. They require Node 24 or newer and internet access for the first dependency installation. The archive excludes platform-specific installed dependencies so each laptop installs the correct versions from the lockfile.

Ticket purchase and presentation application links hand off to existing YSV services. Their complete journeys, production routing preservation, final checkout amounts, receipts and provider-side acceptance require separate validation. The connected webhook path was tested with controlled responses, not a real email or CRM system.

Keep the default local form mode and preview noindex settings until the relevant operating requirements in [LAUNCH.md](LAUNCH.md) are complete.


## Navigation update

The header now includes the selected upcoming summit's name, dates, venue and compact location, with one link to its overview. The mobile menu includes the full venue and city. The ticket destination uses the same selected event. Measured header offsets replace fixed anchor/sidebar offsets, and short viewports use a nonsticky header.

The Astro diagnostics and production build passed for this change. The hosted preview's integration check passed across all 37 public pages, assets and supporting endpoints. The responsive implementation received a source review; no new browser-based mobile or keyboard check is claimed.
