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
