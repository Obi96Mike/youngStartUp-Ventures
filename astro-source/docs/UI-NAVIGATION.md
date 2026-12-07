# Self-contained event UI and social footer

Updated 8 December 2026, following Steve's request to correct the website itself and keep its event information within the rebuilt interface.

## Current navigation rule

Public navigation must not send visitors to `youngstartup.com`, `www.youngstartup.com` or `account.youngstartup.com` to continue the website experience. This supersedes earlier recommendations to use the old site for programme information, registration or account setup. Source URLs remain in editorial records, citation metadata and migration documentation. Production canonical and schema identities are distinct from clickable navigation.

Company websites, venue maps, support email addresses and the requested social profiles remain explicit external destinations. They are not replacement destinations for the YSV interface.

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
