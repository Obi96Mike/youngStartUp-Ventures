export const brand = {
  name: 'youngStartup Ventures',
  site: 'https://youngstartup.com',
  tagline: 'Where Innovation Meets Capital',
  portal: 'https://account.youngstartup.com/',
  signup: '/signup/',
};

export const navigation = [
  { label: 'Summits', href: '/summits/' },
  { label: 'Startups', href: '/startups/' },
  { label: 'Investors', href: '/investors/' },
  { label: 'Partners', href: '/partners/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'About', href: '/about-us/' },
  { label: 'Contact Us', href: '/contact-us/' },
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
  countdownStart?: string;
  city: string;
  navigationLocation?: string;
  logo?: { src: string; width: number; height: number };
  heroLogo?: { src: string; width: number; height: number };
  wordmark?: { lineOne: string; lineTwo: string; region: string };
  venue: string;
  address?: string;
  postalAddress: { streetAddress?: string; addressLocality: string; addressRegion: string; addressCountry: string };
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
    // Planning estimate supplied by the organiser; not a confirmed agenda start time.
    countdownStart: '2027-05-18T16:00:00-07:00',
    city: 'Mountain View, California', navigationLocation: 'Silicon Valley, CA', venue: 'Computer History Museum', address: '1401 N Shoreline Blvd, Mountain View, CA',
    postalAddress: { streetAddress: '1401 N Shoreline Blvd', addressLocality: 'Mountain View', addressRegion: 'CA', addressCountry: 'US' },
    wordmark: { lineOne: 'Venture', lineTwo: 'Summit', region: 'West' },
    heroLogo: { src: '/images/vsw27-hero-logo.webp', width: 1036, height: 348 },
    status: 'upcoming', priority: 100, source: 'https://youngstartup.com/events/vsw27/', image: '/images/who-we-are.4f4e329cc967608320c1.webp',
    intro: 'Bring your startup to Silicon Valley. Explore company presentations, investor perspectives and opportunities to connect at Venture Summit West.',
    sectors: ['Software & AI', 'Fintech & InsurTech', 'Climate & Clean Tech', 'Medtech', 'Digital Health', 'Life Sciences & BioTech', 'Hardware & Deep Tech'],
  },
  {
    id: 'nyvs26', name: 'New York Venture Summit 2026', shortName: 'New York Venture Summit', year: 2026,
    dates: 'November 18–19, 2026', startDate: '2026-11-18', endDate: '2026-11-19', timezone: 'America/New_York',
    postalAddress: { addressLocality: 'New York', addressRegion: 'NY', addressCountry: 'US' },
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
export const westStartupPricingPath = '/events/vsw27/startups/#startup-pricing';
export const westStartupApplicationPath = '/events/vsw27/startups/#apply-to-present';
export function getTicketAction(now = new Date()) {
  const event = getFeaturedSummit(now);
  return { href: event?.id === 'vsw27' ? westStartupPricingPath : event ? `/events/${event.id}/registration/` : '/#newsletter', label: event ? 'Attend as a Startup' : 'Get Summit Updates' };
}
export function getApplicationAction(now = new Date()) {
  const event = getFeaturedSummit(now);
  return { href: event?.id === 'vsw27' ? westStartupApplicationPath : event ? `/events/${event.id}/apply/` : '/startups/apply/', label: event ? 'Apply to Present' : 'Explore Presentation Opportunities' };
}
export const getSummit = (id: string | undefined) => summits.find(event => event.id === id);
// A shared live flag must never turn on indexing in a Vercel preview.
export const isSiteLive = import.meta.env?.SSR && import.meta.env.PUBLIC_SITE_LIVE === 'true'
  && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');

export const generalFaqs = [
  { question: 'Who should attend Venture Summits?', answer: 'Venture Summits bring together startup founders, venture capital investors, corporate venture teams, angels, family offices, corporate leaders and firms serving the startup community. Explore the participation route that fits your role and the summit you want to attend.' },
  { question: 'Why should I attend a Venture Summit?', answer: 'A Venture Summit gives you the opportunity to learn from investor perspectives, discover emerging companies and build relevant business relationships. For founders, it is a place to strengthen your network, increase your company’s visibility and explore opportunities for its next stage.' },
  { question: 'Can I attend without presenting my company?', answer: 'Yes. You can attend to learn, network and explore the venture community. Presenting is a separate opportunity with its own application and selection process.' },
  { question: 'How can my startup apply to present?', answer: 'Explore the presentation opportunities for your chosen summit and submit your company for consideration. The team reviews applications, and selected companies receive the next steps. Applying does not guarantee a presentation place.' },
  { question: 'What types of investors take part?', answer: 'YSV’s investment community includes venture capital firms, corporate venture groups, angel investors and family offices. Investor participation varies by edition, so use the relevant summit’s investor information when planning whom you would like to meet.' },
  { question: 'How can I connect with investors and other attendees?', answer: 'Networking is part of the Venture Summit experience. Meet people through sessions, presentations and networking opportunities. Where matchmaking is available, eligible participants can explore connections and request meetings. Access varies by event and participation option; scheduled meetings depend on acceptance and availability.' },
  { question: 'Can partners and service providers participate?', answer: 'Yes. Organisations serving startups and investors can explore partnership and exhibition opportunities. These provide ways to introduce your services, expertise and business to the venture community. Contact the partnerships team to discuss the audience you want to reach.' },
  { question: 'Where can I find upcoming summits and ticket information?', answer: 'Visit the Summits page to explore upcoming editions. Each summit brings together its dates, location, available programme information, participation options and ticket details to help you choose the right event for your plans.' },
];
