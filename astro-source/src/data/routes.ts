export const publicRoutes = [
  '/', '/summits/', '/startups/', '/startups/apply/', '/startups/venture-nurturing/',
  '/investors/', '/partners/', '/about-us/', '/contact-us/', '/faq/', '/alumni/', '/testimonials/', '/media/',
  '/resources/', '/resources/company-introduction/', '/resources/summit-preparation/', '/resources/follow-up/',
  '/privacy/', '/cookies/', '/terms/', '/accessibility/', '/signup/',
  ...['vsw27','nyvs26'].flatMap(event => ['', 'speakers/', 'agenda/', 'registration/', 'venue/', 'faq/', 'partners/', 'startups/', 'apply/'].map(section => `/events/${event}/${section}`)),
];

/** Account-design previews are reachable, but must never enter the public SEO sitemap. */
export const indexableRoutes = publicRoutes.filter(route => route !== '/signup/');
