# Verified YSV content and visual sources

## Full rebuild additions — 7 December 2026

The current release adds shared source-qualified testimonials, historical keynotes and selected archive links. [TESTIMONIALS.md](TESTIMONIALS.md) records the 13-account seed, source collection versus actual experience, quotation/summary treatment and optional local media. [ORGANISATION-CONTENT.md](ORGANISATION-CONTENT.md) records seven past keynote names, the verified Ram Shriram spelling correction, nine original edition links and the unpublished aggregate-claims register.

[EVENT-DATA.md](EVENT-DATA.md) records the editable current-event structures and verified handoff matrix. Empty local agenda, confirmed-participant, partner and venue-operation collections describe migration gaps, not the original site's publication state. The existing West people/sectors and dated offers below retain their own evidence scope.

No public asset file was added, modified or removed in this release. The user's later local media replacements should follow the corresponding editing guides.

Verified 7 December 2026 for the YSV website rebuild. The machine-readable source of truth is [`src/data/verified-assets.json`](../src/data/verified-assets.json).

## Editorial boundaries

The photos are authentic assets served by YSV’s official website. Their original capture dates and photographed event editions are not identified in the published asset metadata. Use the caption **“Scenes from YSV events.”** Do not caption these images as New York 2026 or as a future 2027 event merely because an image is published in that event’s website bundle.

The six people below appear in the official **New York Venture Summit 2026** investor roster. The NYVS26 event page identifies the event as **18–19 November 2026, Javits Center, New York City**. This is historical evidence as of verification. Use **“Listed for New York Venture Summit 2026”** or an equally precise historical label. The roster is not an independently verified attendance log and establishes no participation in 2027. Names, roles and firms are retained as published for NYVS26, rather than asserted as present-day affiliations.

No statistics, fundraising outcomes, testimonial claims, sponsor relationships or future investor confirmations have been inferred from these sources.

## Original sources and extraction method

