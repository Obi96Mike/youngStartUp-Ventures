import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };

const about = pages['/about-us/'].body;

test('About Us and the homepage use the same light surfaces and benefits gradient', () => {
  for (const html of [pages['/'].body, about]) {
    assert.match(html, /class="[^"]*\bbrand-palette\b/);
    assert.match(html, /<section\b[^>]*class="[^"]*\bbrand-benefits\b/);
  }
  assert.match(about, /id="about-purpose-title"/);
  assert.equal((about.match(/class="about-purpose-card"/g) ?? []).length, 3);
});

test('About Us keeps team profiles and signup while removing the extra contact strip', () => {
  const teamStart = about.indexOf('id="our-team"');
  const signupStart = about.indexOf('id="newsletter"');
  assert.ok(teamStart >= 0 && signupStart > teamStart);
  const team = about.slice(teamStart, signupStart);
  assert.match(team, /Meet Our Team/);
  assert.match(team, /class="team-linkedin"/);
  assert.doesNotMatch(team, /team-footer|find the right way for you to get involved|Contact our team/i);
  assert.match(about.slice(signupStart), /href="\/contact-us\/"/);
});
