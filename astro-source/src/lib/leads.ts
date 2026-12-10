import { createHash, randomUUID } from 'node:crypto';
import { chmodSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export const FORM_KINDS = ['contact', 'sponsor', 'investor', 'speaker', 'updates', 'newsletter'] as const;
export type LeadKind = (typeof FORM_KINDS)[number];
export type FormMode = 'local' | 'webhook';
export const EVENT_IDS = ['general', 'vsw27', 'nyvs26'] as const;
export const INTENTS: Record<LeadKind, readonly string[]> = {
  contact: ['general', 'startup-attendance', 'presentation', 'investor-participation', 'sponsorship', 'media', 'accessibility', 'venture-nurturing'],
  sponsor: ['sponsorship'],
  investor: ['investor-participation'],
  speaker: ['speaking'],
  updates: ['general', 'ticket', 'application', 'nurturing'],
  newsletter: ['newsletter'],
};
export const INVESTOR_TYPES = ['venture-capital', 'corporate-venture', 'angel', 'family-office', 'private-equity', 'other-investor'] as const;
export const CONTACT_INDUSTRIES = ['AI', 'Cleantech', 'Digital Health', 'Fintech', 'Life Sciences/BioTech', 'Medtech', 'Tech'] as const;
// Values are retained from the official Apply to Speak form. Its two internal
// “(manual)” suffixes are omitted from the public-facing option labels.
export const SPEAKER_CATEGORIES = ['Service Provider', 'Press (manual)', 'Startup', 'Investor', 'University Venture Fund (manual)'] as const;

export interface LeadPayload {
  kind: LeadKind;
  name: string;
  email: string;
  organization: string;
  event: string;
  intent: string;
  message: string;
  investorType: string;
  marketingPermission: boolean;
  subscriptionPermission: boolean;
  sourcePath: string;
  requestId: string;
  firstName?: string;
  lastName?: string;
  companyUrl?: string;
  industry?: string;
  presentationInterest?: boolean;
  jobTitle?: string;
  phone?: string;
  category?: string;
  linkedInProfile?: string;
  speakingExperience?: string;
  bio?: string;
  topicSuggestions?: string;
}

export interface LeadResult {
  ok: boolean;
  code: string;
  message: string;
  fieldErrors?: Record<string, string>;
  receipt?: string;
  mode?: FormMode;
  duplicate?: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const MAX_BYTES = 16_384;
const DUPLICATE_WINDOW_MS = 10 * 60_000;
const PENDING_WINDOW_MS = 30_000;
const RATE_WINDOW_MS = 10 * 60_000;
const RATE_LIMIT = 8;
const RATE_BUCKETS = 2048;

export function validateLead(input: unknown): { value?: LeadPayload; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { errors: { form: 'Please submit the form using the fields provided.' } };
  }
  const raw = input as Record<string, unknown>;
  const read = (key: string, max: number, required = false): string => {
    const item = raw[key];
    if (item !== undefined && typeof item !== 'string') {
      errors[key] = 'Use a text value for this field.';
      return '';
    }
    const value = (typeof item === 'string' ? item : '').trim();
    if (required && !value) errors[key] = 'Please complete this field.';
    else if (value.length > max) errors[key] = `Use ${max} characters or fewer.`;
    else if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(value)) errors[key] = 'Remove unsupported control characters.';
    return value;
  };
  const bool = (key: string): boolean => {
    const item = raw[key];
    if (item === undefined || item === false || item === 'false' || item === '') return false;
    if (item === true || item === 'true' || item === 'on') return true;
    errors[key] = 'Choose the checkbox option to give permission.';
    return false;
  };
  const kindValue = read('kind', 30, true);
  const kind = FORM_KINDS.includes(kindValue as LeadKind) ? kindValue as LeadKind : 'contact';
  if (!FORM_KINDS.includes(kindValue as LeadKind)) errors.kind = 'Choose a supported enquiry type.';
  const subscription = kind === 'updates' || kind === 'newsletter';
  const speaker = kind === 'speaker';
  // Legacy enquiry forms still send a single name. New split-name forms
  // supply both the separate values and the combined name used by receivers.
  const splitContact = kind === 'contact' && (Object.hasOwn(raw, 'firstName') || Object.hasOwn(raw, 'lastName'));
  const splitSponsor = kind === 'sponsor' && (Object.hasOwn(raw, 'firstName') || Object.hasOwn(raw, 'lastName'));
  const splitName = splitContact || splitSponsor || speaker;
  const firstName = read('firstName', 60, splitName);
  const lastName = read('lastName', 60, splitName);
  const legacyName = read('name', 120, !subscription && !splitName);
  const name = splitName ? `${firstName} ${lastName}`.trim() : legacyName;
  const email = read('email', 254, true).toLowerCase();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u.test(email)) errors.email = 'Enter a valid email address, such as name@company.com.';
  const organization = read('organization', 160, kind === 'sponsor' || speaker);
  const companyUrl = read('companyUrl', 500, splitContact || splitSponsor || speaker);
  if (companyUrl) {
    try {
      const url = new URL(companyUrl);
      if (!/^https?:\/\//iu.test(companyUrl) || /\s/u.test(companyUrl) || !['http:', 'https:'].includes(url.protocol) || !url.hostname || url.username || url.password) throw new Error('Invalid company URL');
    } catch {
      errors.companyUrl = 'Enter a full company URL beginning with https:// or http://, without login details.';
    }
  }
  const industry = read('industry', 40);
  if (industry && !CONTACT_INDUSTRIES.includes(industry as (typeof CONTACT_INDUSTRIES)[number])) errors.industry = 'Choose an industry from the available options.';
  const jobTitle = speaker || splitSponsor ? read('jobTitle', 160, true) : '';
  const phone = splitSponsor ? read('phone', 60, true) : '';
  if (phone) {
    const parts = phone.match(/^(\+?[\d\s().-]+?)(?:\s*(?:ext\.?|extension|x|#)\s*(\d{1,8}))?$/iu);
    const digits = parts?.[1]?.replace(/\D/gu, '') ?? '';
    if (!parts || digits.length < 7 || digits.length > 15) errors.phone = 'Enter a valid phone number, including a country code where needed.';
  }
  const category = speaker ? read('category', 80, true) : '';
  if (speaker && category && !SPEAKER_CATEGORIES.includes(category as (typeof SPEAKER_CATEGORIES)[number])) errors.category = 'Choose a category from the available options.';
  const linkedInProfile = speaker ? read('linkedInProfile', 500) : '';
  if (linkedInProfile) {
    try {
      const url = new URL(linkedInProfile);
      if (!/^https?:\/\//iu.test(linkedInProfile) || /\s/u.test(linkedInProfile) || !['http:', 'https:'].includes(url.protocol) || url.username || url.password || !/(^|\.)linkedin\.com$/iu.test(url.hostname)) throw new Error('Invalid LinkedIn URL');
    } catch {
      errors.linkedInProfile = 'Enter your full LinkedIn profile URL, beginning with https://www.linkedin.com/.';
    }
  }
  const speakingExperience = speaker ? read('speakingExperience', 3000, true) : '';
  const bio = speaker ? read('bio', 3000) : '';
  const topicSuggestions = speaker ? read('topicSuggestions', 500) : '';
  const event = read('event', 40, true);
  if (!EVENT_IDS.includes(event as (typeof EVENT_IDS)[number])) errors.event = 'Choose an event from the available options.';
  let intent = read('intent', 50, true);
  if (kind === 'updates' && intent === 'venture-nurturing') intent = 'nurturing';
  if (!INTENTS[kind].includes(intent)) errors.intent = 'Choose an available reason for this request.';
  if (kind === 'updates' && event === 'nyvs26') errors.event = 'That edition has ended. Choose an upcoming event or general updates.';
  if (speaker && event === 'nyvs26') errors.event = 'That edition has ended. Choose an upcoming event or general speaking enquiry.';
  // Keep a message for existing receivers, and preserve speaking experience in
  // its own named field along with all other visible application fields.
  const message = speaker ? speakingExperience : read('message', 3000, !subscription);
  if (!subscription && !speaker && message && message.length < 10) errors.message = 'Add a little more detail (at least 10 characters) so the request can be routed.';
  const investorType = read('investorType', 40, kind === 'investor');
  if (kind === 'investor' && !INVESTOR_TYPES.includes(investorType as (typeof INVESTOR_TYPES)[number])) errors.investorType = 'Choose the investor type that best describes you.';
  const marketingPermission = bool('marketingPermission');
  const subscriptionPermission = bool('subscriptionPermission');
  const presentationInterest = bool('presentationInterest');
  if (subscription && !subscriptionPermission) errors.subscriptionPermission = 'Confirm that you want to receive these email updates.';
  const sourcePath = read('sourcePath', 200) || '/';
  if (!/^\/(?!\/)[a-zA-Z0-9/_-]*$/u.test(sourcePath)) errors.form = 'The form context is not valid. Reload this page and try again.';
  const requestId = read('requestId', 50, true);
  if (!UUID.test(requestId)) errors.form = 'The submission reference is missing. Reload the form and try again.';
  if (read('website', 200)) errors.form = 'We could not accept this submission. Please use the visible form fields.';
  if (Object.keys(errors).length) return { errors };
  return { value: { kind, name, email, organization, event, intent, message, investorType, marketingPermission, subscriptionPermission, sourcePath, requestId, ...(splitContact ? { firstName, lastName, companyUrl, industry, presentationInterest } : {}), ...(splitSponsor ? { firstName, lastName, jobTitle, phone, companyUrl } : {}), ...(speaker ? { firstName, lastName, jobTitle, companyUrl, category, linkedInProfile, speakingExperience, bio, topicSuggestions } : {}) }, errors };
}

/** In-memory limits are bounded and never retain the original network address. */
export class LeadRateLimiter {
  private buckets = new Map<string, { count: number; started: number }>();
  private salt = randomUUID();
  check(address: string, now: number): { allowed: boolean; retryAfter: number } {
    for (const [key, value] of this.buckets) {
      if (now - value.started >= RATE_WINDOW_MS) this.buckets.delete(key);
    }
    const key = createHash('sha256').update(`${this.salt}:${address}`).digest('hex');
    let bucket = this.buckets.get(key);
    if (!bucket) {
      if (this.buckets.size >= RATE_BUCKETS) return { allowed: false, retryAfter: 60 };
      bucket = { count: 0, started: now };
      this.buckets.set(key, bucket);
    }
    bucket.count += 1;
    return { allowed: bucket.count <= RATE_LIMIT, retryAfter: Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - bucket.started)) / 1000)) };
  }
}

