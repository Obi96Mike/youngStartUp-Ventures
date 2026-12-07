export const brand = {
  name: 'youngStartup Ventures',
  site: 'https://youngstartup.com',
  tagline: 'Where Innovation Meets Capital',
  portal: 'https://account.youngstartup.com/',
  signup: 'https://account.youngstartup.com/signup',
};

export const navigation = [
  { label: 'Summits', href: '/summits/' },
  { label: 'Startups', href: '/startups/' },
  { label: 'Investors', href: '/investors/' },
  { label: 'Partners', href: '/partners/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'About', href: '/about-us/' },
];

export interface Summit {
  id: string;
  name: string;
  shortName: string;
  year: number;
  dates: string;
  startDate: string;
  endDate: string;
  timezone: string;
  city: string;
  navigationLocation?: string;
  logo?: { src: string; width: number; height: number };
  wordmark?: { lineOne: string; lineTwo: string; region: string };
  venue: string;
  address?: string;
  status: 'upcoming' | 'past' | 'postponed' | 'cancelled';
  priority: number;
  source: string;
  image: string;
  intro: string;
  sectors: string[];
}

export const summits: Summit[] = [
  {
    id: 'vsw27', name: 'Venture Summit West 2027', shortName: 'Venture Summit West', year: 2027,
    dates: 'May 18–19, 2027', startDate: '2027-05-18', endDate: '2027-05-19', timezone: 'America/Los_Angeles',
    city: 'Mountain View, California', navigationLocation: 'Silicon Valley, CA', venue: 'Computer History Museum', address: '1401 N Shoreline Blvd, Mountain View, CA',
    wordmark: { lineOne: 'Venture', lineTwo: 'Summit', region: 'West' },
    status: 'upcoming', priority: 100, source: 'https://youngstartup.com/events/vsw27/', image: '/images/who-we-are.4f4e329cc967608320c1.webp',
    intro: 'Bring your startup to Silicon Valley. Explore company presentations, investor perspectives and opportunities to connect at Venture Summit West.',
    sectors: ['Software & AI', 'Fintech & InsurTech', 'Climate & Clean Tech', 'Medtech', 'Digital Health', 'Life Sciences & BioTech', 'Hardware & Deep Tech'],
  },
  {
    id: 'nyvs26', name: 'New York Venture Summit 2026', shortName: 'New York Venture Summit', year: 2026,
    dates: 'November 18–19, 2026', startDate: '2026-11-18', endDate: '2026-11-19', timezone: 'America/New_York',
    city: 'New York, New York', venue: 'Javits Center', status: 'past', priority: 0, source: 'https://youngstartup.com/events/nyvs26/',
    image: '/images/startups-banner-desktop-B1huye5A.webp', intro: 'Revisit the New York edition: startup presentations, investor perspectives and conversations across the venture community.',
    sectors: [],
  },
];
export function localEventDate(event: Summit, now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: event.timezone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const part = (type: string) => parts.find(p => p.type === type)?.value || '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}
export function isUpcoming(event: Summit, now = new Date()) {
  const today = localEventDate(event, now);
  return event.status === 'upcoming' && event.endDate >= today;
}
export function getFeaturedSummit(now = new Date()): Summit | undefined {
  return summits.filter(event => isUpcoming(event, now)).sort((a,b) => b.priority - a.priority || a.startDate.localeCompare(b.startDate))[0];
}
export function getTicketAction(now = new Date()) {
  const event = getFeaturedSummit(now);
  return { href: event ? `/events/${event.id}/registration/` : '/summits/#updates', label: event ? 'Get Startup Tickets' : 'Get Summit Updates' };
}
export function getApplicationAction(now = new Date()) {
  const event = getFeaturedSummit(now);
  return { href: event ? `/events/${event.id}/apply/` : '/startups/apply/', label: event ? 'Apply to Present' : 'Explore Presentation Opportunities' };
}
export const getSummit = (id: string | undefined) => summits.find(event => event.id === id);
export const isSiteLive = import.meta.env?.PUBLIC_SITE_LIVE === 'true';

export const generalFaqs = [
  { question: 'Do I need to present to attend?', answer: 'Attendance and presentation are separate routes. Choose an available startup pass to attend. If you want your company considered for a Top Innovator presentation, use the application process.' },
  { question: 'Does applying guarantee a presentation place?', answer: 'Applications are reviewed under the chosen event’s selection process. A submission acknowledgement is not a selection decision. Review the current criteria and presentation terms before applying.' },
  { question: 'Are investor meetings guaranteed?', answer: 'Meeting access depends on your participation option and the service rules. Requests require the other participant’s agreement and availability. Access does not guarantee a meeting or funding.' },
  { question: 'What does a startup pass include?', answer: 'Compare the current offers in official registration. Check the number of included tickets, programme access, meeting-service access and total price. The approved offer and terms shown during registration govern the purchase.' },
  { question: 'Can a service business participate?', answer: 'Firms serving startups and investors can explore sponsorship, exhibiting and other available participation options. Tell the partnerships team which audience you want to reach and the summit you are interested in.' },
];
