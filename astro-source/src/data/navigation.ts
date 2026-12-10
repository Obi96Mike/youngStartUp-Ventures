import { westStartupApplicationPath, westStartupPricingPath, type Summit } from './site';

/** One edition-specific destination map for the header, event navigation and journey. */
export function summitLinks(event: Summit) {
  const base = `/events/${event.id}/`;
  return {
    overview: base,
    startups: `${base}startups/`,
    people: `${base}speakers/`,
    agenda: `${base}agenda/`,
    tickets: `${base}registration/`,
    startupAttendance: event.id === 'vsw27' ? westStartupPricingPath : `${base}registration/`,
    apply: event.id === 'vsw27' ? westStartupApplicationPath : `${base}apply/`,
    venue: `${base}venue/`,
    partners: `${base}partners/`,
    faq: `${base}faq/`,
    calendar: `${base}calendar.ics`,
  };
}

export function summitNavigation(event: Summit) {
  const links = summitLinks(event);
  return [
    { label: 'Overview', href: links.overview },
    { label: 'For Startups', href: links.startups },
    { label: 'Investors & Speakers', href: links.people },
    { label: 'Programme', href: links.agenda },
    { label: event.id === 'vsw27' ? 'Tickets & Pricing' : 'Startup Passes', href: links.tickets },
    { label: 'Venue & Travel', href: links.venue },
    { label: 'Partners', href: links.partners },
    { label: 'FAQs', href: links.faq },
  ];
}
