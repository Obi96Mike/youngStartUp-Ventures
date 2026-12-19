import assert from 'node:assert/strict';
import test from 'node:test';
import sectors from '../astro-source/src/data/vsw27-published-sectors.json' with { type: 'json' };
import westSectors from '../astro-source/src/data/nyvs26-featured-sectors.json' with { type: 'json' };
import pages from '../preview/pages.json' with { type: 'json' };

const page = pages['/startups/'].body;
const gallery = page.match(/<section\b[^>]*id="featured-sectors"[^>]*>[\s\S]*?<\/section>/)?.[0];
const plain = markup => markup.replace(/<[^>]+>/g, '').replaceAll('&amp;', '&').trim();

test('Startups uses the homepage palette across the sector grid, outcomes and benefits', () => {
  assert.match(page, /class="[^"]*\bbrand-palette\b[^"]*"[\s\S]*?id="featured-sectors"[\s\S]*?id="startup-benefits"/);
  assert.match(page, /<section\b[^>]*class="[^"]*\bbrand-benefits\b[^"]*"[^>]*id="what-you-get"/);
  assert.equal((page.match(/data-startup-motion-word\b/g) ?? []).length, 3);
  assert.equal((page.match(/<details\b[^>]*data-benefit-item\b/g) ?? []).length, 4);
});

test('Startups keeps its own photo and application actions separate from the homepage video', () => {
  const startups = page.match(/<section\b[^>]*aria-labelledby="innovators-title"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(startups);
  assert.match(plain(startups), /Call for Top Innovators/);
  assert.match(startups, /<img\b[^>]*class="backdrop"/);
  assert.doesNotMatch(startups, /<video\b|data-summit-countdown/);
  const home = pages['/'].body.match(/<section\b[^>]*data-hero-media[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(home);
  assert.match(plain(home), /Where Innovation Meets Capital/);
  assert.match(home, /data-summit-countdown/);
  assert.match(startups, /href="\/events\/vsw27\/startups\/#apply-to-present"[^>]*>APPLY TO PRESENT</);
  assert.match(startups, /href="\/events\/vsw27\/startups\/#startup-pricing"[^>]*>ATTEND AS A STARTUP</);
});

test('Featured Sectors shows the complete list on arrival, without disclosure controls', () => {
  assert.ok(gallery);
  assert.doesNotMatch(gallery, /<(?:details|summary|button)\b|sector-toggle|aria-expanded|\sstyle\s*=/);
  const masks = Array.from(gallery.matchAll(/<mask id="([^"]+)"/g), match => match[1]);
  assert.equal(new Set(masks).size, 8);
  const cards = gallery.match(/<article\b[^>]*>[\s\S]*?<\/article>/g);
  const expected = [...sectors.categories, { name: sectors.seedStage.name, subsectors: sectors.seedStage.focusAreas }];
  assert.equal(cards.length, expected.length);
  for (const [index, card] of cards.entries()) {
    assert.ok(card.includes('id="startup-sector-' + index + '"'));
    assert.equal(plain(card.match(/<h3\b[^>]*>[\s\S]*?<\/h3>/)[0]), expected[index].name);
    assert.match(card, /<svg\b[^>]*class="illustration"/);
    assert.ok(card.includes('mask="url(#' + masks[index] + ')"'));
    assert.match(card, /<image\b[^>]*href="\/images\/conference-gallery\//);
    const items = card.match(/<li\b[^>]*>[\s\S]*?<\/li>/g);
    assert.deepEqual(items.map(plain), expected[index].subsectors);
  }
  assert.match(cards.at(-1), /Seed-stage companies across these areas and more\./);
});

test('the hero leads to the full sector list with the selection figure emphasized and no programme link', () => {
  assert.match(page, /href="#featured-sectors"/);
  assert.doesNotMatch(gallery, /View the Startup Programme|href="\/events\/vsw27\/startups\/"/i);
  assert.equal(plain(gallery.match(/<strong\b[^>]*>[\s\S]*?<\/strong>/)[0]), 'more than 100 Top Innovators');
  assert.match(gallery, /Investment Bankers, and Strategic Partners\./);
  assert.doesNotMatch(gallery, /id="innovator-call"|class="badge"/);
});

test('Venture Summit West uses the shared grid with its own badge, sector list and anchors', () => {
  const eventPage = pages['/events/vsw27/startups/'].body;
  const west = eventPage.match(/<section\b[^>]*id="sectors"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(west);
  assert.match(west, /id="innovator-call"/);
  assert.match(west, /class="badge"[^>]*src="data:image\/svg\+xml[^"]+"/);
  assert.match(west, /id="seed-stage"/);
  assert.match(west, /class="sector-grid" data-card-grid/);
  assert.doesNotMatch(west, /<(?:summary|details|button)\b|aria-expanded/);
  assert.equal(plain(west.match(/<p\b[^>]*>.*?<\/p>/s)[0]), plain(gallery.match(/<p\b[^>]*>.*?<\/p>/s)[0]));
  const cards = west.match(/<article\b[^>]*>[\s\S]*?<\/article>/g) ?? [];
  assert.equal(cards.length, westSectors.length);
  for (const [i, card] of cards.entries()) {
    assert.equal(plain(card.match(/<h4\b[^>]*>.*?<\/h4>/s)[0]), westSectors[i].name);
    assert.deepEqual(card.match(/<li\b[^>]*>.*?<\/li>/gs).map(plain), westSectors[i].topics);
    assert.match(card, /<svg\b[^>]*class="illustration"/);
    assert.match(card, /<image\b[^>]*href="\/images\/conference-gallery\//);
  }
});
