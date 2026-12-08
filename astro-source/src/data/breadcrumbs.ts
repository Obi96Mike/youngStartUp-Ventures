import { getSummit } from './site.ts';
import { resources } from './resources.ts';

export interface Breadcrumb { label: string; href: string; }
const pageNames: Record<string, string> = {
  '/summits/': 'Venture Summits', '/summits/past/': 'Past Venture Summits', '/startups/': 'For Startups', '/startups/apply/': 'Apply to Present',
  '/startups/venture-nurturing/': 'Venture Nurturing', '/investors/': 'For Investors',
  '/partners/': 'Partnerships', '/about-us/': 'About youngStartup', '/contact-us/': 'Contact',
  '/faq/': 'Frequently Asked Questions', '/alumni/': 'Startup Community', '/testimonials/': 'Testimonials',
  '/media/': 'Media', '/resources/': 'Startup Resources', '/privacy/': 'Privacy', '/cookies/': 'Cookies',
  '/terms/': 'Terms', '/accessibility/': 'Accessibility', '/signup/': 'Create an Account',
};
const eventNames: Record<string, string> = {
  speakers: 'Investors & Speakers', agenda: 'Programme', registration: 'Startup Passes',
  venue: 'Venue & Travel', faq: 'FAQs', partners: 'Partners', startups: 'For Startups', apply: 'Apply to Present',
};

export function getBreadcrumbs(path: string): Breadcrumb[] {
  if (path === '/') return [];
  const home = { label: 'Home', href: '/' };
  const segments = path.split('/').filter(Boolean);
  if (segments[0] === 'events') {
    const event = getSummit(segments[1]);
    if (!event || segments.length > 3 || (segments[2] && !eventNames[segments[2]])) return [];
    const items = [home, { label: 'Venture Summits', href: '/summits/' }, { label: event.name, href: `/events/${event.id}/` }];
    if (segments[2]) items.push({ label: eventNames[segments[2]], href: path });
    return items;
  }
  if (segments[0] === 'resources' && segments[1]) {
    const guide = resources.find(item => item.slug === segments[1]);
    if (!guide || segments.length !== 2) return [];
    return [home, { label: 'Startup Resources', href: '/resources/' }, { label: guide.title, href: path }];
  }
  if (!pageNames[path]) return [];
  if (segments[0] === 'summits' && segments.length > 1) return [home, { label: 'Venture Summits', href: '/summits/' }, { label: pageNames[path], href: path }];
  return [home, ...(segments[0] === 'startups' && segments.length > 1 ? [{ label: 'For Startups', href: '/startups/' }] : []), { label: pageNames[path], href: path }];
}
