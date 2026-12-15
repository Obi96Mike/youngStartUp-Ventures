import { brand, type Summit } from '../data/site.ts';
import { socialProfiles } from '../data/social.ts';

export const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': brand.site + '/#organization',
  name: brand.name,
  alternateName: 'YSV',
  description: 'youngStartup Ventures hosts Venture Summits where startup founders meet venture capitalists, corporate investors and strategic partners.',
  url: brand.site + '/',
  logo: brand.site + '/images/ysv-wordmark.webp',
  sameAs: socialProfiles.map(profile => profile.href),
};

export const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': brand.site + '/#website',
  url: brand.site + '/',
  name: brand.name,
  inLanguage: 'en',
  publisher: { '@id': organization['@id'] },
};

export function summitSchema(event: Summit, image: string, active: boolean) {
  const url = brand.site + '/events/' + event.id + '/';
  const status = event.status === 'cancelled' ? 'EventCancelled'
    : event.status === 'postponed' ? 'EventPostponed'
    : active ? 'EventScheduled' : undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    '@id': url + '#event',
    url,
    name: event.name,
    description: event.intro,
    image: new URL(image, brand.site).href,
    startDate: event.startDate,
    endDate: event.endDate,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: status && 'https://schema.org/' + status,
    location: {
      '@type': 'Place',
      name: event.venue,
      address: { '@type': 'PostalAddress', ...event.postalAddress },
    },
    organizer: { '@id': organization['@id'] },
  };
}
