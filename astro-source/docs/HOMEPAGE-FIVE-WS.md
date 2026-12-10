# Homepage marketing and five-W review

Reviewed and implemented 10 December 2026.

## Refined brief

Strengthen the existing homepage so visitors can identify who the summits serve, what they can do, why attending helps their goals, when and where the next summit takes place, and how to participate. Preserve the approved hero, About/impact section, summit showcase, Featured Speakers and testimonials. Ground benefits in the official event overview, retain readable shared typography and the established white, charcoal and YSV red palette, and remove repeated or incomplete homepage sections.

## Assessment and decisions

| Visitor question | Before | Implemented |
| --- | --- | --- |
| Who should attend? | Audience tabs were below testimonials; only one audience's details were visible. | Three simultaneous audience columns immediately after About: Founders & Startups, Investors, Partners & Sponsors. |
| What happens? | Presentations, sessions and networking were mentioned generically. | Four visible activity-and-benefit explanations: matchmaking/one-to-one conversations, selected startup presentations, investor-led discussions, dedicated networking. |
| Why attend? | Generic relationship language repeated in several sections. | Connect each activity to investor conversations, startup visibility, investor understanding, or potential collaborators. No funding or selection guarantees. |
| When? | Upcoming date and countdown already clear. | Preserve event-driven hero and summit cards; closing block also reads dates from the shared event record. |
| Where? | Venue and city already clear. | Preserve hero and summit cards; closing block repeats venue/city with a Venue and Travel link. |
| How do I take part? | Multiple generic explore links and duplicate startup blocks. | Audience-specific links to tickets, presentation application information, investor participation and partnerships. |

## Final structure

1. Existing video hero and next-event details.
2. Existing venture-firm logo slider.
3. Existing About/25+ years impact section.
4. Who Should Attend? (three visible audience paths with existing verified YSV photography).
5. Existing summit showcase.
6. Existing Featured Speakers.
7. Why Attend a Venture Summit? (four always-visible benefits, real networking image, event/ticket links).
8. Existing testimonials slider.
9. Before You Join Us (four practical accordions).
10. Your Next Connection Starts Here (attendance, application, partnership and event logistics links).

## Removed or consolidated

- Separate startup presentation promotional block; its substance is included in the founder path and startup-visibility benefit.
- Extra four-card NYVS26 historical-investor panel; the existing VC logos and Featured Speakers retain social proof, while the investor directory remains available.
- Homepage audience tab UI; all audiences are now visible without JavaScript or tab interaction.
- Repetitive audience-tab FAQ; replaced with questions about attending without presenting, ticket access, applying and finding programme/participant information.
- Homepage validation-only newsletter form. It did not create a subscription or deliver a message. Replaced with participation links; other pages' forms remain outside this change. The exported form-notice expectation consequently changes from 12 to 11.

## Evidence and reference use

- https://www.youngstartup.com/events/vsw27/ — official overview: matchmaking/scheduling app for Gold and Platinum; pre-vetted startup presentations; networking; investor-led content. Retrieved through indexed official results because direct text extraction returned the JavaScript shell.
- https://youngstartup.com/events/vsw27/registration — official ticket inclusions corroborate pitches, panels, workshops, networking breaks, and Gold/Platinum meeting-tool access.
- https://www.ventureatlanta.org/ — reference for explicit audience, why-attend and Attend/Pitch/Sponsor structure. Its page currently mixes 2026 and 2027 references; no dates or claims were imported.
- https://www.bitsandpretzels.com/ — reference for connecting audience goals to formats and practical benefits. No event-specific formats, attendance numbers or funding promises were borrowed.
- Existing verified YSV data: src/data/conference-gallery.ts, src/data/audience-faqs.ts, src/data/site.ts, src/data/navigation.ts.

## Content boundaries

- Gold/Platinum access copy is explicitly tied to Venture Summit West. Other events use a general inclusion check.
- Scheduled meetings depend on acceptance and availability; presenting remains a selection process.
- Existing historical speakers and firm logos are not described as confirmed next-event attendees.
- Primary event links use summitLinks(event); fallback paths remain available when there is no featured upcoming summit.
- No new attendee statistics, testimonials, identities or revenue/funding outcomes were invented.
- The five approved visual components are imported without editing their source.

## Verification

- Astro production build and Worker build succeeded.
- In-process export succeeded for 41 public routes, 51 page entries and 142 assets; 145 executable inline-script hashes verified.
- Both homepage routes retain 98 links and 126 image elements. Internal route destinations, anchors and local image references resolved.
- Both homepage routes contain no lead/newsletter form or email field; the remaining cookie-preference form is intentional.
- Browser review confirmed the three-column desktop audience layout, full visible benefit copy and final event/CTA layout.
- Responsive iframe views at 390, 320 and 768 pixels showed no horizontal page overflow or clipped text in the changed sections. Body text is 18px on phone layouts and 20px on tablet/desktop.
- Desktop keyboard activation and mobile pointer activation opened the FAQ and displayed its complete answer/link.
- The five approved visual component files are unchanged. No new test suite was needed for this presentational change.

