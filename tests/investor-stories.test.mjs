import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };
import audiences from '../astro-source/src/data/investor-audiences.json' with { type: 'json' };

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

test('all four investor profiles are readable without opening a card and the hero links directly to the form', () => {
  const html = pages['/investors/'].body;
  const gallery = html.match(/<section\b[^>]*aria-labelledby="audience-title"[^>]*>.*?<\/section>/s)?.[0];
  assert.ok(gallery);
  assert.doesNotMatch(gallery, /<(?:button|details|summary)\b|aria-expanded/);
  const profiles = gallery.match(/<article\b[^>]*>.*?<\/article>/gs) ?? [];
  assert.equal(profiles.length, 4);
  for (const [index, card] of profiles.entries()) {
    const { title, benefits } = audiences[index];
    assert.ok(card.includes(title.replaceAll('&', '&amp;')));
    assert.ok(card.includes('id="audience-' + title[0] + '"'));
    assert.ok(card.includes('data-initial="' + title[0] + '"'));
    assert.doesNotMatch(card, /\sstyle\s*=/i);
    assert.match(card, /<img\b[^>]*srcset=/);
    assert.deepEqual(Array.from(card.matchAll(/<li\b[^>]*>(.*?)<\/li>/gs), m => m[1].replaceAll('&amp;', '&')), benefits);
  }
  assert.doesNotMatch(html, /speaking-invitation|Bring your experience to the stage/);
  assert.equal(html.match(/href="#apply-to-speak"/g)?.length, 1);
  assert.equal(html.match(/id="apply-to-speak"/g)?.length, 1);
});
