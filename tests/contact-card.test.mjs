import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };

const page = pages['/contact-us/'].body;
const form = page.match(/<form\b[^>]*data-kind="contact"[^>]*>[\s\S]*?<\/form>/)?.[0];

test('the contact page uses the homepage card and keeps both contact anchors', () => {
  assert.match(page, /href="#enquiry"/);
  assert.match(page, /id="enquiry"/);
  assert.match(page, /id="contact-support" class="newsletter-container"/);
  assert.match(page, /class="newsletter-layers" aria-hidden="true"/);
  assert.match(page, /id="contact-message-title"[^>]*>Send Us a <span[^>]*>Message<\/span>/);
  assert.doesNotMatch(page, /data-newsletter-design|Join Over|contact-photo/);
  assert.match(form, /aria-labelledby="contact-message-title"/);
  assert.match(form, /action="\/api\/leads\/" method="post" data-lead-form/);
  assert.match(form, /href="\/privacy\/"/);
  assert.match(form, /data-submit-label="Send Message"/);
});

test('contact controls preserve order, requirements and two independent optional permissions', () => {
  const fields = Array.from(form.matchAll(/<(?:input|textarea|select)\b[^>]*name="([^"]+)"[^>]*>/g))
    .filter(([tag, name]) => !tag.includes('type="hidden"') && name !== 'website');
  assert.deepEqual(fields.map(([,name]) => name), [
    'firstName', 'lastName', 'email', 'companyUrl', 'organization', 'industry', 'message',
    'marketingPermission', 'presentationInterest',
  ]);
  assert.deepEqual(fields.filter(([tag]) => /\brequired\b/.test(tag)).map(([,name]) => name),
    ['firstName', 'lastName', 'email', 'companyUrl', 'message']);
  for (const [tag] of fields.slice(-2)) {
    assert.match(tag, /type="checkbox"/);
    assert.doesNotMatch(tag, /\bchecked\b/);
  }
  assert.match(form, /minlength="10" maxlength="3000"/);
  assert.match(form, /name="intent" value="general"/);
  assert.match(form, /name="event" value="general"/);
});
