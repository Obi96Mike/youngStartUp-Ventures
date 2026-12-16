import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };

test('the Investors page uses the quote-only carousel with seven investor portraits', () => {
  const html = pages['/investors/'].body;
  const section = html.match(/<section id="investor-testimonials"[^>]*>.*?<\/section>/s)?.[0];
  assert.ok(section);
  assert.match(section, /aria-label="What Our Investors Say"/);
  assert.match(section, /data-community-deck/);
  assert.doesNotMatch(section, /<h2|Explore all testimonials|data-testimonial-carousel|data-pause-on-hover/i);
  assert.match(section, /data-deck-rotation/);
  assert.match(section, /aria-label="Previous story"/);
  assert.match(section, /aria-label="Next story"/);
  assert.deepEqual(Array.from(section.matchAll(/data-carousel-name="([^"]+)"/g), match => match[1]), [
    'Dave Kirkpatrick', 'Chenoa Farnsworth', 'Mary Lincoln Campbell', 'Peter Longo',
    'Dan Burstein', 'Nicole Shimer', 'Daniel Ellis',
  ]);
  assert.equal((section.match(/<img src="\/images\/testimonials\//g) ?? []).length, 7);
  assert.ok(html.indexOf('id="apply-to-speak"') > html.indexOf(section));
});
