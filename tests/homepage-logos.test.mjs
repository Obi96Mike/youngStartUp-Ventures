import test from 'node:test';
import assert from 'node:assert/strict';
import pages from '../preview/pages.json' with { type: 'json' };
import { seasonFor } from '../astro-source/src/scripts/venture-ripple.ts';

test('VC artwork follows US seasons and accepts only known preview choices', () => {
  const months = Array.from({ length: 12 }, (_, i) => seasonFor(i + 1));
  assert.deepEqual(months, [
    'Winter', 'Winter', 'Spring', 'Spring', 'Spring', 'Summer',
    'Summer', 'Summer', 'Fall', 'Fall', 'Fall', 'Winter',
  ]);
  for (const season of new Set(months)) assert.equal(seasonFor(1, season.toLowerCase()), season);
  assert.equal(seasonFor(6, 'unknown'), 'Summer');
});

for (const path of ['/', '/homepage-preview/']) {
  test(`${path} puts the seasonal VC section after the company history`, () => {
    const { body } = pages[path];
    const about = body.indexOf('data-visual-about');
    const firms = body.indexOf('data-venture-logo-slider');
    assert.ok(about >= 0 && firms > about && firms < body.indexOf('id="who-attends"'));
    assert.match(body, /<canvas class="vc-landscape" aria-hidden="true"/);
    assert.match(body, /<canvas class="vc-motifs" aria-hidden="true"/);
  });

  test(`${path} keeps VC logo sizing independent of inline styles in both scrolling copies`, () => {
    const { body } = pages[path];
    const section = body.match(/<section\b[^>]*data-venture-logo-slider[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(section, 'Missing venture firm logos');
    assert.doesNotMatch(section, /<button\b/);
    const firms = [...section.matchAll(/data-vc-firm="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(firms).size, 36);
    const artwork = [...section.matchAll(/<span\b[^>]*class="vc-logo-artwork\b[^>]*>[\s\S]*?<\/span>/g)];
    assert.equal(artwork.length, firms.length * 2);
    for (const [mark] of artwork) {
      // Production serves style-src 'self'. An inline size or offset is ignored.
      assert.doesNotMatch(mark, /\sstyle\s*=/i);
      assert.match(mark, /<(img|svg)\b/);
    }
  });
}
