# Homepage and summit design, first pass

Reviewed 8 December 2026

## Scope

This pass develops the relationship between the youngStartup Ventures homepage and the current summit using the existing media. It refines the shared header, paired heroes, event actions, local navigation and mobile reading order. The wider content, profile sources, commercial boundaries and form modes remain as documented in the rebuild specification.

## Design decisions

- The current summit strip stays above the YSV navigation. Its identity leads to the event overview. Its separate action leads to the overview from organisation pages, passes from the current summit, and presentation guidance from the current pass page.
- The homepage introduces the startup proposition. Its event panel identifies the featured summit, dates, venue and participation actions.
- The event hero uses the same visual family, makes the edition explicit and offers startup tickets and presentation guidance.
- Event pages let the full brand header scroll away and keep local event navigation in view. The expanded mobile menu has a bounded, scrollable list so the pinned navigation stays in place. Short viewports use nonsticky navigation.
- The mobile event disclosure identifies the edition and the current section. Breakpoint changes close hidden menus and preserve useful keyboard focus.
- Homepage attendance and presentation choices precede the historical investor examples. New York 2026 records remain labelled as historical.
- Typography, red accents, dark surfaces and real text provide the structure. No decorative eyebrows, fabricated statistics or substitute logos are introduced.

## Assets retained

The public asset directory is unchanged. The existing YSV wordmark and event photography remain usable. The summit's live-text wordmark remains in place until an approved logo is supplied.

To insert the summit logo, update the event's optional `logo` record in `src/data/site.ts` with `src`, `width` and `height`. Images should have deliberate desktop and mobile crops and appropriate alternative text. The photograph captions identify general or past summit scenes, not a future event.

This pass does not install a background-video player. A supplied hero video would need an approved poster, suitable compression, playback controls and reduced-motion behaviour before integration.

## What can be reviewed now

Review hierarchy, copy, spacing, button labels, event discoverability, the attendance/application distinction and page-to-page continuity. The final asset review can then focus on image selection, crop, logo treatment and video behaviour.

## Acceptance

The implementation must preserve one H1 per page, valid internal destinations, edition-specific navigation, a useful no-upcoming-event state, visible labels, native disclosure semantics and existing account/lead-form boundaries. Verification results are recorded in `docs/QA.md`. Source and handler checks do not replace final browser, screen-reader and mobile task testing.
