import test from 'node:test';
import assert from 'node:assert/strict';
import pages from '../preview/pages.json' with { type: 'json' };

for (const path of ['/', '/homepage-preview/']) {
  test(`${path} keeps VC logo sizing independent of inline styles in both scrolling copies`, () => {
    const { body } = pages[path];
    const section = body.match(/<section\b[^>]*data-venture-logo-slider[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(section, 'Missing venture firm logos');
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
