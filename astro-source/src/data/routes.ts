import { getFeaturedSummit } from './site.ts';

export const publicRoutes = [
  '/', '/summits/', '/startups/', '/startups/apply/', '/startups/venture-nurturing/',
  '/investors/', '/partners/', '/about-us/', '/contact-us/', '/faq/', '/alumni/', '/testimonials/', '/media/',
  '/resources/', '/resources/company-introduction/', '/resources/summit-preparation/', '/resources/follow-up/',
  '/privacy/', '/cookies/', '/terms/', '/accessibility/', '/signup/',
  ...['vsw27','nyvs26'].flatMap(event => ['', 'speakers/', 'agenda/', 'registration/', 'venue/', 'faq/', 'partners/', 'startups/', 'apply/'].map(section => `/events/${event}/${section}`)),
];

/** Resolve the active campaign on each request, including after an event ends. */
export function getCanonicalRouteAliases(now = new Date()): Record<string, string> {
  const featuredSummit = getFeaturedSummit(now);
  return featuredSummit ? { [`/events/${featuredSummit.id}/`]: '/' } : {};
}

/** Only canonical pages enter the sitemap. Account-design previews stay unindexed. */
export function getIndexableRoutes(now = new Date()) {
  const aliases = getCanonicalRouteAliases(now);
  return publicRoutes.filter(route => route !== '/signup/' && !Object.hasOwn(aliases, route));
}

/** Build-time snapshots used by the exporter and route audit. */
const snapshotTime = new Date();
export const canonicalRouteAliases = getCanonicalRouteAliases(snapshotTime);
export const indexableRoutes = getIndexableRoutes(snapshotTime);
