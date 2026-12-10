import test, { type TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { handleLeadRequest, LeadRateLimiter, SPEAKER_CATEGORIES, validateLead, type LeadRequestOptions } from '../src/lib/leads.ts';

const origin = 'https://preview.example.test';
function payload(overrides: Record<string, unknown> = {}) {
  return { kind: 'contact', name: 'Test Founder', email: 'founder@example.test', organization: 'Example Test Company', event: 'vsw27', intent: 'general', message: 'A fictional test enquiry about startup attendance.', investorType: '', marketingPermission: false, subscriptionPermission: false, sourcePath: '/contact-us/', requestId: randomUUID(), website: '', ...overrides };
}
function request(data: unknown, extraHeaders: Record<string, string> = {}) {
  return new Request(`${origin}/api/leads/`, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json', Accept: 'application/json', ...extraHeaders }, body: JSON.stringify(data) });
}
function setup(t: TestContext, overrides: LeadRequestOptions = {}): LeadRequestOptions & { storePath: string } {
  const folder = mkdtempSync(join(tmpdir(), 'ysv-form-test-'));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  return { mode: 'local', storePath: join(folder, 'private', 'leads.sqlite'), clientAddress: '127.0.0.1', limiter: new LeadRateLimiter(), ...overrides };
}
function stored(path: string) {
  const db = new DatabaseSync(path, { readOnly: true });
  try { return db.prepare('SELECT id, status, payload_json FROM leads').all(); } finally { db.close(); }
}

test('validation keeps individual investors eligible and marketing optional', () => {
  const result = validateLead(payload({ kind: 'investor', intent: 'investor-participation', organization: '', investorType: 'angel' }));
  assert.deepEqual(result.errors, {});
  assert.equal(result.value?.marketingPermission, false);
  assert.equal(result.value?.organization, '');
});

function speakerPayload(overrides: Record<string, unknown> = {}) {
  return payload({ kind: 'speaker', intent: 'speaking', name: undefined, firstName: ' Test ', lastName: ' Speaker ', jobTitle: ' Investment Partner ', companyUrl: 'https://example.test', category: 'Investor', linkedInProfile: 'https://www.linkedin.com/in/fictional-speaker', speakingExperience: 'A fictional panel and workshop presentation.', bio: 'A fictional professional biography.', topicSuggestions: 'Early stage investment trends', sourcePath: '/investors/', ...overrides });
}

test('speaking application preserves all eleven fields and derives the receiver name and message', () => {
  const result = validateLead(speakerPayload());
  assert.deepEqual(result.errors, {});
  assert.equal(result.value?.firstName, 'Test');
  assert.equal(result.value?.lastName, 'Speaker');
  assert.equal(result.value?.name, 'Test Speaker');
  assert.equal(result.value?.jobTitle, 'Investment Partner');
  assert.equal(result.value?.email, 'founder@example.test');
  assert.equal(result.value?.organization, 'Example Test Company');
  assert.equal(result.value?.companyUrl, 'https://example.test');
  assert.equal(result.value?.category, 'Investor');
  assert.equal(result.value?.linkedInProfile, 'https://www.linkedin.com/in/fictional-speaker');
  assert.equal(result.value?.speakingExperience, 'A fictional panel and workshop presentation.');
  assert.equal(result.value?.message, result.value?.speakingExperience);
  assert.equal(result.value?.bio, 'A fictional professional biography.');
  assert.equal(result.value?.topicSuggestions, 'Early stage investment trends');
  assert.equal(result.value?.marketingPermission, false);
  assert.equal(result.value?.subscriptionPermission, false);
});

test('speaking application requires exactly its eight required details and permits empty optional fields', () => {
  for (const key of ['firstName', 'lastName', 'jobTitle', 'email', 'organization', 'companyUrl', 'category', 'speakingExperience']) {
    const result = validateLead(speakerPayload({ [key]: '' }));
    assert.equal(result.value, undefined, key);
    assert.ok(result.errors[key], key);
  }
  assert.ok(validateLead(speakerPayload({ linkedInProfile: '', bio: '', topicSuggestions: '' })).value);
  for (const category of SPEAKER_CATEGORIES) assert.ok(validateLead(speakerPayload({ category })).value, category);
});

test('speaking application rejects unsupported categories, unsafe URLs and oversized details', () => {
  for (const changes of [
    { category: 'Unsupported' }, { category: [] }, { jobTitle: 42 }, { jobTitle: 'x'.repeat(161) },
    { speakingExperience: 'x'.repeat(3001) }, { bio: 'x'.repeat(3001) }, { topicSuggestions: 'x'.repeat(501) },
    { companyUrl: 'javascript:alert(1)' }, { linkedInProfile: 'javascript:alert(1)' },
    { linkedInProfile: 'https://linkedin.com.evil.test/in/profile' }, { linkedInProfile: 'https://user:password@www.linkedin.com/in/profile' },
    { event: 'nyvs26' }, { intent: 'investor-participation' },
  ]) {
    const result = validateLead(speakerPayload(changes));
    assert.equal(result.value, undefined, JSON.stringify(changes));
    assert.ok(Object.keys(result.errors).length, JSON.stringify(changes));
  }
});

test('source submission keeps the complete speaker payload in its existing local test store', async t => {
  const options = setup(t);
  const input = speakerPayload();
  const response = await handleLeadRequest(request(input), options);
  assert.equal(response.status, 201);
  const records = stored(options.storePath);
  assert.equal(records.length, 1);
  assert.deepEqual(JSON.parse(String(records[0]?.payload_json)), validateLead(input).value);
});

function partnershipPayload(overrides: Record<string, unknown> = {}) {
  return payload({ kind: 'sponsor', intent: 'sponsorship', name: undefined, firstName: ' Test ', lastName: ' Partner ', jobTitle: ' Partnerships Director ', phone: ' +254 712 345678 ', companyUrl: 'https://company.example.test', sourcePath: '/partners/', ...overrides });
}

test('expanded partnership enquiry preserves all eight details and requires each one', () => {
  const result = validateLead(partnershipPayload());
  assert.deepEqual(result.errors, {});
  assert.equal(result.value?.email, 'founder@example.test');
  assert.equal(result.value?.firstName, 'Test');
  assert.equal(result.value?.lastName, 'Partner');
  assert.equal(result.value?.name, 'Test Partner');
  assert.equal(result.value?.jobTitle, 'Partnerships Director');
  assert.equal(result.value?.phone, '+254 712 345678');
  assert.equal(result.value?.organization, 'Example Test Company');
  assert.equal(result.value?.companyUrl, 'https://company.example.test');
  assert.equal(result.value?.message, 'A fictional test enquiry about startup attendance.');
  assert.equal(result.value?.marketingPermission, false);
  for (const key of ['email', 'firstName', 'lastName', 'jobTitle', 'phone', 'organization', 'companyUrl', 'message']) {
    const invalid = validateLead(partnershipPayload({ [key]: '' }));
    assert.equal(invalid.value, undefined, key);
    assert.ok(invalid.errors[key], key);
  }
});

test('partnership phone validation supports international, local and extension formats', () => {
  for (const phone of ['+254 712 345678', '+1 (212) 555-0100', '+44 20 7946 0123 ext. 204', '020 7946 0123', '020.7946.0123 x204', '+49 (0)30 12345678', '1234567 #123']) {
    const result = validateLead(partnershipPayload({ phone }));
    assert.ok(result.value, phone);
    assert.equal(result.value.phone, phone);
  }
  for (const phone of ['12', 'abc', '++254712345678', '+254 call 712345678', '1234567890123456', 254712345678, ['+254712345678']]) {
    assert.ok(validateLead(partnershipPayload({ phone })).errors.phone, String(phone));
  }
});

test('legacy event sponsor enquiries remain valid without split-name partnership-only fields', () => {
  const result = validateLead(payload({ kind: 'sponsor', intent: 'sponsorship' }));
  assert.deepEqual(result.errors, {});
  assert.equal(result.value?.name, 'Test Founder');
  for (const key of ['firstName', 'lastName', 'jobTitle', 'phone', 'companyUrl']) assert.equal(Object.hasOwn(result.value!, key), false, key);
});

test('source partnership submission retains separate names, job, phone and company URL', async t => {
  const options = setup(t);
  const input = partnershipPayload();
  const response = await handleLeadRequest(request(input), options);
  assert.equal(response.status, 201);
  const records = stored(options.storePath);
  assert.equal(records.length, 1);
  assert.deepEqual(JSON.parse(String(records[0]?.payload_json)), validateLead(input).value);
});

test('updates require explicit subscription permission and reject past-event subscriptions', () => {
  const input = payload({ kind: 'updates', intent: 'ticket', name: '', message: '' });
  assert.ok(validateLead(input).errors.subscriptionPermission);
  assert.ok(validateLead({ ...input, subscriptionPermission: true, event: 'nyvs26' }).errors.event);
  const valid = validateLead({ ...input, subscriptionPermission: true, intent: 'venture-nurturing' });
  assert.equal(valid.value?.intent, 'nurturing');
  assert.equal(valid.value?.marketingPermission, false);
});

test('split contact details derive the receiver name and preserve independent optional preferences', () => {
  for (const marketingPermission of [false, true]) {
    for (const presentationInterest of [false, true]) {
      const result = validateLead(payload({ name: undefined, firstName: '  Test  ', lastName: '  Founder  ', companyUrl: 'https://company.example.test/about', industry: 'Life Sciences/BioTech', marketingPermission, presentationInterest }));
      assert.deepEqual(result.errors, {});
      assert.equal(result.value?.name, 'Test Founder');
      assert.equal(result.value?.firstName, 'Test');
      assert.equal(result.value?.lastName, 'Founder');
      assert.equal(result.value?.companyUrl, 'https://company.example.test/about');
      assert.equal(result.value?.industry, 'Life Sciences/BioTech');
      assert.equal(result.value?.marketingPermission, marketingPermission);
      assert.equal(result.value?.presentationInterest, presentationInterest);
      assert.equal(result.value?.subscriptionPermission, false);
    }
  }
  const optional = validateLead(payload({ name: undefined, firstName: 'Test', lastName: 'Founder', companyUrl: 'http://company.example.test', organization: '', industry: '' }));
  assert.ok(optional.value);
  assert.equal(optional.value.presentationInterest, false);
});

test('split contact validation rejects incomplete names, unsafe company URLs and unsupported industries', () => {
  const input = payload({ name: undefined, firstName: 'Test', lastName: 'Founder', companyUrl: 'https://company.example.test', industry: 'AI' });
  const invalid: [Record<string, unknown>, string][] = [
    [{ firstName: '' }, 'firstName'], [{ lastName: undefined }, 'lastName'], [{ firstName: 42 }, 'firstName'],
    [{ lastName: 'x'.repeat(61) }, 'lastName'], [{ companyUrl: '' }, 'companyUrl'], [{ companyUrl: [] }, 'companyUrl'],
    [{ companyUrl: 'javascript:alert(1)' }, 'companyUrl'], [{ companyUrl: 'ftp://company.example.test' }, 'companyUrl'],
    [{ companyUrl: 'https://login:password@company.example.test' }, 'companyUrl'], [{ companyUrl: 'https://company.example.test/a b' }, 'companyUrl'],
    [{ industry: 'Unlisted sector' }, 'industry'], [{ industry: ['AI'] }, 'industry'], [{ presentationInterest: 'yes' }, 'presentationInterest'],
  ];
  for (const [changes, field] of invalid) {
    const result = validateLead({ ...input, ...changes });
    assert.equal(result.value, undefined);
    assert.ok(result.errors[field], field);
  }
  const legacy = validateLead(payload());
  assert.ok(legacy.value);
  assert.equal(Object.hasOwn(legacy.value, 'firstName'), false);
  assert.equal(Object.hasOwn(legacy.value, 'companyUrl'), false);
  assert.equal(Object.hasOwn(legacy.value, 'presentationInterest'), false);
});

test('valid local submission is privately persisted and explicitly not sent', async t => {
  const options = setup(t);
  assert.equal(existsSync(options.storePath), false);
  const response = await handleLeadRequest(request(payload({ name: undefined, firstName: 'Test', lastName: 'Founder', companyUrl: 'https://company.example.test', industry: 'Medtech', presentationInterest: true })), options);
  assert.equal(response.status, 201);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  const result = await response.json();
  assert.equal(result.code, 'saved_locally');
  assert.match(result.message, /not been sent/);
  assert.match(result.message, /no email subscription/);
  const rows = stored(options.storePath);
  assert.equal(rows.length, 1);
  assert.equal(rows[0]?.status, 'local');
  const entry = JSON.parse(String(rows[0]?.payload_json));
  assert.equal(entry.firstName, 'Test');
  assert.equal(entry.lastName, 'Founder');
  assert.equal(entry.name, 'Test Founder');
  assert.equal(entry.companyUrl, 'https://company.example.test');
  assert.equal(entry.industry, 'Medtech');
  assert.equal(entry.presentationInterest, true);
  assert.equal(entry.marketingPermission, false);
  assert.equal(statSync(options.storePath).mode & 0o777, 0o600);
});

test('invalid data and honeypots never create a database', async t => {
  const options = setup(t);
  const invalid = await handleLeadRequest(request(payload({ email: 'not-an-email', message: 'short' })), options);
  assert.equal(invalid.status, 422);
  const result = await invalid.json();
  assert.ok(result.fieldErrors.email);
  assert.ok(result.fieldErrors.message);
  const honeypot = await handleLeadRequest(request(payload({ website: 'automated-input' })), options);
  assert.equal(honeypot.status, 422);
  assert.equal(existsSync(options.storePath), false);
});

test('cross-origin, absent-origin and cross-site requests are rejected before persistence', async t => {
  const options = setup(t);
  const rejectedHeaders: Record<string, string>[] = [{ Origin: 'https://other.example.test' }, { Origin: '' }, { 'Sec-Fetch-Site': 'cross-site' }];
  for (const headers of rejectedHeaders) {
    const response = await handleLeadRequest(request(payload(), headers), options);
    assert.equal(response.status, 403);
  }
  assert.equal(existsSync(options.storePath), false);
});

test('GET cannot list private submissions', async t => {
  const options = setup(t);
  const response = await handleLeadRequest(new Request(`${origin}/api/leads/`), options);
  assert.equal(response.status, 405);
  assert.equal(existsSync(options.storePath), false);
});

test('body size is bounded with and without a Content-Length header', async t => {
  const options = setup(t);
  const large = payload({ message: 'x'.repeat(20_000) });
  assert.equal((await handleLeadRequest(request(large), options)).status, 413);
  assert.equal((await handleLeadRequest(request(payload(), { 'Content-Length': '99999' }), options)).status, 413);
  assert.equal(existsSync(options.storePath), false);
});

test('unsupported, malformed and duplicate-field bodies fail safely', async t => {
  const options = setup(t);
  assert.equal((await handleLeadRequest(request(payload(), { 'Content-Type': 'text/plain' }), options)).status, 415);
  const broken = new Request(`${origin}/api/leads/`, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: '{broken' });
  assert.equal((await handleLeadRequest(broken, options)).status, 400);
  const duplicate = new Request(`${origin}/api/leads/`, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'email=one%40example.test&email=two%40example.test' });
  assert.equal((await handleLeadRequest(duplicate, options)).status, 400);
  assert.equal(existsSync(options.storePath), false);
});

