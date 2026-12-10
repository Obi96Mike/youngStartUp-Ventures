import { isUpcoming, type Summit } from '../data/site.ts';
import type { EventParticipant, EventSource } from './event-content.ts';

export interface ProfileImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit?: string;
}

export interface ProfileBiography {
  text: string;
  source: EventSource;
}

export interface ProfileWebsite {
  url: string;
  label: string | null;
  source: EventSource;
}

export interface PersonProfile {
  id: string;
  name: string;
  firm: string;
  role: string | null;
  image: ProfileImage | null;
  companyLogo: ProfileImage | null;
  companyLogoBackground?: 'light' | 'dark';
  biography: ProfileBiography | null;
  companyWebsite: ProfileWebsite | null;
  linkedIn?: ProfileWebsite | null;
  publication: {
    kind: 'historical-listing' | 'recent-summit-listing' | 'confirmed-edition';
    eventId: string | null;
    sourcePageEventId: string;
    label: string;
    note: string;
  };
  source: EventSource;
}

export interface ProfileDetails {
  role?: string | null;
  image: ProfileImage | null;
  companyLogo: ProfileImage | null;
  companyLogoBackground?: 'light' | 'dark';
  biography: ProfileBiography | null;
  companyWebsite: ProfileWebsite | null;
  linkedIn?: ProfileWebsite | null;
}

function secureUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch { return false; }
}

function validDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`)) &&
    new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;
}

export function personId(name: string): string {
  return name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** A typographic abbreviation only, never an imitation of an official logo. */
export function companyInitials(name: string): string {
  const words = name.replace(/[()]/g, ' ').split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return words.slice(0, 2).map(word => word[0]).join('').toUpperCase();
}

export function validatePersonProfiles(people: PersonProfile[]): string[] {
  const issues: string[] = [];
  const ids = new Set<string>();
  const source = (value: EventSource | undefined, owner: string) => {
    if (!value || !secureUrl(value.url) || !validDate(value.checkedOn)) issues.push(`${owner}: an HTTPS source and valid review date are required.`);
  };
  const image = (value: ProfileImage | null, owner: string) => {
    if (value === null) return;
    if (!value || !/^\/(?:images|assets)\/[a-z0-9_./-]+\.(?:avif|webp|png|jpe?g|svg)$/i.test(value.src) || value.src.split('/').some(part => part === '..' || part === '.')) issues.push(`${owner}: image must be a safe local asset.`);
    if (!value || typeof value.alt !== 'string' || !Number.isInteger(value.width) || value.width < 1 || !Number.isInteger(value.height) || value.height < 1) issues.push(`${owner}: explicit alt text and positive intrinsic dimensions are required.`);
  };
  for (const person of people) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(person.id) || ids.has(person.id)) issues.push(`${person.id}: use a unique stable ID.`);
    ids.add(person.id);
    if (!person.name.trim() || !person.firm.trim()) issues.push(`${person.id}: name and company are required.`);
    source(person.source, person.id);
    image(person.image, `${person.id} portrait`);
    image(person.companyLogo, `${person.id} company logo`);
    if (person.companyLogoBackground && !['light', 'dark'].includes(person.companyLogoBackground)) issues.push(`${person.id}: logo background must be light or dark.`);
    if (!person.publication.label.trim() || !person.publication.note.trim() || !person.publication.sourcePageEventId.trim()) issues.push(`${person.id}: publication context is required.`);
    if (person.publication.kind === 'recent-summit-listing' && person.publication.eventId !== null) issues.push(`${person.id}: a recent-summit listing must not invent an experience edition.`);
    if (person.publication.kind === 'confirmed-edition' && !person.publication.eventId) issues.push(`${person.id}: confirmation requires an exact edition.`);
    if (person.biography) {
      if (!person.biography.text.trim()) issues.push(`${person.id}: biography text cannot be blank.`);
      source(person.biography.source, `${person.id} biography`);
    }
    if (person.companyWebsite) {
      if (!secureUrl(person.companyWebsite.url)) issues.push(`${person.id}: company website must use HTTPS.`);
      source(person.companyWebsite.source, `${person.id} company website`);
    }
    if (person.linkedIn) {
      let validLinkedIn = false;
      if (secureUrl(person.linkedIn.url)) {
        const url = new URL(person.linkedIn.url);
        validLinkedIn = /^(?:www\.)?linkedin\.com$/.test(url.hostname) && /^\/in\/[^/]+\/?$/.test(url.pathname);
      }
      if (!validLinkedIn) issues.push(`${person.id}: LinkedIn must be an HTTPS personal profile URL.`);
      source(person.linkedIn.source, `${person.id} LinkedIn`);
    }
  }
  return issues;
}

export function assertPersonProfiles(people: PersonProfile[]): PersonProfile[] {
  const issues = validatePersonProfiles(people);
  if (issues.length) throw new Error(`Invalid person profiles:\n${issues.join('\n')}`);
  return people;
}

export function toEventPersonProfile(person: EventParticipant, event: Summit): PersonProfile {
  if (person.eventId !== event.id || person.publication !== 'published' || person.confirmation !== 'confirmed') {
    throw new Error('Only published, confirmed records for this exact edition can become event profiles.');
  }
  const current = isUpcoming(event);
  return {
    id: person.id,
    name: person.name,
    firm: person.firm,
    role: person.role,
    image: person.image,
    companyLogo: person.companyLogo ?? null,
    biography: person.biography ? { text: person.biography, source: person.biographySource ?? person.source } : null,
    companyWebsite: person.website && person.websiteSource ? { url: person.website, label: null, source: person.websiteSource } : null,
    publication: {
      kind: current ? 'confirmed-edition' : 'historical-listing',
      eventId: event.id,
      sourcePageEventId: event.id,
      label: current ? `Confirmed for ${event.name}` : `Published for ${event.name}`,
      note: current
        ? 'Confirmation is specific to this event. A profile does not reserve a meeting or establish investment interest.'
        : 'Name, role and company are shown as published for this edition. This listing does not establish attendance or participation in a later summit.',
    },
    source: person.source,
  };
}

export function publishedProfileText(person: PersonProfile): string {
  if (person.publication.kind === 'confirmed-edition') {
    return `${person.name} is listed for this edition${person.role ? ` as ${person.role}` : ''} with ${person.firm}.`;
  }
  return `${person.name} appears in YSV’s published selection${person.role ? ` as ${person.role}` : ''} with ${person.firm}.`;
}
