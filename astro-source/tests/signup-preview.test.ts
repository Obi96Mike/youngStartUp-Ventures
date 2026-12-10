import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateSignupPreview, type SignupPreviewValues } from '../src/scripts/signup-preview.ts';

const valid: SignupPreviewValues = {
  firstName: 'Preview', lastName: 'Founder', email: 'preview@example.test',
  companyStage: 'Example stage', password: 'Example7!', confirmPassword: 'Example7!',
};

test('signup preview accepts the documented required fields without a referral or invented stage enum', () => {
  assert.deepEqual(validateSignupPreview(valid), {});
  assert.deepEqual(validateSignupPreview({ ...valid, companyStage: 'Another sample stage' }), {});
});

test('signup preview identifies all missing required fields and invalid email syntax', () => {
  const empty = Object.fromEntries(Object.keys(valid).map(key => [key, ''])) as unknown as SignupPreviewValues;
  assert.deepEqual(Object.keys(validateSignupPreview(empty)), ['firstName','lastName','email','companyStage','password','confirmPassword']);
  assert.ok(validateSignupPreview({ ...valid, email: 'invalid-address' }).email);
});

test('password checks require length and all character classes, excluding whitespace from special characters', () => {
  for (const password of ['Aa1!', 'example7!', 'EXAMPLE7!', 'Example!!', 'Example77', 'Example7 ', 'Éxample77']) {
    assert.ok(validateSignupPreview({ ...valid, password, confirmPassword: password }).password, `Expected a password error for the ${password.length}-character test sample`);
  }
  assert.ok(validateSignupPreview({ ...valid, confirmPassword: 'Different7!' }).confirmPassword);
  const errors = validateSignupPreview({ ...valid, password: 'Example77', confirmPassword: 'Different7!' });
  assert.ok(!JSON.stringify(errors).includes('Example77'));
  assert.ok(!JSON.stringify(errors).includes('Different7!'));
});

test('uninitialized signup markup cannot serialize preview fields into native submission', () => {
  const page = readFileSync(new URL('../src/pages/signup/index.astro', import.meta.url), 'utf8');
  const form = page.match(/<form\b[^>]*data-signup-preview[\s\S]*?<\/form>/u)?.[0];
  assert.ok(form);
  const inputs = [...form.matchAll(/<(?:input|select)\b([^>]+)>/gu)];
  assert.equal(inputs.length, 7);
  for (const input of inputs) assert.doesNotMatch(input[1], /\bname\s*=/u);
  assert.match(form, /<button\b[^>]*type="submit"[^>]*data-signup-submit[^>]*disabled/u);
  assert.doesNotMatch(form, /data-lead-form|action="\/api\/leads\//u);
});