test('idempotent retry and equivalent new request share one receipt; changed content conflicts', async t => {
  const options = setup(t);
  const input = payload();
  const first = await (await handleLeadRequest(request(input), options)).json();
  const repeat = await (await handleLeadRequest(request(input), options)).json();
  const equivalent = await (await handleLeadRequest(request({ ...input, requestId: randomUUID(), sourcePath: '/startups/' }), options)).json();
  assert.equal(repeat.receipt, first.receipt);
  assert.equal(equivalent.receipt, first.receipt);
  assert.equal(repeat.duplicate, true);
  assert.equal(stored(options.storePath).length, 1);
  const conflict = await handleLeadRequest(request({ ...input, message: 'A different fictional enquiry with the same reference.' }), options);
  assert.equal(conflict.status, 409);
});

test('header and payload request references must agree', async t => {
  const options = setup(t);
  const response = await handleLeadRequest(request(payload(), { 'Idempotency-Key': randomUUID() }), options);
  assert.equal(response.status, 409);
  assert.equal(existsSync(options.storePath), false);
});

test('rate limit returns retry guidance and expires', async t => {
  let clock = 1_800_000_000_000;
  const options = setup(t, { now: () => clock });
  const input = payload();
  for (let attempt = 0; attempt < 8; attempt++) assert.ok((await handleLeadRequest(request(input), options)).ok);
  const limited = await handleLeadRequest(request(input), options);
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get('retry-after')) > 0);
  clock += 10 * 60_000;
  assert.ok((await handleLeadRequest(request(input), options)).ok);
});

