import { isUpcoming, type Summit } from '../data/site.ts';

export interface EventImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface EventSource {
  url: string;
  checkedOn: string;
}

export interface EditionRecord {
  id: string;
  eventId: string;
  publication: 'draft' | 'published';
  source: EventSource;
}

export interface EventParticipant extends EditionRecord {
  confirmation: 'pending' | 'confirmed' | 'withdrawn';
  name: string;
  firm: string;
  role: string | null;
  biography: string | null;
  image: EventImage | null;
  website: string | null;
  companyLogo?: EventImage | null;
  biographySource?: EventSource | null;
  websiteSource?: EventSource | null;
}

export interface AgendaSession extends EditionRecord {
  title: string;
  type: string;
  start: string;
  end: string;
  room: string;
  description: string;
  speakerIds: string[];
  access: string[];
  accessibility: string[];
  status: 'scheduled' | 'cancelled';
}

export interface AgendaDay {
  id: string;
  date: string;
  timezone: string;
  label: string | null;
  sessions: AgendaSession[];
}

export interface EventPartner extends EditionRecord {
  confirmation: 'pending' | 'confirmed' | 'withdrawn';
  name: string;
  tier: string;
  description: string;
  image: EventImage | null;
  website: string | null;
}

export interface VenueInstruction extends EditionRecord {
  title: string;
  text: string;
  link: { label: string; href: string } | null;
}

export interface StartupOffer {
  id: string;
  name: string;
  price: string;
  unit: string;
  attendees: number;
  quantityLabel: string;
  description: string;
  benefits: string[];
}

export interface OfferComparison {
  label: string;
  values: Record<string, string>;
}

export interface StartupOfferSnapshot extends EditionRecord {
  checkoutUrl: string;
  offers: StartupOffer[];
  comparison: OfferComparison[];
}

export interface EventContent {
  eventId: string;
  timezoneLabel: string;
  official: { agenda: string; venue: string; partners: string; registration: string };
  programmeFormats: { title: string; text: string }[];
  agenda: AgendaDay[];
  participants: EventParticipant[];
  partners: EventPartner[];
  venue: {
    arrival: VenueInstruction[];
    travel: VenueInstruction[];
    accessibility: VenueInstruction[];
    accommodation: VenueInstruction[];
  };
  startupOffers: StartupOfferSnapshot | null;
}