- [YSV homepage](https://youngstartup.com/) — source application for general YSV images and official brand asset links.
- [NYVS26 event page](https://youngstartup.com/events/nyvs26/) — named event, dates and original event-page photography assets.
- [NYVS26 investors page](https://youngstartup.com/events/nyvs26/speakers) — public investor roster and person detail content.
- [Homepage public asset bundle](https://youngstartup.com/static/js/main.0761bb41.js) — used only to identify image URLs. The homepage HTML is an application shell, so image URLs are supplied by this bundle.
- [NYVS26 public asset bundle](https://youngstartup.com/events/nyvs26/assets/index-U1Zzs1-g.js) — used only to identify image URLs and read the embedded public investor data. Each selected investor record explicitly has `event: "NYVS26"`. The published roster renders these records as featured investors and exposes their role in person detail content. Selected record IDs are preserved below and in the JSON.
- [YSV manifest](https://youngstartup.com/manifest.json) and [original 512-pixel brand image](https://youngstartup.com/logo512.png) — source of the actual YSV logo.

No page source, application logic, component implementation, layout or styles from the old website are reused. Only the listed public image assets and limited factual roster fields are carried into the rebuild. SHA-256 fingerprints of the consulted bundles and delivered images are included in the JSON for traceability. The full third-party application bundles are not copied into the project.

The web text extraction service returned only the JavaScript application shell for the NYVS26 investors URL. Direct public HTTP retrieval of the source-linked bundle supplied the actual roster data. Search snippets for older editions were not substituted for the NYVS26 records.

## Photo assets

All five images were visually inspected. They contain real event scenes, with no generated people or fabricated branding. The existing source filenames are retained with a WebP extension. Image sizing is proportional; the two 1910-pixel-wide originals were reduced to 1800 pixels. Smaller originals were not enlarged.

| JSON key | Local image | Delivered size | Source image | What is visible |
|---|---|---|---|---|
| `photos.hero` | `/images/startups-banner-desktop-B1huye5A.webp` | 1800 × 691 | [Original](https://youngstartup.com/events/nyvs26/assets/startups-banner-desktop-B1huye5A.png) | Busy networking hall with attendees and exhibit tables |
| `photos.networking` | `/images/matchmaking-D3nMfirn.webp` | 1716 × 1144 | [Original](https://youngstartup.com/events/nyvs26/assets/matchmaking-D3nMfirn.png) | Two attendees in conversation beside windows |
| `photos.presenting` | `/images/who-we-are.4f4e329cc967608320c1.webp` | 972 × 589 | [Original](https://youngstartup.com/static/media/who-we-are.4f4e329cc967608320c1.png) | Speaker presenting to a seated audience |
| `photos.panel` | `/images/speakers-banner-desktop-DuADPB5Y.webp` | 1800 × 691 | [Original](https://youngstartup.com/events/nyvs26/assets/speakers-banner-desktop-DuADPB5Y.png) | Panelists speaking into microphones |
| `photos.conversation` | `/images/info-section2.12eefc695b30f9b11aaa.webp` | 794 × 529 | [Original](https://youngstartup.com/static/media/info-section2.12eefc695b30f9b11aaa.png) | Attendees discussing a handheld device |

The two banner originals already include their published photographic treatment. No additional retouching, subject replacement, compositing or invented event details were applied. Captions and alt text describe visible content rather than identifying unnamed people or asserting that the pictured exchange was a booked investor meeting.

## Brand assets

`/images/ysv-logo512.png` is the original 512 × 512 PNG downloaded from YSV. `/images/ysv-wordmark.webp` is a transparent 473 × 126 derivative of that actual artwork. The derivative crops the original to `[18, 122, 491, 248]`, removes the black canvas to transparency and retains the existing white/red lettering and proportions. The separate tagline is outside this crop. A dark-background preview was visually checked.

The wordmark is suitable for the dark header and footer. It is not a newly drawn approximation. The original file remains available if the complete published logo and tagline are required.

## Historical investor sample

Every row uses [the NYVS26 investors page](https://youngstartup.com/events/nyvs26/speakers) and the exact [NYVS26 public roster bundle](https://youngstartup.com/events/nyvs26/assets/index-U1Zzs1-g.js). The source dataset explicitly identifies these records as NYVS26. This sample is a factual subset, not a count of all participants or a statement of physical attendance.

| Name | Firm as published for NYVS26 | Role as published for NYVS26 | Source record ID | Local headshot |
|---|---|---|---:|---|
| Corey Christian | Bosch Ventures | Investment Director | 15272 | `/images/nyvs26-corey-christian.webp` |
| Erica Duignan | Reign Ventures | Co-Founder & General Partner | 15144 | `/images/nyvs26-erica-duignan.webp` |
| Petra Franklin | Vault Capital | Managing Partner | 15024 | `/images/nyvs26-petra-franklin.webp` |
| Seda Goff | Flintlock Capital | Founder / General Partner | 15028 | `/images/nyvs26-seda-goff.webp` |
| Sergey Gribov | Flint Capital | Partner | 15105 | `/images/nyvs26-sergey-gribov.webp` |
| Erica Van | Intel Capital | Partner | 15049 | `/images/nyvs26-erica-van.webp` |

### Headshot provenance

The official portraits are circular 220 × 220 composites that include a firm badge. Each was inspected and converted to WebP at its native size with transparency preserved. The existing badge is part of the official image; it must not be repurposed as evidence of a sponsorship or a future event partnership. Original portrait filenames may predate 2026; the 2026 assertion belongs to the roster listing, not to the date the portrait was taken.

- Corey Christian: [original portrait](https://youngstartup.io/storage/uploads/models/SpeakerJs/headshot_url_67570dad7a6fe.png)
- Erica Duignan: [original portrait](https://youngstartup.io/storage/uploads/models/SpeakerJs/headshot_url_6a9933a9c0cd9.png)
- Petra Franklin: [original portrait](https://youngstartup.io/storage/uploads/speaker_headshots/headshot_Petra_Franklin_2023_02_22_13_23_46.png)
- Seda Goff: [original portrait](https://youngstartup.io/storage/uploads/models/SpeakerJs/headshot_url_6a5657222d186.png)
- Sergey Gribov: [original portrait](https://youngstartup.io/storage/uploads/speakersj/headshot_656c3b3acf255.png)
- Erica Van: [original portrait](https://youngstartup.io/storage/uploads/speaker_headshots/headshot_Erica_Van_2023_08_23_10_47_57.png)

## JSON integration

`photos` is an object keyed by `hero`, `networking`, `presenting`, `panel` and `conversation`. Each value includes `src`, `alt`, `width`, `height`, source URLs and edition limitations. `logo` follows the same core image shape.

`historicalParticipants` contains six objects with the directly usable fields `name`, `firm`, `role`, `eventId`, `eventLabel`, `image` and `source`. Here, `image` is a local URL string and `source` is the official roster page URL. Additional `imageMeta`, source-record evidence and historical-status fields preserve provenance without requiring implementation details in the visitor-facing design.

## Verification

All delivered image paths exist locally and match their declared dimensions. The five photo assets, six headshots and both logo variants are real, usable files. No old application code was copied into the rebuild. This inventory records official publication provenance for the YSV rebuild; it is not a separate grant of rights for unrelated third-party uses.

## Venture Summit West published content — 7 December 2026

The current [Venture Summit West overview](https://www.youngstartup.com/events/vsw27/) supplies the content recorded in `src/data/vsw27-published-people.json` and `src/data/vsw27-published-sectors.json`. The official page text was retrieved through the public web search index. Direct page extraction returned the JavaScript application shell; this verification does not establish the contents of every linked event subpage. Each JSON records the original URL, source heading, check date and verification method.

| Content | Preserved publication context | Rebuild placement |
|---|---|---|
| 20 investor names and firms | The source heading is “FEATURED INVESTORS FROM THE RECENT SUMMIT.” The exact past edition is not identified in this selection. It is not a verified 2027 attendance list. | Six-name preview on the West overview; all 20 in the searchable West investor directory. |
| Seven sector categories and 54 specialisms | Published under “Featured Sectors” on the current VSW27 overview. | Full native disclosure list on the West Startups page at `#sectors`, linked from the overview. |
| Eight Seed Stage focus examples | Separate programme focus; examples are not stated to be exhaustive. | Separate Seed Stage heading and list after the sector categories. |
| App and matchmaking explanation | The overview associates app access with Gold and Platinum and describes profiles, suggested matches and arranging conversations. | West overview meeting section, with links to the pass comparison and clear distinction between requests, accepted appointments and guarantees. |
| Investor and general registration routes | [Official registration overview](https://youngstartup.com/events/vsw27/registration) provides the category selection. | Secondary routes after startup pass information; no category-specific prices or eligibility rules inferred. |

The investor data includes only published names and firms. No roles, current affiliations, portraits, precise historical edition, physical attendance, access entitlement or 2027 participation have been inferred. The New York archive retains its own six explicitly sourced NYVS26 profiles; these are no longer substituted into the West event directory. Sarah Blicker’s firm is retained as **Sixty Degree Capital**, as published.

The Silver and Gold individual-ticket quantities and three-attendee Platinum Package remain as documented in `OFFER-SNAPSHOT.md`. This content addition does not alter those verified quantities or infer investor/general pricing. No detailed 2027 agenda, sponsor roster, nomination conditions, nurturing offer, press eligibility or terms from an older edition were added without current verification. An unverified linked page is not described as empty or unpublished.

The directory uses a visible search label, a live result count, semantic list items and the existing shared filtering behaviour. Sector details use native disclosure controls and server-rendered lists, so they remain available without scripting. Source and check-date lines are visible with the factual directory and sector content.