test('webhook must be configured securely before any data is stored', async t => {
  const options = setup(t, { mode: 'webhook', webhookUrl: 'http://insecure.example.test/receive' });
  const response = await handleLeadRequest(request(payload()), options);
  assert.equal(response.status, 503);
  assert.equal(existsSync(options.storePath), false);
});

test('connected success follows receiver acceptance and repeat never sends twice', async t => {
  let calls = 0;
  let sent: Record<string, unknown> | undefined;
  const options = setup(t, { mode: 'webhook', webhookUrl: 'https://receiver.example.test/leads', webhookToken: 'test-only-secret', fetcher: (async (_url, init) => {
    calls++;
    const headers = new Headers(init?.headers);
    assert.equal(headers.get('authorization'), 'Bearer test-only-secret');
    assert.match(headers.get('idempotency-key') ?? '', /^YSV-/);
    assert.equal(init?.redirect, 'error');
    sent = JSON.parse(String(init?.body));
    return new Response(null, { status: 202 });
  }) as typeof fetch });
  const input = payload({ kind: 'newsletter', name: '', event: 'general', intent: 'newsletter', message: '', subscriptionPermission: true });
  const first = await handleLeadRequest(request(input), options);
  const result = await first.json();
  assert.equal(first.status, 201);
  assert.equal(result.code, 'received');
  assert.equal(sent?.subscriptionPermission, true);
  assert.equal(sent?.marketingPermission, false);
  assert.equal(stored(options.storePath)[0]?.status, 'delivered');
  await handleLeadRequest(request(input), options);
  assert.equal(calls, 1);
  assert.doesNotMatch(JSON.stringify(result), /test-only-secret/);
});