const validDate = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`)) && new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;
const validTime = (value: string) => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
const nonempty = (value: string) => value.trim().length > 0;
const secureUrl = (value: string) => {
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password; } catch { return false; }
};
const localOrSecureUrl = (value: string) => /^\/(?!\/)[^\s]*$/.test(value) || secureUrl(value);
const officialEventUrl = (value: string, eventId: string, registration = false) => {
  if (!secureUrl(value)) return false;
  const url = new URL(value);
  const base = `/events/${eventId}/${registration ? 'registration' : ''}`;
  return ['youngstartup.com', 'www.youngstartup.com'].includes(url.hostname) && (registration ? url.pathname === base || url.pathname.startsWith(`${base}/`) : url.pathname.startsWith(base));
};

/** Validate editorial data before it can become a current-edition claim. */
export function validateEventContent(content: EventContent, event: Summit): string[] {
  const issues: string[] = [];
  const ids = new Set<string>();
  const add = (condition: boolean, message: string) => { if (!condition) issues.push(message); };
  add(content.eventId === event.id, `Content edition ${content.eventId} does not match ${event.id}.`);
  add(nonempty(content.timezoneLabel), 'A readable event timezone label is required.');
  for (const [key, url] of Object.entries(content.official)) {
    add(officialEventUrl(url, event.id), `${key}: the official handoff must belong to ${event.id}.`);
  }
  const record = (item: EditionRecord) => {
    add(item.eventId === event.id, `${item.id}: record belongs to a different edition.`);
    add(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id), `${item.id}: use a stable lowercase ID.`);
    add(!ids.has(item.id), `${item.id}: record IDs must be unique within an edition.`);
    ids.add(item.id);
    if (item.publication === 'published') {
      add(secureUrl(item.source.url), `${item.id}: published records need an HTTPS source URL.`);
      add(validDate(item.source.checkedOn), `${item.id}: published records need a valid checkedOn date.`);
    }
  };
  const picture = (item: EventImage | null, id: string) => {
    if (!item) return;
    add(/^\/(?:images|assets)\/(?!.*\.\.)[^\s?#]+\.(?:avif|webp|png|jpe?g|svg)$/i.test(item.src), `${id}: use a local image path or null.`);
    add(nonempty(item.alt), `${id}: supplied images need useful alternative text.`);
    add(Number.isInteger(item.width) && item.width > 0 && Number.isInteger(item.height) && item.height > 0, `${id}: image dimensions must be positive integers.`);
  };
  for (const person of content.participants) {
    record(person);
    if (person.publication !== 'published') continue;
    add(person.confirmation === 'confirmed', `${person.id}: a published participant must be confirmed for this edition.`);
    add(nonempty(person.name) && nonempty(person.firm), `${person.id}: published participants need a name and firm.`);
    if (person.website) {
      add(secureUrl(person.website), `${person.id}: website must use HTTPS.`);
      add(Boolean(person.websiteSource && secureUrl(person.websiteSource.url) && validDate(person.websiteSource.checkedOn)), `${person.id}: company websites need a source and review date.`);
    }
    if (person.biographySource) add(secureUrl(person.biographySource.url) && validDate(person.biographySource.checkedOn), `${person.id}: biography source must be traceable.`);
    picture(person.image, person.id);
    picture(person.companyLogo ?? null, `${person.id} company logo`);
  }
  const confirmedIds = new Set(getConfirmedParticipants(content, event).map(person => person.id));
  const dayIds = new Set<string>();
  for (const day of content.agenda) {
    add(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(day.id), `${day.id}: use a stable lowercase agenda day ID.`);
    add(!dayIds.has(day.id), `${day.id}: agenda day IDs must be unique.`);
    dayIds.add(day.id);
    add(validDate(day.date) && day.date >= event.startDate && day.date <= event.endDate, `${day.id}: agenda date must fall within this edition.`);
    add(day.timezone === event.timezone, `${day.id}: agenda timezone must match the event.`);
    for (const session of day.sessions) {
      record(session);
      if (session.publication !== 'published') continue;
      add(nonempty(session.title) && nonempty(session.type) && nonempty(session.room) && nonempty(session.description), `${session.id}: a published session needs a title, type, room and description.`);
      add(validTime(session.start) && validTime(session.end) && session.end > session.start, `${session.id}: session times must be valid and end after the start.`);
      add(session.access.length > 0 && session.access.every(nonempty), `${session.id}: state the session's access arrangements.`);
      add(session.accessibility.every(nonempty), `${session.id}: accessibility instructions cannot be blank.`);
      add(new Set(session.speakerIds).size === session.speakerIds.length, `${session.id}: speaker references must be unique.`);
      for (const speakerId of session.speakerIds) add(confirmedIds.has(speakerId), `${session.id}: ${speakerId} is not a published, confirmed participant for this edition.`);
    }
  }
  for (const partner of content.partners) {
    record(partner);
    if (partner.publication !== 'published') continue;
    add(partner.confirmation === 'confirmed', `${partner.id}: a published partner must be confirmed for this edition.`);
    add(nonempty(partner.name) && nonempty(partner.tier) && nonempty(partner.description), `${partner.id}: published partners need a name, tier and description.`);
    if (partner.website) add(secureUrl(partner.website), `${partner.id}: website must use HTTPS.`);
    picture(partner.image, partner.id);
  }
  for (const instruction of Object.values(content.venue).flat()) {
    record(instruction);
    if (instruction.publication !== 'published') continue;
    add(nonempty(instruction.title) && nonempty(instruction.text), `${instruction.id}: published venue guidance needs a title and instructions.`);
    if (instruction.link) add(nonempty(instruction.link.label) && localOrSecureUrl(instruction.link.href), `${instruction.id}: venue links need a label and safe destination.`);
  }
  const snapshot = content.startupOffers;
  if (snapshot) {
    record(snapshot);
    if (snapshot.publication === 'published') {
      add(officialEventUrl(snapshot.checkoutUrl, event.id, true), `${snapshot.id}: registration must belong to this edition.`);
      add(snapshot.offers.length > 0, `${snapshot.id}: published offer snapshots need at least one offer.`);
      const offerIds = new Set(snapshot.offers.map(offer => offer.id));
      add(offerIds.size === snapshot.offers.length, `${snapshot.id}: offer IDs must be unique.`);
      for (const offer of snapshot.offers) {
        add([offer.id, offer.name, offer.price, offer.unit, offer.quantityLabel, offer.description].every(nonempty), `${offer.id}: offer information cannot be blank.`);
        add(Number.isInteger(offer.attendees) && offer.attendees > 0, `${offer.id}: attendee quantity must be a positive integer.`);
        add(offer.benefits.length > 0 && offer.benefits.every(nonempty), `${offer.id}: published benefits cannot be blank.`);
      }
      for (const row of snapshot.comparison) {
        add(nonempty(row.label), `${snapshot.id}: comparison rows need a label.`);
        add(Object.keys(row.values).length === offerIds.size && Object.keys(row.values).every(id => offerIds.has(id)) && Object.values(row.values).every(nonempty), `${snapshot.id}: each comparison row must provide exactly one value for every offer.`);
      }
    }
  }
  return issues;
}

