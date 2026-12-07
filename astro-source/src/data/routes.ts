export const publicRoutes = [
  '/', '/summits/', '/startups/', '/startups/apply/', '/startups/venture-nurturing/',
  '/investors/', '/partners/', '/about-us/', '/contact-us/', '/faq/', '/alumni/', '/testimonials/', '/media/',
  '/resources/', '/resources/company-introduction/', '/resources/summit-preparation/', '/resources/follow-up/',
  '/privacy/', '/cookies/', '/terms/', '/accessibility/',
  ...['vsw27','nyvs26'].flatMap(event => ['', 'speakers/', 'agenda/', 'registration/', 'venue/', 'faq/', 'partners/', 'startups/'].map(section => `/events/${event}/${section}`)),
];