test('failed delivery stays failed, preserves retry identity and can subsequently succeed', async t => {
  const keys: string[] = [];
  let accepted = false;
  const options = setup(t, { mode: 'webhook', webhookUrl: 'https://receiver.example.test/leads', fetcher: (async (_url, init) => {
    keys.push(new Headers(init?.headers).get('idempotency-key') ?? '');
    return new Response(null, { status: accepted ? 204 : 502 });
  }) as typeof fetch });
  const input = payload();
  const failure = await handleLeadRequest(request(input), options);
  assert.equal(failure.status, 503);
  assert.equal((await failure.json()).code, 'delivery_unconfirmed');
  assert.equal(stored(options.storePath)[0]?.status, 'failed');
  accepted = true;
  assert.equal((await handleLeadRequest(request(input), options)).status, 201);
  assert.equal(keys.length, 2);
  assert.equal(keys[0], keys[1]);
  assert.equal(stored(options.storePath).length, 1);
  assert.equal(stored(options.storePath)[0]?.status, 'delivered');
});

test('concurrent duplicate waits instead of sending a second webhook request', async t => {
  let finish: (() => void) | undefined;
  let started: (() => void) | undefined;
  const began = new Promise<void>(resolve => { started = resolve; });
  const hold = new Promise<void>(resolve => { finish = resolve; });
  let calls = 0;
  const options = setup(t, { mode: 'webhook', webhookUrl: 'https://receiver.example.test/leads', fetcher: (async () => { calls++; started?.(); await hold; return new Response(null, { status: 204 }); }) as typeof fetch });
  const input = payload();
  const first = handleLeadRequest(request(input), options);
  await began;
  const second = await handleLeadRequest(request(input), options);
  assert.equal(second.status, 409);
  assert.equal((await second.json()).code, 'request_in_progress');
  finish?.();
  assert.equal((await first).status, 201);
  assert.equal(calls, 1);
});

test('native form receives a readable HTML receipt without exposing entered content', async t => {
  const options = setup(t);
  const input = payload({ message: '<script>alert("not executable")</script> Fictional test content.' });
  const data = new URLSearchParams(Object.entries(input).map(([key, value]) => [key, String(value)]));
  const response = await handleLeadRequest(new Request(`${origin}/api/leads/`, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'text/html' }, body: data }), options);
  assert.equal(response.status, 201);
  assert.match(response.headers.get('content-type') ?? '', /text\/html/);
  const html = await response.text();
  assert.match(html, /Your request receipt/);
  assert.doesNotMatch(html, /<script>|founder@example/);
  assert.match(response.headers.get('content-security-policy') ?? '', /default-src 'none'/);
  assert.match(String(stored(options.storePath)[0]?.payload_json), /not executable/);
});
