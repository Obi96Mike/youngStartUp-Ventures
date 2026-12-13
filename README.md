# YSV private website review

This Site provides an owner-only interactive preview of the YSV Astro rebuild. Its pages and assets are exported from the verified desktop project. It preserves the same design, copy, navigation, consent controls, search and event pages.

## Test behaviour

Forms validate the original field rules but do not save submissions, send messages or activate subscriptions. Their confirmation explicitly states that nothing was saved or sent to YSV. Use fictional test information. Ticket and application links lead to the existing official YSV services.

The preview is a dated content snapshot. It is not the live youngstartup.com website. Production indexing is disabled, and access is restricted to the owner through Sites. It does not use analytics, advertising, CRM credentials or external form delivery.

## Source and build

- `astro-source/` contains the downloadable Astro project used for this review.
- `scripts/export-astro.mjs` renders an already built Astro checkout in process, without a listening server.
- `preview/pages.json`, `preview/assets.json` and `preview/videos.json` contain the page, asset and video snapshots. The build combines the two asset files before serving them.
- `preview/form-handler.mjs` provides standard-Web-API test validation, with no persistence or network calls.
- `worker/runtime.mjs` serves the snapshot and validation endpoint.
- `scripts/build-preview.mjs` embeds those inputs into the standalone Worker at `dist/server/index.js`.

The build has no npm dependencies. Run `npm test`, `npm run build`, then `npm run check`. To refresh the snapshot after changing Astro content, first install/build the Astro source, then pass its absolute directory to `node scripts/export-astro.mjs` and rebuild the preview.

Keep this preview private. Hosting, public notices, real commercial handoffs, email delivery and complete accessibility verification remain separate release tasks in the Astro project's launch guide.

## Desktop review

From this folder, run `npm run preview` using Node 24 or later, then open http://127.0.0.1:4321/. The preview uses the checked-in review pages, assets and validation-only form handler. The original published baseline is Git commit `611709e5f1c6b46174404422a0f4f354add36b30` (Site version 107).

Edit Astro pages and components inside `astro-source/`. Install dependencies there with `npm ci` when needed. From the repository root, `npm run refresh` builds Astro, exports the pages and assets and rebuilds the local review. Restart the preview after refreshing. The Astro development server has its own local form-storage mode. Use the root review preview for validation-only form testing.

Project decisions are in [AGENTS.md](AGENTS.md). The [handoff README](handoff/README.md) and accompanying references are retained for context.
