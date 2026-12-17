import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };
import { recentWestInvestorProfiles } from '../astro-source/src/data/investor-profiles.ts';

const gallery = pages['/events/vsw27/'].body.split('id="community-investors"')[1].split('id="explore-summit"')[0];

test('West gallery includes every recent investor with a portrait and logo, in directory order', () => {
  const cards = [...gallery.matchAll(/<li\b[^>]+data-investor="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  const people = recentWestInvestorProfiles.filter(p => p.image && p.companyLogo);
  assert.ok(people.length >= 20);
  assert.match(gallery, /The 2027 lineup will appear here as investors are confirmed/);
  assert.deepEqual(cards.map(match => match[1]), people.map(p => p.id));
  for (const [i, person] of people.entries()) {
    const [poster, details] = cards[i][2].split('<details');
    assert.ok(poster.includes('>' + person.name + '</h3>'));
    assert.ok(poster.includes('>' + person.firm + '</p>'));
    for (const image of [person.image, person.companyLogo]) assert.ok(poster.includes('src="' + image.src + '"'));
    const dialog = 'west-overview-' + person.id + '-dialog';
    assert.ok(poster.includes('aria-controls="' + dialog + '"'));
    assert.ok(details.includes('data-person-inline'));
    assert.ok(details.includes('id="' + dialog + '"'));
    assert.ok(details.includes('data-person-dialog'));
  }
});

test('West gallery keeps manual controls and its speaker directory link', () => {
  for (const name of ['Previous investor', 'Next investor', 'Pause investor rotation']) {
    assert.ok(gallery.includes('aria-label="' + name + '" aria-controls="investor-track"'));
  }
  assert.match(gallery, /href="\/events\/vsw27\/speakers\/"/);
  assert.doesNotMatch(gallery, /data-testimonial-carousel/);
});
