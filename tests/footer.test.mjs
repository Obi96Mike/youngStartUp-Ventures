import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };

test('general and event footers expose all four link groups without any disclosure controls', () => {
  for (const path of ['/', '/events/vsw27/']) {
    const footer = pages[path].body.match(/<footer\b[^>]*id="site-footer"[^>]*>([\s\S]*?)<\/footer>/)?.[1];
    assert.ok(footer, path);
    const groups = [...footer.matchAll(/<nav class="footer-group"[^>]*aria-label="([^"]+)"[^>]*>([\s\S]*?)<\/nav>/g)];
    assert.deepEqual(groups.map(([, title]) => title), ['Pitch', 'Attend', 'Connect', 'Discover']);
    for (const [, title, group] of groups) {
      assert.ok(group.includes('>' + title + '</h2>'), title);
      assert.match(group, /<ul\b[^>]*>[\s\S]*?<a href=/);
      assert.doesNotMatch(group, /<button|<details|aria-expanded|\s(?:inert|hidden)\b/);
    }
    assert.equal(footer.match(/<button\b/g)?.length, 1);
    assert.match(footer, /<button\b[^>]*data-cookie-settings/);
  }
});