export function assertValidEventContent(content: EventContent, event: Summit): void {
  const issues = validateEventContent(content, event);
  if (issues.length) throw new Error(`Invalid event content for ${event.id}:\n${issues.join('\n')}`);
}

/** These selectors preserve publication and edition boundaries at rendering time. */
export function getConfirmedParticipants(content: EventContent, event: Summit): EventParticipant[] {
  if (content.eventId !== event.id) return [];
  return content.participants.filter(person => person.eventId === event.id && person.publication === 'published' && person.confirmation === 'confirmed');
}

export function getAgendaDays(content: EventContent, event: Summit): AgendaDay[] {
  if (content.eventId !== event.id || ['cancelled', 'postponed'].includes(event.status)) return [];
  return content.agenda.filter(day => day.timezone === event.timezone && day.date >= event.startDate && day.date <= event.endDate)
    .map(day => ({ ...day, sessions: day.sessions.filter(session => session.eventId === event.id && session.publication === 'published').toSorted((a, b) => a.start.localeCompare(b.start) || a.room.localeCompare(b.room)) }))
    .filter(day => day.sessions.length > 0).toSorted((a, b) => a.date.localeCompare(b.date));
}

export function getConfirmedPartners(content: EventContent, event: Summit): EventPartner[] {
  if (content.eventId !== event.id) return [];
  return content.partners.filter(partner => partner.eventId === event.id && partner.publication === 'published' && partner.confirmation === 'confirmed');
}

export function getVenueInstructions(content: EventContent, event: Summit) {
  return Object.entries(content.venue).map(([category, items]) => ({ category, items: content.eventId === event.id ? items.filter(item => item.eventId === event.id && item.publication === 'published') : [] })).filter(group => group.items.length > 0);
}

/** Historical, postponed and cancelled editions never receive an active checkout snapshot. */
export function getStartupOfferSnapshot(content: EventContent | undefined, event: Summit, now = new Date()): StartupOfferSnapshot | null {
  const snapshot = content?.startupOffers;
  return content?.eventId === event.id && snapshot?.eventId === event.id && snapshot.publication === 'published' && officialEventUrl(snapshot.checkoutUrl, event.id, true) && isUpcoming(event, now) ? snapshot : null;
}

export function getOfferComparison(snapshot: StartupOfferSnapshot): OfferComparison[] {
  return [{ label: 'Attendee quantity', values: Object.fromEntries(snapshot.offers.map(offer => [offer.id, String(offer.attendees)])) }, ...snapshot.comparison];
}

export function formatContentDate(value: string): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${value}T00:00:00Z`));
}

export function formatSessionTime(value: string): string {
  const [hour, minute] = value.split(':').map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'am' : 'pm'}`;
}