const defaultLimiter = new LeadRateLimiter();
type StoredLead = { id: string; payload_hash: string; status: string; updated_at: number; mode: FormMode };

function openStore(path: string): DatabaseSync {
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path);
  chmodSync(path, 0o600);
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = DELETE;
    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      mode TEXT NOT NULL,
      kind TEXT NOT NULL,
      event TEXT NOT NULL,
      intent TEXT NOT NULL,
      payload_hash TEXT NOT NULL,
      payload_json TEXT NOT NULL,
      status TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS leads_duplicate ON leads(payload_hash, mode, created_at);
    CREATE TABLE IF NOT EXISTS lead_requests (
      request_key TEXT PRIMARY KEY,
      payload_hash TEXT NOT NULL,
      lead_id TEXT NOT NULL REFERENCES leads(id) ON DELETE CASCADE
    );
  `);
  return db;
}

function fingerprint(payload: LeadPayload): string {
  const { requestId: _requestId, sourcePath: _sourcePath, ...content } = payload;
  return createHash('sha256').update(JSON.stringify(content)).digest('hex');
}

function success(lead: StoredLead, duplicate = false): LeadResult {
  return {
    ok: true,
    code: lead.mode === 'local' ? 'saved_locally' : 'received',
    message: lead.mode === 'local'
      ? 'Saved locally in this website preview. This request has not been sent to youngStartup Ventures, and no email subscription has been created.'
      : 'Your request has been accepted by the connected submission service. Keep the reference below. An investor request is not an approval, and an email signup request does not by itself confirm an active subscription.',
    receipt: lead.id,
    mode: lead.mode,
    duplicate,
  };
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/gu, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character] ?? character);
}

function reply(request: Request, result: LeadResult, status: number, retryAfter?: number): Response {
  const headers: Record<string, string> = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' };
  if (retryAfter) headers['Retry-After'] = String(retryAfter);
  if (request.headers.get('accept')?.includes('text/html') && !request.headers.get('accept')?.includes('application/json')) {
    headers['Content-Type'] = 'text/html; charset=utf-8';
    headers['Content-Security-Policy'] = "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'";
    const errors = result.fieldErrors ? `<ul>${Object.values(result.fieldErrors).map(error => `<li>${escapeHtml(error)}</li>`).join('')}</ul>` : '';
    return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${result.ok ? 'Request receipt' : 'Check your request'} | youngStartup Ventures</title><style>body{background:#101512;color:#f4f2e9;font:1rem/1.7 system-ui,sans-serif;margin:0}main{max-width:44rem;margin:10vh auto;padding:2rem}h1{line-height:1.15}a{color:#c5ec87;text-underline-offset:.2em}code{overflow-wrap:anywhere}p{max-width:65ch}</style><main><h1>${result.ok ? 'Your request receipt' : 'Your request needs attention'}</h1><p>${escapeHtml(result.message)}</p>${errors}${result.receipt ? `<p>Reference: <code>${escapeHtml(result.receipt)}</code></p>` : '<p>Use your browser’s Back button to return to the form and correct the fields. Do not resubmit an unchanged request repeatedly.</p>'}<p><a href="/contact-us/" target="_blank" rel="noopener noreferrer" aria-label="Contact options (opens in a new tab)">Contact options</a> · <a href="/" target="_blank" rel="noopener noreferrer" aria-label="Return to the homepage (opens in a new tab)">Return to the homepage</a></p></main></html>`, { status, headers });
  }
  headers['Content-Type'] = 'application/json; charset=utf-8';
  return new Response(JSON.stringify(result), { status, headers });
}

