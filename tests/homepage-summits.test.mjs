import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };

const showcase = pages['/'].body.match(/<section\b[^>]*data-summit-showcase[^>]*>([\s\S]*?)<\/section>/)?.[1];

test('the next summit separates startup applications from general ticket registration', () => {
  const featured = showcase.match(/<article\b[^>]*data-current-summit="true"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  assert.ok(featured?.includes('Next summit'));
  assert.match(featured, /href="\/events\/vsw27\/startups\/#apply-to-present"[^>]*>Apply to Present/);
  assert.match(featured, /href="\/events\/vsw27\/registration\/"[^>]*>Buy tickets/);
  assert.ok(pages['/events/vsw27/startups/'].body.includes('id="apply-to-present"'));
  assert.ok(pages['/events/vsw27/startups/'].body.includes('id="startup-pricing"'));
  assert.equal(pages['/events/vsw27/registration/'].status, 200);
});

test('each past city card links to the top of the Summits directory', () => {
  const cards = [...showcase.matchAll(/<li\b[^>]*data-summit-id="([^"]+)"[^>]*data-summit-kind="past"[^>]*>([\s\S]*?)<\/li>/g)];
  const directory = pages['/summits/'].body;
  const ids = [...directory.matchAll(/<li id="summit-([^"]+)"/g)].slice(0, 3).map(match => match[1]);
  assert.equal(cards.length, 3);
  assert.deepEqual(cards.map(match => match[1]), ids);
  assert.equal(pages['/summits/'].status, 200);
  for (const [, , card] of cards) {
    assert.equal(card.match(/<a\b/g)?.length, 1);
    assert.ok(card.includes('href="/summits/"'));
    assert.match(card, /<a\b[^>]*>[\s\S]*Past summit[\s\S]*<time\b[\s\S]*<h3\b[\s\S]*<\/a>/);
    assert.doesNotMatch(card, /View edition|View in archive|target="_blank"/i);
  }
});
