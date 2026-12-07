import test from 'node:test';
import assert from 'node:assert/strict';
import { summits } from '../src/data/site.ts';
import { eventContent, getEventContent } from '../src/data/event-content.ts';
import {
  assertValidEventContent, getAgendaDays, getConfirmedParticipants, getConfirmedPartners,
  getOfferComparison, getStartupOfferSnapshot, getVenueInstructions, validateEventContent,
  type EventContent,
} from '../src/lib/event-content.ts';

const west = summits.find(event => event.id === 'vsw27')!;
const newYork = summits.find(event => event.id === 'nyvs26')!;
const reviewDate = new Date('2026-12-07T12:00:00Z');
const source = { url: 'https://youngstartup.com/events/vsw27/', checkedOn: '2026-12-07' };

// Test-only editorial records exercise the future populated paths. They never
// enter the public dataset, build content, or a production agenda.
function populatedFixture(): EventContent {
  const content = structuredClone(eventContent.vsw27);
  content.participants = [{
    id: 'test-participant', eventId: 'vsw27', publication: 'published', source,
    confirmation: 'confirmed', name: 'Test participant', firm: 'Test firm',
    role: null, biography: null, image: null, website: null,
  }];
  content.agenda = [{
    id: 'day-one', date: '2027-05-18', timezone: 'America/Los_Angeles', label: null,
    sessions: [{
      id: 'test-session', eventId: 'vsw27', publication: 'published', source,
      title: 'Test session', type: 'Discussion', start: '09:30', end: '10:00',
      room: 'Test room', description: 'Test-only programme fixture.',
      speakerIds: ['test-participant'], access: ['Test access instruction.'], accessibility: [], status: 'scheduled',
    }],
  }];
  content.partners = [{
    id: 'test-partner', eventId: 'vsw27', publication: 'published', source,
    confirmation: 'confirmed', name: 'Test partner', tier: 'Test tier',
    description: 'Test-only partner fixture.', image: null, website: null,
  }];
  content.venue.arrival = [{
    id: 'test-arrival', eventId: 'vsw27', publication: 'published', source,
    title: 'Test arrival', text: 'Test-only arrival instruction.', link: null,
  }];
  return content;
}

test('both editorial datasets validate and unknown current rosters remain empty', () => {
  for (const event of summits) {
    const content = getEventContent(event)!;
    assert.deepEqual(validateEventContent(content, event), []);
    assert.deepEqual(getAgendaDays(content, event), []);
    assert.deepEqual(getConfirmedParticipants(content, event), []);
    assert.deepEqual(getConfirmedPartners(content, event), []);
    assert.deepEqual(getVenueInstructions(content, event), []);
  }
});

test('unverified West detail handoffs use the verified overview without replacing verified destinations', () => {
  assert.equal(eventContent.vsw27.official.agenda, 'https://youngstartup.com/events/vsw27/');
  assert.equal(eventContent.vsw27.official.partners, 'https://youngstartup.com/events/vsw27/');
  assert.equal(eventContent.vsw27.official.venue, 'https://youngstartup.com/events/vsw27/venue');
  assert.equal(eventContent.vsw27.official.registration, 'https://youngstartup.com/events/vsw27/registration');
  assert.equal(eventContent.nyvs26.official.agenda, 'https://youngstartup.com/events/nyvs26/agenda');
  assert.equal(eventContent.nyvs26.official.partners, 'https://youngstartup.com/events/nyvs26/partners');
});

test('the verified offer snapshot preserves edition, date and 1/1/3 attendee quantities', () => {
  const snapshot = getStartupOfferSnapshot(eventContent.vsw27, west, reviewDate)!;
  assert.equal(snapshot.eventId, 'vsw27');
  assert.equal(snapshot.source.checkedOn, '2026-12-07');
  assert.deepEqual(snapshot.offers.map(offer => offer.attendees), [1, 1, 3]);
  assert.deepEqual(snapshot.offers.map(offer => offer.price), ['$397', '$497', '$1,297']);
  assert.deepEqual(getOfferComparison(snapshot)[0].values, { silver: '1', gold: '1', platinum: '3' });
});

