import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };

const signup = path => pages[path].body.match(/<section class="home-newsletter"[^>]*>[\s\S]*?<\/section>/)?.[0];

test('only the main homepage opts into the newsletter card', () => {
  const withCard = Object.keys(pages).filter(path => signup(path)?.includes('data-newsletter-card'));
  assert.deepEqual(withCard, ['/']);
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
