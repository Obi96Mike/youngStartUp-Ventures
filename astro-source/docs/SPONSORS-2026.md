# 2026 sponsor directory

The Partners page presents the two 2026 conferences separately, followed by
the existing sponsorship enquiry route at `/partners/#partnership-enquiry`.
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
pages. This historical roster makes no 2027 sponsorship assertion.

All 21 official PNGs are in `public/images/sponsors-2026/`. Each manifest
record contains the source image URL, sponsor website, natural dimensions,
original SHA256 and visible artwork bounds. The source bytes are unchanged.
`SponsorLogo.astro` masks blank margins with a three-pixel safety inset and
fits artwork proportionally without stretching or recoloring it.

Both rosters are visible; event jump links navigate to their headings.
Desktop rows reduce to two columns on small screens. Logo links have
descriptive accessible names and visible keyboard focus outlines.

## Sponsorship enquiry

“Become a Sponsor” follows both rosters, retains the sponsor form and
existing anchor, and links to the featured summit's partnership page.
The accompanying image is `NYVS26_0167.jpg`, an exhibitor conversation
from the user's Drive gallery. Its provenance is recorded in
`conference-gallery-additions.json`.
