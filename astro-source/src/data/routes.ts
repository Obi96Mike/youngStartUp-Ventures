export const publicRoutes = [
  '/', '/summits/', '/startups/', '/startups/apply/', '/startups/venture-nurturing/',
  '/investors/', '/partners/', '/about-us/', '/contact-us/', '/faq/', '/alumni/', '/testimonials/', '/media/',
  '/resources/', '/resources/nyvs26-top-rated-innovators/', '/resources/company-introduction/', '/resources/summit-preparation/', '/resources/follow-up/',
  '/privacy/', '/cookies/', '/terms/', '/accessibility/', '/signup/', '/homepage-preview/',
  '/events/vsw27/what-to-expect/', '/events/vsw27/volunteer/', '/events/vsw27/press/', '/events/vsw27/venture-nurturing/',
  ...['vsw27','nyvs26'].flatMap(event => ['', 'speakers/', 'agenda/', 'registration/', 'venue/', 'faq/', 'partners/', 'startups/', 'apply/'].map(section => `/events/${event}/${section}`)),
];

/** The brand homepage and individual summit pages each have their own canonical URL. */
export function getCanonicalRouteAliases(_now?: Date): Record<string, string> {
  return { '/events/vsw27/apply/': '/events/vsw27/startups/#apply-to-present' };
}

// These alternate layouts stay reachable at their existing URLs without a redirect.
export const alternateLayouts: Record<string, string> = {
  '/media/': '/events/vsw27/press/',
  '/startups/venture-nurturing/': '/events/vsw27/venture-nurturing/',
};

/** Only canonical pages enter the sitemap. Account and layout previews stay unindexed. */
export function getIndexableRoutes(now?: Date) {
  const aliases = getCanonicalRouteAliases(now);
  return publicRoutes.filter(route => route !== '/signup/' && route !== '/homepage-preview/' && !Object.hasOwn(aliases, route) && !Object.hasOwn(alternateLayouts, route));
}

/** Build-time snapshots used by the exporter and route audit. */
export const canonicalRouteAliases = getCanonicalRouteAliases();
export const indexableRoutes = getIndexableRoutes();
