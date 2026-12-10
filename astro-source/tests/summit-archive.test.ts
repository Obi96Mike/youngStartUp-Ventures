import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import published from '../src/data/summit-archive.json' with { type: 'json' };
import { getPastSummitEditions } from '../src/data/summit-archive.ts';
import { getIndexableRoutes, publicRoutes } from '../src/data/routes.ts';

test('the unified directory preserves the complete official inventory and local event route', () => {
  const editions = getPastSummitEditions(new Date('2026-12-10T12:00:00Z'));
  assert.equal(editions.length, 70);
  assert.equal(new Set(editions.map(edition => edition.id)).size, 70);
  assert.deepEqual(editions.map(edition => edition.id), published.items.map(edition => edition.id));
  assert.equal(editions.find(edition => edition.id === 'nyvs26')?.href, '/events/nyvs26/');
  for (const edition of editions) {
    if (edition.id !== 'nyvs26') assert.equal(edition.href, published.items.find(item => item.id === edition.id)?.originalUrl);
    assert.ok(existsSync(new URL(`../public${edition.photo.src}`, import.meta.url)), edition.photo.src);
    assert.match(edition.dates, new RegExp(String(edition.year)), edition.id);
  }
  assert.equal(editions.find(edition => edition.id === 'west2017')?.dates, 'February 28–March 1, 2017');
});

test('a current summit enters the archive only after its final local calendar day', () => {
  const before = getPastSummitEditions(new Date('2027-05-20T06:59:59Z'));
  const after = getPastSummitEditions(new Date('2027-05-20T07:00:00Z'));
  assert.ok(!before.some(edition => edition.id === 'vsw27'));
  assert.equal(after.length, 71);
  assert.equal(after[0].id, 'vsw27');
  assert.equal(after[0].href, '/events/vsw27/');
  assert.equal(new Set(after.map(edition => edition.id)).size, after.length);
});

test('the old archive URL is not an indexed or separately exported content page', () => {
  assert.ok(publicRoutes.includes('/summits/'));
  assert.ok(!publicRoutes.includes('/summits/past/'));
  assert.ok(!getIndexableRoutes().includes('/summits/past/'));
});
