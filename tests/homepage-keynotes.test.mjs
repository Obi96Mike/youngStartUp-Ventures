import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };
import proof from '../astro-source/src/data/homepage-proof.json' with { type: 'json' };

const gallery = pages['/'].body.match(/<section\b[^>]*data-past-keynote-section[^>]*>([\s\S]*?)<\/section>/)?.[1];

test('portrait crops and progress sizing work under the production style policy', () => {
  for (const path of ['/', '/homepage-preview/']) {
    const section = pages[path].body.match(/<section\b[^>]*data-past-keynote-section[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(section);
    assert.doesNotMatch(section, /\sstyle\s*=/i);
  }
});

test('the keynote ripple is decorative and the gallery explains keyboard navigation and pausing', () => {
  const ripple = gallery.match(/<svg\b[^>]*class="keynote-ripple"[^>]*>/)?.[0];
  assert.ok(ripple);
  assert.match(ripple, /aria-hidden="true"/);
  assert.match(ripple, /focusable="false"/);
  assert.match(gallery, /id="keynote-help"[^>]*>[^<]*arrow keys[^<]*pauses[^<]*keyboard focus/);
  assert.match(gallery, /id="keynote-gallery"[^>]*tabindex="0"[^>]*aria-describedby="keynote-help"/);
});

test('past keynotes stand apart from the upcoming investor roster', () => {
  assert.match(gallery, /<h2\b[^>]*>Past Keynote Speakers<\/h2>/);
  assert.doesNotMatch(gallery, /<a\b|A selection of speakers|Featured Speakers/);
  for (const name of ['Previous speaker', 'Next speaker']) {
    assert.ok(gallery.includes(`aria-label="${name}" aria-controls="keynote-gallery"`));
  }
});

test('all seven speaker profiles and their original logos are present before scripting', () => {
  const cards = [...gallery.matchAll(/<article\b[^>]*data-keynote-id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.equal(cards.length, 7);
  assert.deepEqual(cards.map(match => match[1]), proof.keynotes.map(person => person.id));
  for (const [i, person] of proof.keynotes.entries()) {
    const card = cards[i][2];
    assert.ok(card.includes(`>${person.name}</h3>`));
    assert.ok(card.includes(`>${person.role}, ${person.companyLabel}</p>`));
    assert.ok(card.includes(`src="${person.portrait.src}"`));
    assert.ok(card.includes(`href="${person.logo.src}"`));
  }
});

test('keynotes and West share the centered portrait stage and retain their own controls', () => {
  const west = pages['/events/vsw27/'].body.split('id="community-investors"')[1].split('id="explore-summit"')[0];
  for (const [section, kind] of [[gallery, 'speaker'], [west, 'investor']]) {
    assert.match(section, /<ul\b[^>]*class="portrait-stage"/);
    assert.match(section, /data-gallery-controls/);
    assert.match(section, /data-gallery-status/);
    assert.ok(section.includes('aria-label="Pause ' + kind + ' rotation"'));
    for (const direction of [-1, 1]) assert.ok(section.includes('data-step="' + direction + '"'));
  }
  assert.equal((gallery.match(/data-show-speaker/g) || []).length, proof.keynotes.length);
  assert.doesNotMatch(gallery, /data-person-open|<dialog/);
});
