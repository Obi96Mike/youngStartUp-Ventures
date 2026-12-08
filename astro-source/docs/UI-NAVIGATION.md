# Self-contained event UI and social footer

Updated 8 December 2026, following Steve's request to correct the website itself and keep its event information within the rebuilt interface.

## Current navigation rule

The main desktop navigation labels use `1rem` type (16px at the default browser font setting), including the Summits disclosure and the Startups, Investors, Partners, Resources and About links.

The header's Get Tickets action uses crimson `#D70026`, sampled from the logo asset, with white text, bold 16px type, a 52px minimum height and a 144px minimum width. Its hover fill darkens to `#B80021` while retaining the crimson border and existing keyboard focus outline. Small screens use the compact Tickets label, 15px type and a 44px minimum height to fit alongside the brand and menu control.

Public navigation must not send visitors to `youngstartup.com`, `www.youngstartup.com` or `account.youngstartup.com` to continue the website experience. This supersedes earlier recommendations to use the old site for programme information, registration or account setup. Source URLs remain in editorial records, citation metadata and migration documentation. Production canonical and schema identities are distinct from clickable navigation.

Company websites, venue maps, support email addresses and the requested social profiles remain explicit external destinations. They are not replacement destinations for the YSV interface.

## Current summit announcement

The top strip now uses the current summit's data to display: Join Venture Summit West 2027 · May 18–19, 2027 · Computer History Museum, Silicon Valley, CA · Tickets available now.

`SummitAnnouncement.astro` sits before the main header so the announcement scrolls away while the existing main/event sticky-navigation rules remain in place. Its moving content spans the full available screen width without a centered maximum-width container. The strip contains only the announcement message, which opens the local summit registration page; the separate summit wordmark has been removed from this strip.

The strip follows TechBBQ's continuous right-to-left announcement pattern. Two equal groups each contain four copies of the venue-inclusive message to cover wide monitors. A 120-second cycle preserves the previous movement speed after doubling the copies. Each group is at least the viewport width, with evenly distributed spacing on exceptionally wide displays so there is no empty tail at the loop boundary. It is static below 768px, with reduced motion, while the announcement link has keyboard focus, or when JavaScript is unavailable. Hovering anywhere over the strip pauses the animated track; leaving the strip resumes it. There is no visible pause button. Decorative repetitions are hidden from assistive technology, leaving one complete accessible link name. No new browser storage or third-party scripts are added.

Accessibility limitation: hover/focus pausing does not provide a persistent way to stop movement while using the rest of the page. This interaction alone does not satisfy WCAG 2.2.2 and must not be described as fully compliant.

## Programme

`EventProgramme.astro` supplies the agenda page with an event-information panel, dates, venue, address, timezone, calendar download, programme formats and local participation/preparation links. Approved timed sessions render through `EventAgenda.astro` when added to the edition's data. Empty session data is described as this page's programme overview, without fabricated time slots or claims that the organiser has not published a schedule elsewhere.

The mobile reading order is introduction, event information, then programme formats. Programme updates use the existing lead form and its truthful preview behaviour.

## Passes and applications

`EventPassSelection.astro` keeps pass selection on the registration page. The published offer cards lead to a native radio group and selection summary showing the pass, event, dates, attendee quantity, price basis and included benefits. The choice is not saved; no order, reservation or payment is created. The comparison table remains available without JavaScript.

Application actions open the local `/signup/` design. Existing-account help opens `/contact-us/#contact-support`. The signup preview continues to use unnamed inputs, prevented native submission, browser-only validation and password clearing. It creates no account or presentation application.

Historical profiles and testimonials retain their published attribution and edition context without old-site source buttons. Older archive entries remain informational records where full local pages do not exist. Calendar downloads no longer contain an old-site URL.

## Footer

The shared footer contains visible LinkedIn, X / Twitter, YouTube and Facebook links, with a named navigation region, 44px targets, keyboard focus styling and new-tab announcements. Links use `noopener noreferrer`; no social embeds or tracking libraries are installed.

Destinations are maintained in `src/data/social.ts`. YSV's own [Flickr profile](https://www.flickr.com/people/youngstartup/) publishes all four links. The [LinkedIn company profile](https://www.linkedin.com/company/youngstartup-ventures) also identifies youngstartup.com as its website. The Facebook destination is the exact published URL; its current target could not be independently loaded during research. No Instagram account has been added without first-party confirmation.

## Verification boundary

The built-handler route audit enforces zero old-site navigation anchors on every declared content page, the four social destinations with safe new-tab behaviour, internal account/support paths, the event-information panel and three native pass choices. It also checks existing routes, anchors, assets, metadata and form handling. Browser rendering, screen-reader behaviour and complete keyboard/mobile acceptance remain pending. These checks are not a WCAG certification.
