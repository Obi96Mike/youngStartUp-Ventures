# About introduction, article ending and startup testimonial motion

## Requested changes

- Introduce youngStartup Ventures in the About hero with image and text, using the supplied company wording and no hero buttons.
- Fill team cards with the supplied speaking portrait, square corners and a dark gradient behind the names and roles.
- Replace the NYVS26 blog's social-post sign-off with useful internal routes to Venture Summit West 2027 and all upcoming summits.
- Make the startup testimonials move slowly and reliably during normal browsing.

## Implementation

The About hero now says “We are youngStartup Ventures.” and “We host events.” Its photograph and introductory copy form a two-column desktop layout that stacks at the existing mobile breakpoint. The existing eight preview team cards retain their four-column desktop and two-column mobile layout. The supplied 271 × 299 speaking portrait is used unchanged.

The NYVS26 article preserves its editorial conclusion and all profiles, images and credits. One closing panel uses the VSW27 event data and links to `/events/vsw27/` and `/summits/`.

The startup testimonial carousel opts into a continuous mode at 12 pixels per second. Ordinary vertical wheel input and hover no longer pause it. A visible Pause/Resume control preserves explicit user choice, while horizontal interaction, keyboard focus and open dialogs still pause movement. Reduced-motion preferences disable automatic movement. Other testimonial placements retain their existing behaviour.

## Verification

- Desktop preview review: About hero has no links or buttons; all eight speaking portraits loaded; team card corners are square; LinkedIn targets remain 44 pixels wide; no horizontal page overflow.
- Article-end preview: the event panel rendered with the existing event date and location and both correct internal destinations; no horizontal page overflow.
- Startup motion: the row advanced 102 pixels over 8.53 seconds while hovered and vertically scrolled. Explicit pause held its position at 149 pixels through further page scrolling. Resuming advanced it another 147 pixels over approximately 12 seconds.
- Existing carousel suite plus the vertical-versus-horizontal wheel regression case: 16 tests passed.
- Astro check: 152 files, zero errors, warnings or hints.
- Production Astro build and static export completed: 42 public routes, 52 page entries and 275 assets.
- Worker integration validation passed across 350 local requests, including route, asset, redirect and form checks. No external network requests or persistent test records were created.

Visual browser checks in this update used the desktop viewport. Responsive CSS was retained and reviewed; no new mobile browser result is claimed.
