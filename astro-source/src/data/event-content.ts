import type { Summit } from './site.ts';
import { assertValidEventContent, type EventContent } from '../lib/event-content.ts';

const programmeFormats = [
  { title: 'Startup presentations', text: 'Hear selected companies introduce their businesses, products and the problems they are working to solve. Use the published company information to identify presentations relevant to your interests.' },
  { title: 'Investor perspectives', text: 'Explore discussion of emerging technologies, markets and the questions facing startup leaders and investors. Review topics and participant information here as programme details are added.' },
  { title: 'Workshops and practical discussion', text: 'Consider sessions that connect with the decisions your company is working through. Check the programme and your participation option for the activities available to you.' },
  { title: 'Networking and conversations', text: 'Leave time to meet founders, investors and relevant partners. Use any included meeting service according to its access instructions, and distinguish requests from accepted appointments.' },
];

// Only insert records approved for this exact edition. Empty collections describe
// the local migration state; they make no claim about what the official site lists.
export const eventContent: Record<string, EventContent> = {
  vsw27: {
    eventId: 'vsw27',
    timezoneLabel: 'Pacific Time (America/Los_Angeles)',
    official: {
      // Exact current agenda/partner deep links remain unverified. Use the
      // verified event overview until an organiser-owned destination is supplied.
      agenda: 'https://youngstartup.com/events/vsw27/',
      venue: 'https://youngstartup.com/events/vsw27/venue',
      partners: 'https://youngstartup.com/events/vsw27/',
      registration: 'https://youngstartup.com/events/vsw27/registration',
    },
    programmeFormats,
    agenda: [],
    participants: [],
    partners: [],
    venue: { arrival: [], travel: [], accessibility: [], accommodation: [] },
    startupOffers: {
      id: 'startup-offers-2026-12-07',
      eventId: 'vsw27',
      publication: 'published',
      source: { url: 'https://youngstartup.com/events/vsw27/registration', checkedOn: '2026-12-07' },
      checkoutUrl: 'https://youngstartup.com/events/vsw27/registration/startups',
      offers: [
        { id: 'silver', name: 'Silver', price: '$397', unit: 'Per ticket, before additional fees', attendees: 1, quantityLabel: '1 attendee', description: 'A startup ticket for the summit’s core programme.', benefits: ['Workshops, startup pitches and panels', 'Dedicated networking breaks', 'Hotel-rate offers while available'] },
        { id: 'gold', name: 'Gold', price: '$497', unit: 'Per ticket, before additional fees', attendees: 1, quantityLabel: '1 attendee', description: 'Programme access with the published networking and meeting tools.', benefits: ['Silver programme benefits', 'Event app and digital event guide', 'Matchmaking service', 'Opening reception and email support'] },
        { id: 'platinum', name: 'Platinum Package', price: '$1,297', unit: 'Per package, before additional fees', attendees: 3, quantityLabel: '3 attendees included', description: 'The published team package with earlier networking access.', benefits: ['Gold programme and networking benefits', 'Networking access seven days before Gold holders', 'Main-stage VIP seating', 'Priority email support'] },
      ],
      comparison: [
        { label: 'Workshops, startup pitches and panels', values: { silver: 'Included', gold: 'Included', platinum: 'Included' } },
        { label: 'Dedicated networking breaks', values: { silver: 'Included', gold: 'Included', platinum: 'Included' } },
        { label: 'Hotel-rate offers, while available', values: { silver: 'Listed', gold: 'Listed', platinum: 'Listed' } },
        { label: 'Event app and digital guide', values: { silver: 'Not listed', gold: 'Included', platinum: 'Included' } },
        { label: 'Matchmaking service', values: { silver: 'Not listed', gold: 'Included', platinum: 'Included' } },
        { label: 'Opening reception', values: { silver: 'Not listed', gold: 'Included', platinum: 'Included' } },
        { label: 'Earlier networking access', values: { silver: 'Not listed', gold: 'Not listed', platinum: 'Seven days before Gold holders' } },
        { label: 'Main-stage VIP seating', values: { silver: 'Not listed', gold: 'Not listed', platinum: 'Included' } },
        { label: 'Email assistance', values: { silver: 'Not listed', gold: 'Email support', platinum: 'Priority email support' } },
      ],
    },
  },
  nyvs26: {
    eventId: 'nyvs26',
    timezoneLabel: 'Eastern Time (America/New_York)',
    official: {
      agenda: 'https://youngstartup.com/events/nyvs26/agenda',
      venue: 'https://youngstartup.com/events/nyvs26/venue',
      partners: 'https://youngstartup.com/events/nyvs26/partners',
      registration: 'https://youngstartup.com/events/nyvs26/registration',
    },
    programmeFormats,
    agenda: [],
    participants: [],
    partners: [],
    venue: { arrival: [], travel: [], accessibility: [], accommodation: [] },
    startupOffers: null,
  },
};

export function getEventContent(event: Summit): EventContent | undefined {
  const content = eventContent[event.id];
  if (content) assertValidEventContent(content, event);
  return content;
}
