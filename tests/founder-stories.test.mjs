import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };

const names = markup => Array.from(markup.matchAll(/data-carousel-name="([^"]+)"/g), match => match[1]);
const homepage = names(pages['/'].body);
const west = [
  'Wolf Shlagman', 'Scott Larson', 'Cora Leibig', 'Mo Hamzian',
  'Igal Ladabaum', 'Isaac Bright', 'Samantha Scott', 'Ross Bundy',
];
const allFounders = [
  ...west, 'Ruben Dua', 'Margaret Seeley', 'Ali Tehrani', 'Bobby Nims', 'Cindy Ball', 'Michael Hummel',
];

for (const [path, anchor] of [['/startups/', 'founder-testimonials'], ['/events/vsw27/startups/', 'founder-stories']]) {
  test(path + ' shares the quote-only carousel with an independent founder lineup', () => {
    const section = pages[path].body.match(new RegExp(`<section id="${anchor}"[^>]*>.*?</section>`, 's'))?.[0];
    assert.ok(section);
    assert.match(section, /aria-label="Founders In Their Own Words"/);
    assert.match(section, /data-community-deck/);
    assert.doesNotMatch(section, /<h2|Explore all testimonials|data-testimonial-carousel|data-pause-on-hover/i);
    assert.match(section, /data-deck-rotation/);
    assert.match(section, /aria-label="Previous story"/);
    assert.match(section, /aria-label="Next story"/);
    const expected = path === '/startups/' ? allFounders : west;
    assert.equal((section.match(/<img src="\/images\/testimonials\//g) ?? []).length, expected.length);
    assert.deepEqual(names(section), expected);
    assert.ok(names(section).slice(0, 2).every(name => !homepage.includes(name)));
    assert.doesNotMatch(section, /data-linkedin-open|data-story-open/);
    if (path === '/startups/') {
      assert.match(section, /cite="https:\/\/www.linkedin.com\/posts\/fiercely-shop/);
      assert.match(section, /cite="https:\/\/www.linkedin.com\/posts\/youngstartup-ventures/);
    }
    assert.match(section, /over-subscribed investment round/);
    assert.match(section, /rounded out our convertible note offering/);
    assert.match(section, /actually closing some funding/);
  });
}
