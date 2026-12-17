import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };

const cards = [
  {
    route: '/investors/', anchor: 'apply-to-speak', heading: 'speaker-application-heading',
    kind: 'speaker', intent: 'speaking',
    fields: ['firstName', 'lastName', 'jobTitle', 'email', 'organization', 'companyUrl', 'category',
      'linkedInProfile', 'speakingExperience', 'bio', 'topicSuggestions'],
    optional: ['linkedInProfile', 'bio', 'topicSuggestions'],
  },
  {
    route: '/partners/', anchor: 'partnership-enquiry', heading: 'partnership-form-heading',
    kind: 'sponsor', intent: 'sponsorship',
    fields: ['email', 'firstName', 'lastName', 'jobTitle', 'phone', 'organization', 'companyUrl', 'message'],
    optional: [],
  },
];

for (const card of cards) {
  test(card.route + ' uses the shared card and keeps its own enquiry fields and destination', () => {
    const body = pages[card.route].body;
    const start = body.indexOf('id="' + card.anchor + '"');
    assert.ok(start >= 0);
    const content = body.slice(start).split('</form>')[0];
    assert.match(content, /class="newsletter-container"/);
    assert.match(content, /class="newsletter-layers" aria-hidden="true"/);
    assert.ok(content.includes('id="' + card.heading + '"'));
    const form = content.slice(content.indexOf('<form '));
    assert.match(form, /action="\/api\/leads\/" method="post" data-lead-form/);
    assert.ok(form.includes('data-kind="' + card.kind + '"'));
    assert.ok(form.includes('name="intent" value="' + card.intent + '"'));
    assert.match(form, /href="\/privacy\/"/);
    const controls = Array.from(form.matchAll(/<(?:input|textarea|select)\b[^>]*name="([^"]+)"[^>]*>/g))
      .filter(([tag, name]) => !tag.includes('type="hidden"') && name !== 'website');
    assert.deepEqual(controls.map(([,name]) => name), card.fields);
    assert.deepEqual(controls.filter(([tag]) => !/\brequired\b/.test(tag)).map(([,name]) => name), card.optional);
  });
}
