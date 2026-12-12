# 2026 partner directory

The Partners page presents all 2026 partners together by their published
tiers, followed by the existing partnership enquiry route at
`/partners/#partnership-enquiry`.
The layout uses a spacious light logo directory and visible tier headings,
with YSV typography, red accents and the existing dark theme.

## Sources and scope

Verified against the official rendered partner pages on December 10, 2026:

- New York Venture Summit 2026: https://youngstartup.com/events/nyvs26/partners
- Venture Summit West 2026: https://youngstartup.com/events/vsw26/partners
- Layout reference: https://www.ventureatlanta.org/sponsor-list/

`src/data/sponsors-2026.json` records 21 event placements and 20 distinct
organizations. EisnerAmper appears at both conferences. Event-specific
Platinum, Reception, Lunch, Breakfast and Gold groupings follow the source
pages. This historical roster makes no 2027 partnership assertion.

### Verified category assignments

These categories are published on the official event pages; they were not
created for this redesign. In particular, Brown Rudnick is the New York
Breakfast Partner.

| Published category | New York Venture Summit 2026 | Venture Summit West 2026 |
| --- | --- | --- |
| Platinum Partners | EisnerAmper; Morgan, Lewis & Bockius LLP; NeuCo Academy; Kleinberg, Kaplan, Wolff & Cohen, P.C. | EisnerAmper; Seward & Kissel LLP; Nexus Ventures |
| Reception Partner | Not listed | Reed Smith |
| Lunch Partner | Insperity | SingerLewak |
| Breakfast Partner | Brown Rudnick | Not listed |
| Gold Partners | Vacaré Group; Magnetude Consulting; Nakama Venture Solutions; Morrison Foerster | Sherwood Partners; Carta; Invest Hong Kong; My NEXT Raise; Harmonized Hemispheres; Cartika |

Neither official roster has a Silver category. Internal filenames, data
properties and API identifiers retain their existing sponsor terminology;
visible page copy and accessibility announcements use “partners.”

All 21 official PNGs are in `src/assets/sponsors-2026/`. The directory serves lossless
WebP copies with the same filenames and dimensions from `public/images/sponsors-2026/`. Each manifest
record contains the source image URL, partner website, natural dimensions,
original SHA256 and visible artwork bounds. The source bytes are unchanged.
`SponsorLogo.astro` masks blank margins with a three-pixel safety inset and
fits artwork proportionally without stretching or recoloring it.

The default “All Summits” view shows 20 distinct organizations: six Platinum,
one Reception, two Lunch, one Breakfast and ten Gold partners. EisnerAmper
is displayed once, using its official New York logo, while retaining both
conference memberships. The two summit filters show the exact published
rosters: 10 partners for New York Venture Summit and 11 for Venture Summit
West. Empty tiers disappear and singular or plural headings follow the
visible roster. Conference IDs and venue associations are recorded on each
logo entry in the rendered directory.

The three flat filter buttons use `aria-pressed`, a red selected underline,
visible keyboard focus, and a hidden live status announcing the result.
They are revealed only after their click handlers are attached. With
JavaScript unavailable, all 20 organizations remain visible and no inactive
filter controls are shown. There is no tracking, query string or storage.
Desktop rows reduce to two columns on small screens. Logo links have
descriptive accessible names and visible keyboard focus outlines.

Platinum headings use cool gray accents and Gold headings use warm gold,
with text contrast above 4.5:1 against white. Other published tiers remain
neutral. A reusable Silver color style is available, but no Silver tier is
rendered because neither official 2026 roster publishes one. The official
logo colors are unchanged on a white background.

## Partnership enquiry

“Become a Partner” follows the combined directory, retains the partnership form and
existing anchor, and links to the featured summit's partnership page.
The accompanying image is `NYVS26_0167.jpg`, an exhibitor conversation
from the user's Drive gallery. Its provenance is recorded in
`conference-gallery-additions.json`.
