import test from 'node:test';
import assert from 'node:assert/strict';
import { historicalInvestorProfiles, recentWestInvestorProfiles } from '../src/data/investor-profiles.ts';
import { personId, companyInitials, toEventPersonProfile, validatePersonProfiles } from '../src/lib/person-profiles.ts';
import { summits } from '../src/data/site.ts';
import type { EventParticipant } from '../src/lib/event-content.ts';

test('historical and recent-summit profiles retain distinct evidence with sourced profile details', () => {
  assert.equal(historicalInvestorProfiles.length, 6);
  assert.equal(recentWestInvestorProfiles.length, 20);
  assert.deepEqual(validatePersonProfiles([...historicalInvestorProfiles, ...recentWestInvestorProfiles]), []);
  assert.ok(historicalInvestorProfiles.every(person => person.publication.kind === 'historical-listing' && person.publication.eventId === 'nyvs26'));
  assert.ok(historicalInvestorProfiles.every(person => person.image !== null));
  assert.ok(recentWestInvestorProfiles.every(person => person.publication.kind === 'recent-summit-listing' && person.publication.eventId === null));
  assert.ok(recentWestInvestorProfiles.every(person => person.image && person.companyLogo && person.biography && person.linkedIn && person.companyWebsite && person.role));
  assert.ok([...historicalInvestorProfiles, ...recentWestInvestorProfiles].filter(person => person.companyWebsite).length >= 12);
});

test('profile validation rejects unsafe assets, unsupported company links and invented edition context', () => {
  const person = structuredClone(recentWestInvestorProfiles[0]);
  person.image = { src: '/images/../private.png', alt: '', width: 200, height: 200 };
  person.companyLogo = { src: 'https://logo-service.example/company.svg', alt: '', width: 0, height: 0 };
  person.companyWebsite = { url: 'javascript:alert(1)', label: null, source: { url: '', checkedOn: '2026-02-30' } };
  person.biography = { text: 'Unverified text.', source: { url: '', checkedOn: '2026-12-07' } };
  person.publication.eventId = 'vsw27';
  person.linkedIn = { url: 'https://linkedin.com.evil.example/in/mark-adams/', label: null, source: { url: '', checkedOn: '2026-12-10' } };
  const issues = validatePersonProfiles([person]).join('\n');
  assert.match(issues, /safe local asset/);
  assert.match(issues, /positive intrinsic dimensions/);
  assert.match(issues, /website must use HTTPS/);
  assert.match(issues, /biography: an HTTPS source/);
  assert.match(issues, /must not invent an experience edition/);
  assert.match(issues, /LinkedIn must be an HTTPS personal profile URL/);
});

test('profile IDs remain deterministic and company marks are simple initials', () => {
  assert.equal(personId('Corey Christian'), 'corey-christian');
  assert.equal(personId('Érica Duignan'), 'erica-duignan');
  assert.equal(companyInitials('Bosch Ventures'), 'BV');
  assert.equal(companyInitials('ADVentures (Analog Devices)'), 'AA');
  assert.match(validatePersonProfiles([historicalInvestorProfiles[0], historicalInvestorProfiles[0]]).join('\n'), /unique stable ID/);
});

test('event mapping cannot turn pending or foreign-edition records into confirmed profiles', () => {
  const event = summits.find(item => item.id === 'vsw27')!;
  const person: EventParticipant = {
    id: 'test-person', eventId: event.id, publication: 'published', confirmation: 'confirmed',
    name: 'Test person', firm: 'Test company', role: null, biography: null, image: null, website: null,
    source: { url: event.source, checkedOn: '2026-12-07' },
  };
  assert.equal(toEventPersonProfile(person, event).publication.eventId, event.id);
  assert.throws(() => toEventPersonProfile({ ...person, confirmation: 'pending' }, event), /exact edition/);
  assert.throws(() => toEventPersonProfile({ ...person, publication: 'draft' }, event), /exact edition/);
  assert.throws(() => toEventPersonProfile({ ...person, eventId: 'nyvs26' }, event), /exact edition/);
});

test('an event website without a source is not rendered as a verified company destination', () => {
  const event = summits.find(item => item.id === 'nyvs26')!;
  const source = { url: event.source, checkedOn: '2026-12-07' };
  const person: EventParticipant = {
    id: 'test-person', eventId: event.id, publication: 'published', confirmation: 'confirmed',
    name: 'Test person', firm: 'Test company', role: null, biography: null, image: null,
    website: 'https://example.com/', source,
  };
  assert.equal(toEventPersonProfile(person, event).companyWebsite, null);
  assert.equal(toEventPersonProfile({ ...person, websiteSource: source }, event).companyWebsite?.url, 'https://example.com/');
  assert.equal(toEventPersonProfile(person, event).publication.kind, 'historical-listing');
});