class PayloadError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string, message: string) { super(message); this.status = status; this.code = code; }
}

async function readBody(request: Request): Promise<unknown> {
  const length = request.headers.get('content-length');
  if (length && (!/^\d+$/u.test(length) || Number(length) > MAX_BYTES)) throw new PayloadError(413, 'payload_too_large', 'Keep your message under 3,000 characters and do not attach files.');
  const type = request.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase();
  if (type !== 'application/json' && type !== 'application/x-www-form-urlencoded') throw new PayloadError(415, 'unsupported_format', 'Use the website form to submit this request. File uploads are not accepted here.');
  if (!request.body) throw new PayloadError(400, 'invalid_payload', 'Complete the form before submitting.');
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) { await reader.cancel(); throw new PayloadError(413, 'payload_too_large', 'Keep your message under 3,000 characters and do not attach files.'); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const body = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks));
  if (type === 'application/json') {
    try { return JSON.parse(body); } catch { throw new PayloadError(400, 'invalid_payload', 'We could not read that submission. Reload the form and try again.'); }
  }
  const fields = new URLSearchParams(body);
  const record: Record<string, string> = {};
  for (const [key, value] of fields) {
    if (Object.hasOwn(record, key)) throw new PayloadError(400, 'invalid_payload', 'A field was submitted more than once. Reload the form and try again.');
    record[key] = value;
  }
  return record;
}

