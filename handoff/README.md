# youngStartup Ventures — Codex handoff

## Important: source export required

This archive is a **handoff package**, not a full source export. It includes the project instructions, pending Astro changes, a standalone design preview, and reference files recovered from the conversation. The actual existing website source repository was not accessible in the final ChatGPT editing session. Do not use the standalone preview as a replacement for the full website.

Existing published site: https://ysv-website-review.cyborgonacid.chatgpt.site/
Last confirmed published version: 107 (Dec 10, 2026).
Last recorded source commit: `611709e5f1c6b46174404422a0f4f354add36b30` (verify against export).
Framework recorded in project history: Astro. Verify the actual source and lockfile.

## Step 1: Export using Codex

Open Codex in the same ChatGPT account and ask it to export the complete original ChatGPT Site's source code to a local project folder. OpenAI's official Sites help article states that Codex can export source code: https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites . Do not reconstruct the site from the public rendered HTML, screenshots, or the preview in this bundle.

Suggested request: “Export the complete source of my existing ChatGPT Site, youngStartup Ventures — Website Preview, https://ysv-website-review.cyborgonacid.chatgpt.site/ . Save the original Astro source tree and source-controlled assets in a local folder `ysv-website`. Verify which version was exported, preserve the original structure and existing functionality, and do not change the live Site. If the export is unavailable, stop and report the blocker rather than creating a replacement website.”

## Step 2: Add the handoff materials

Copy `AGENTS.md` to the repository root (merge existing instructions rather than overwrite). Keep `pending-updates/` and `references/` available to Codex for integration. They are not intended to be copied wholesale into the site's public directory. Start with a clean baseline commit, install dependencies using the existing lockfile, and run the repository's existing checks and build. Compare the local site with the live preview before making edits.

## Step 3: Integrate the outstanding changes

Follow `AGENTS.md` and `pending-updates/README.md`. Use the existing design system, original content, real portraits and verified assets from the source repository. The prepared Astro components are starting implementations, not already integrated or compiled against the original repository. The original source is required to complete the migration. The three pending changes are (1) same-tab links everywhere, (2) the seven-section Investors redesign with video, and (3) the Partners hero CTA. Preserve every other approved design, including the latest Contact Us hero.

## Inventory

- `AGENTS.md`: current project instructions, including superseding same-tab rule and definitive Investors order.
- `pending-updates/`: prepared Astro components, CSS, JavaScript, audience copy, link audit, standalone HTML preview, two authentic YSV photographs, and integration notes.
- `references/`: supplied images and screenshots from this conversation, including form reference, video layout, About hero, summit card and team card directions.

The standalone HTML preview is for visual review, not a complete page integration or live form. It has illustrative asset reuse and category choices. Source code, database records, hosted uploads outside source control, production secrets, full gallery, and live hosting configuration are not included in this archive. Any data export or service integration must be handled separately and verified. Do not claim that the original Site's preview-only forms are operational, or that reCAPTCHA is connected, without verification.

## Completion criteria

Original exported website runs locally and matches the baseline before changes; pending changes are integrated and tested at desktop, tablet and phone widths; no broken images or routes, no forced new tabs, working video and testimonial controls, valid forms with accurate test-only messaging. Keep the live ChatGPT Site and its URL intact unless the user separately requests a deployment change.