## Subsequent Heading Style Pass

The user subsequently requested Title Case across the site. The same homepage sections now use headings such as “Explore Our Venture Summits.”, “Real People. Lasting Connections.” and “25+ Years Connecting Founders and Investors.” The visual layouts and the five-W decisions above remain in place. See HEADING-STYLE.md for the authoring rule and verification.

## Audience and Testimonial Integration — 10 December 2026

The user requested the compact audience introduction used on Venture Atlanta’s homepage, adapted to YSV, with the approved testimonial slider beside it. The earlier three audience cards are no longer rendered on the homepage.

- The combined section follows the About/25+ years section and retains both `#who-attends` and `#testimonials` anchors.
- Original heading: “Meet Your Venture Community.” A single short sentence names founders, investors, corporate teams, students and service providers, inviting them to connect at youngStartup Venture Summits.
- The compact introduction, Get Tickets action and Explore All Testimonials link sit on the left; the existing carousel receives the remaining width on the right. The introduction column is 280–380px on desktop so the testimonials lead. Below 992px the introduction comes first, followed by the full-width carousel.
- The same testimonial instance was moved from below Why Attend; it is not duplicated. Its records, quotations, portraits, attribution, card design, sizing, slow scrolling, hover/focus pause and onsite dialogs are unchanged.
- The shared Testimonials component gains an opt-in split layout and optional introduction action. Other testimonial placements retain their existing default layout.
- The latest homepage order is hero, venture logos, About/impact, combined audience/testimonials, summit showcase, Featured Speakers, Why Attend, FAQs, newsletter, footer. The newsletter is the user-requested design-only banner described in NEWSLETTER.md.

## Why Attend Design and Motion — 10 December 2026

The four benefit headings and content follow the official VSW27 overview. At the user’s request, they appear in this order: Exclusive Networking, Matchmaking & 1-on-1 Meetings, Innovative Technologies, and Insightful Content. Each has an existing YSV event photograph and its own action. Gold/Platinum matchmaking access remains explicitly tied to Venture Summit West, and meeting scheduling remains subject to acceptance and availability.

HomeWhyAttend.astro replaces the former single-image benefit list with alternating photo/content compositions on charcoal panels, subtle YSV red gradients and the same red buttons used elsewhere. The rows stack on mobile; shared type tokens keep body text at 20px on desktop and 18px on phones.

GSAP 3.15.1 and ScrollTrigger are bundled locally through Astro. The new benefit-motion.ts applies once-only 20px entrances and a small photo settle, without changing page scrolling. All authored content remains visible without JavaScript. Motion is disabled and reverted for reduced-motion preferences; a focused row finishes immediately. The existing testimonial and logo animations are unchanged. Dedicated hooks prevent overlap with home-interactions.ts.

Technical references: https://gsap.com/docs/v3/Plugins/ScrollTrigger/ and https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/.

### Integration Verification

- Astro check: 143 files, zero errors, warnings or hints. Production build, 41-route export and Worker build succeeded.
- Desktop and 320, 390, 768, 1024 and 1920px iframe layouts were reviewed. No horizontal page overflow or clipped quotes; the 20 original testimonials remain in one carousel. At 1920px the rail is approximately 1293px wide, showing three full 400px cards.
- The audience introduction is 114 characters. Mobile keeps it above the carousel; the old three-card audience section and duplicate testimonial placement are absent.
- Slow scrolling and hover pause were observed. The Cindy Ball LinkedIn dialog opened with its existing blurred backdrop, stayed on the page and restored focus on close. The mobile video dialog loaded the onsite YouTube player at a width fitting its viewport.
- GSAP rows changed from pending to running to complete as they entered the viewport. Remaining rows stayed normally visible before animation. A sandboxed iframe with scripts disabled retained all four photographs, headings, body copy and actions.
- Photo crops use scoped CSS instead of authored inline style attributes, and the 1-on-1 label stays together on narrow screens.

### Description Fidelity Review

The reorder changed no description text. A subsequent comparison with the official VSW27 overview restored details omitted during the earlier condensation: matchmaking includes profile upload, suggested matches and scheduling in-person or virtual meetings; networking can begin through either the platform or the networking area and explicitly includes C-level executives, corporate development professionals and press; insightful content includes speakers sharing their experience across a broad range of subjects. The selected/pre-vetted startup description already retained the original meaning. The design, requested order and testimonial copy remain unchanged.