export interface LeadRequestOptions {
  mode?: string;
  storePath?: string;
  webhookUrl?: string;
  webhookToken?: string;
  clientAddress?: string;
  limiter?: LeadRateLimiter;
  now?: () => number;
  fetcher?: typeof fetch;
}

/** Called only by POST /api/leads/. A page view never opens or creates the private database. */
export async function handleLeadRequest(request: Request, options: LeadRequestOptions = {}): Promise<Response> {
  if (request.method !== 'POST') return reply(request, { ok: false, code: 'method_not_allowed', message: 'Submit requests using the website form.' }, 405);
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin || request.headers.get('sec-fetch-site') === 'cross-site') {
    return reply(request, { ok: false, code: 'origin_not_allowed', message: 'Open the form on this website before submitting your request.' }, 403);
  }
  const clock = options.now ?? Date.now;
  const now = clock();
  const rate = (options.limiter ?? defaultLimiter).check(options.clientAddress ?? 'unavailable', now);
  if (!rate.allowed) return reply(request, { ok: false, code: 'rate_limited', message: 'There have been several recent attempts from this connection. Please wait a few minutes before trying again.' }, 429, rate.retryAfter);
  let raw: unknown;
  try { raw = await readBody(request); }
  catch (error) {
    return reply(request, { ok: false, code: error instanceof PayloadError ? error.code : 'invalid_payload', message: error instanceof PayloadError ? error.message : 'We could not read that submission. Reload the form and try again.' }, error instanceof PayloadError ? error.status : 400);
  }
  const parsed = validateLead(raw);
  if (!parsed.value) return reply(request, { ok: false, code: 'validation_error', message: 'Check the highlighted fields. Your entries are still in the form.', fieldErrors: parsed.errors }, 422);
  const payload = parsed.value;
  if (request.headers.has('idempotency-key') && request.headers.get('idempotency-key') !== payload.requestId) return reply(request, { ok: false, code: 'reference_conflict', message: 'The submission reference does not match. Reload the form before trying again.' }, 409);
  const modeValue = options.mode ?? process.env.YSV_FORM_MODE ?? 'local';
  if (modeValue !== 'local' && modeValue !== 'webhook') return reply(request, { ok: false, code: 'service_unavailable', message: 'The form is not available right now. Please use the official contact options linked below.' }, 503);
  const mode: FormMode = modeValue;
  const webhookUrl = options.webhookUrl ?? process.env.YSV_LEAD_WEBHOOK_URL;
  const webhookToken = options.webhookToken ?? process.env.YSV_LEAD_WEBHOOK_TOKEN;
  if (mode === 'webhook') {
    try { if (!webhookUrl || new URL(webhookUrl).protocol !== 'https:') throw new Error('Invalid configuration'); }
    catch { return reply(request, { ok: false, code: 'service_unavailable', message: 'The submission service is not connected. Please use the official contact options linked below.' }, 503); }
  }
  const path = options.storePath ?? resolve(process.env.YSV_DATA_DIR ?? resolve(process.cwd(), 'data'), 'leads.sqlite');
  const hash = fingerprint(payload);
  let db: DatabaseSync | undefined;
  let lead: StoredLead;
  try {
    db = openStore(path);
    db.exec('BEGIN IMMEDIATE');
    const keyed = db.prepare('SELECT l.*, r.payload_hash AS request_hash FROM lead_requests r JOIN leads l ON l.id = r.lead_id WHERE r.request_key = ?').get(payload.requestId) as (StoredLead & { request_hash: string }) | undefined;
    if (keyed && (keyed.request_hash !== hash || keyed.mode !== mode)) {
      db.exec('ROLLBACK');
      return reply(request, { ok: false, code: 'reference_conflict', message: 'This reference belongs to a different request. Reload the form to start a new request.' }, 409);
    }
    const existing = keyed ?? db.prepare('SELECT * FROM leads WHERE payload_hash = ? AND mode = ? AND created_at >= ? ORDER BY created_at DESC LIMIT 1').get(hash, mode, now - DUPLICATE_WINDOW_MS) as StoredLead | undefined;
    if (existing) {
      if (!keyed) db.prepare('INSERT INTO lead_requests (request_key, payload_hash, lead_id) VALUES (?, ?, ?)').run(payload.requestId, hash, existing.id);
      lead = existing;
      if (existing.status === 'local' || existing.status === 'delivered') {
        db.exec('COMMIT');
        return reply(request, success(existing, true), 200);
      }
      if (existing.status === 'pending' && now - existing.updated_at < PENDING_WINDOW_MS) {
        db.exec('COMMIT');
        return reply(request, { ok: false, code: 'request_in_progress', message: 'This request is still being processed. Keep your entries and try again in a moment.' }, 409, 10);
      }
      db.prepare('UPDATE leads SET status = ?, updated_at = ? WHERE id = ?').run('pending', now, existing.id);
    } else {
      lead = { id: `YSV-${randomUUID()}`, payload_hash: hash, status: mode === 'local' ? 'local' : 'pending', updated_at: now, mode };
      db.prepare('INSERT INTO leads (id, created_at, updated_at, mode, kind, event, intent, payload_hash, payload_json, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(lead.id, now, now, mode, payload.kind, payload.event, payload.intent, hash, JSON.stringify(payload), lead.status);
      db.prepare('INSERT INTO lead_requests (request_key, payload_hash, lead_id) VALUES (?, ?, ?)').run(payload.requestId, hash, lead.id);
    }
    db.exec('COMMIT');
    if (mode === 'local') return reply(request, success(lead), 201);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json', 'Accept': 'application/json', 'Idempotency-Key': lead.id };
      if (webhookToken) headers.Authorization = `Bearer ${webhookToken}`;
      const response = await (options.fetcher ?? fetch)(webhookUrl!, { method: 'POST', headers, body: JSON.stringify({ schemaVersion: 1, receipt: lead.id, receivedAt: new Date(now).toISOString(), ...payload }), redirect: 'error', signal: AbortSignal.timeout(8000) });
      // The configured receiver contract: a 2xx status means the request was accepted.
      // Receiver retries must deduplicate the stable Idempotency-Key; redirects are never followed.
      if (!response.ok) { await response.body?.cancel(); throw new Error('Receiver did not accept'); }
      await response.body?.cancel();
      db.prepare('UPDATE leads SET status = ?, updated_at = ? WHERE id = ?').run('delivered', clock(), lead.id);
      return reply(request, success(lead), 201);
    } catch {
      db.prepare('UPDATE leads SET status = ?, updated_at = ? WHERE id = ?').run('failed', clock(), lead.id);
      return reply(request, { ok: false, code: 'delivery_unconfirmed', message: 'We could not confirm delivery. Your request has not been marked as sent. Your entries remain in the form; please try again. Retrying uses the same reference to avoid a duplicate.' }, 503);
    }
  } catch {
    if (db?.isTransaction) db.exec('ROLLBACK');
    return reply(request, { ok: false, code: 'service_unavailable', message: 'We could not save your request. Your entries remain in the form. Please try again later or use the official contact options.' }, 503);
  } finally { db?.close(); }
}
