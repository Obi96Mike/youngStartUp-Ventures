import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };

const signup = path => pages[path].body.match(/<section class="home-newsletter"[^>]*>[\s\S]*?<\/section>/)?.[0];

test('every existing newsletter uses one shared layered card', () => {
  const routes = Object.keys(pages).filter(path => pages[path].body.includes('data-newsletter-design'));
  for (const path of ['/', '/homepage-preview/', '/about-us/', '/resources/', '/startups/', '/events/vsw27/startups/', '/events/vsw27/venue/']) {
    assert.ok(routes.includes(path), path);
  }
  for (const path of routes) {
    const card = signup(path);
    assert.match(card, /data-newsletter-card/, path);
    assert.match(card, /class="newsletter-layers" aria-hidden="true"/, path);
    assert.equal(pages[path].body.match(/data-newsletter-design/g).length, 1, path);
    assert.match(card, /name="subscriptionPermission"[^>]*required/, path);
    assert.match(card, /href="\/privacy\/"/, path);
  }
});

test('the shared layout preserves the startup audience and venue-specific requirements', () => {
  for (const path of ['/startups/', '/events/vsw27/startups/']) {
    const startup = signup(path);
    assert.match(startup, /type="hidden" name="audience" value="Startup"/);
    assert.doesNotMatch(startup, /<select/);
    assert.match(startup, />Subscribe<\/button>/);
  }
  const venue = signup('/events/vsw27/venue/');
  assert.match(venue, /Special Promotions!/);
  assert.match(venue, />Sign Up<\/button>/);
  for (const name of ['firstname', 'lastname', 'email', 'company', 'audience']) {
    assert.match(venue, new RegExp('name="' + name + '"[^>]*required'));
  }
});

test('the card preserves the shared signup wording, fields and consent controls', () => {
  const card = signup('/');
  const original = signup('/about-us/');
  const text = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const form = html => html.match(/<form\b[\s\S]*?<\/form>/)?.[0];
  assert.ok(form(card)?.includes('data-newsletter-design'));
  assert.equal(text(card), text(original));
  assert.equal(form(card), form(original));
});
