import test from 'node:test';
import assert from 'node:assert/strict';
import pages from '../preview/pages.json' with { type: 'json' };
import sectors from '../astro-source/src/data/vsw27-published-sectors.json' with { type: 'json' };

test('Featured Sectors lists every focus area without requiring interaction', () => {
  const section = pages['/startups/'].body.match(/<section\b[^>]*id="featured-sectors"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(section, 'Missing Featured Sectors');
  assert.doesNotMatch(section, /<(?:details|summary|button)\b|\shidden(?:\s|=|>)/i);

  const cards = [...section.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)];
  const expected = [
    ...sectors.categories.map(({ name, subsectors }) => [name, subsectors]),
    [sectors.seedStage.name, sectors.seedStage.focusAreas],
  ];
  const actual = cards.map(([, card]) => {
    const name = card.match(/<h3\b[^>]*>([^<]+)<\/h3>/)?.[1];
    const items = [...card.matchAll(/<li\b[^>]*>([^<]+)<\/li>/g)].map(([, item]) => item.replaceAll('&amp;', '&'));
    return [name?.replaceAll('&amp;', '&'), items];
  });
  assert.deepEqual(actual, expected);
});