test('purchase snapshots cannot cross editions or survive a closed lifecycle', () => {
  assert.equal(getStartupOfferSnapshot(eventContent.vsw27, newYork, reviewDate), null);
  assert.equal(getStartupOfferSnapshot(eventContent.nyvs26, newYork, reviewDate), null);
  for (const status of ['past', 'cancelled', 'postponed'] as const) {
    assert.equal(getStartupOfferSnapshot(eventContent.vsw27, { ...west, status }, reviewDate), null);
  }
  assert.equal(getStartupOfferSnapshot(eventContent.vsw27, west, new Date('2027-05-20T07:00:00Z')), null);
});

test('fully approved editorial records are available without requiring media', () => {
  const content = populatedFixture();
  assert.doesNotThrow(() => assertValidEventContent(content, west));
  assert.equal(getAgendaDays(content, west)[0].sessions[0].speakerIds[0], 'test-participant');
  assert.equal(getConfirmedParticipants(content, west)[0].image, null);
  assert.equal(getConfirmedPartners(content, west)[0].image, null);
  assert.equal(getVenueInstructions(content, west)[0].category, 'arrival');
});

test('draft and unconfirmed people or partners never become a current roster', () => {
  const content = populatedFixture();
  content.participants[0].publication = 'draft';
  content.partners[0].confirmation = 'pending';
  content.venue.arrival[0].publication = 'draft';
  assert.equal(getConfirmedParticipants(content, west).length, 0);
  assert.equal(getConfirmedPartners(content, west).length, 0);
  assert.equal(getVenueInstructions(content, west).length, 0);
  const issues = validateEventContent(content, west).join('\n');
  assert.match(issues, /published partner must be confirmed/);
  assert.match(issues, /not a published, confirmed participant/);
});

test('a timed session rejects wrong-edition dates, timezone, speaker links and access', () => {
  const content = populatedFixture();
  content.agenda[0].date = '2024-05-18';
  content.agenda[0].timezone = 'America/New_York';
  content.agenda[0].sessions[0].speakerIds = ['unverified-person'];
  content.agenda[0].sessions[0].end = '09:00';
  content.agenda[0].sessions[0].access = [];
  const issues = validateEventContent(content, west).join('\n');
  assert.match(issues, /agenda date must fall within this edition/);
  assert.match(issues, /timezone must match/);
  assert.match(issues, /not a published, confirmed participant/);
  assert.match(issues, /end after the start/);
  assert.match(issues, /access arrangements/);
  assert.equal(getAgendaDays(content, west).length, 0);
});

test('cancelled or postponed editions do not render an active timed programme', () => {
  const content = populatedFixture();
  assert.equal(getAgendaDays(content, { ...west, status: 'cancelled' }).length, 0);
  assert.equal(getAgendaDays(content, { ...west, status: 'postponed' }).length, 0);
});

test('published records require traceable evidence and accessible local images', () => {
  const content = populatedFixture();
  content.participants[0].source = { url: '', checkedOn: '2026-02-30' };
  content.participants[0].image = { src: 'https://example.com/person.webp', alt: '', width: 0, height: 0 };
  const issues = validateEventContent(content, west).join('\n');
  assert.match(issues, /HTTPS source URL/);
  assert.match(issues, /valid checkedOn date/);
  assert.match(issues, /local image path or null/);
  assert.match(issues, /alternative text/);
  assert.match(issues, /dimensions must be positive/);
});

test('offer comparisons reject mismatched keys and another edition’s checkout', () => {
  const content = structuredClone(eventContent.vsw27);
  content.startupOffers!.checkoutUrl = 'https://youngstartup.com/events/nyvs26/registration';
  content.startupOffers!.comparison[0].values = { gold: 'Included' };
  const issues = validateEventContent(content, west).join('\n');
  assert.match(issues, /registration must belong to this edition/);
  assert.match(issues, /exactly one value for every offer/);
});

test('foreign-edition records are rejected and cannot appear in a destination roster', () => {
  const content = populatedFixture();
  content.participants[0].eventId = 'nyvs26';
  content.partners[0].eventId = 'nyvs26';
  content.venue.arrival[0].eventId = 'nyvs26';
  assert.match(validateEventContent(content, west).join('\n'), /different edition/);
  assert.deepEqual(getConfirmedParticipants(content, west), []);
  assert.deepEqual(getConfirmedPartners(content, west), []);
  assert.deepEqual(getVenueInstructions(content, west), []);
});
