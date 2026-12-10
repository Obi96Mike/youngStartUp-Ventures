// Preview-only validation derived from the YSV Astro project src/lib/leads.ts.
// No persistence, delivery, subscription activation or external requests occur here.
export const FORM_KINDS = ['contact', 'sponsor', 'investor', 'speaker', 'updates', 'newsletter']         ;

export const EVENT_IDS = ['general', 'vsw27', 'nyvs26']         ;
export const INTENTS                                      = {
  contact: ['general', 'startup-attendance', 'presentation', 'investor-participation', 'sponsorship', 'media', 'accessibility', 'venture-nurturing'],
  sponsor: ['sponsorship'],
  investor: ['investor-participation'],
  speaker: ['speaking'],
  updates: ['general', 'ticket', 'application', 'nurturing'],
  newsletter: ['newsletter'],
};
export const INVESTOR_TYPES = ['venture-capital', 'corporate-venture', 'angel', 'family-office', 'private-equity', 'other-investor']         ;
export const CONTACT_INDUSTRIES = ['AI', 'Cleantech', 'Digital Health', 'Fintech', 'Life Sciences/BioTech', 'Medtech', 'Tech']         ;
// Values are retained from the official Apply to Speak form. Its two internal
// “(manual)” suffixes are omitted from the public-facing option labels.
export const SPEAKER_CATEGORIES = ['Service Provider', 'Press (manual)', 'Startup', 'Investor', 'University Venture Fund (manual)']         ;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const MAX_BYTES = 16_384;

export function validateLead(input         )                                                          {
  const errors                         = {};
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { errors: { form: 'Please submit the form using the fields provided.' } };
  }
  const raw = input                           ;
  const read = (key        , max        , required = false)         => {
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
  const bool = (key        )          => {
    const item = raw[key];
    if (item === undefined || item === false || item === 'false' || item === '') return false;
    if (item === true || item === 'true' || item === 'on') return true;
    errors[key] = 'Choose the checkbox option to give permission.';
    return false;
  };
  const kindValue = read('kind', 30, true);
  const kind = FORM_KINDS.includes(kindValue            ) ? kindValue             : 'contact';
  if (!FORM_KINDS.includes(kindValue            )) errors.kind = 'Choose a supported enquiry type.';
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
  if (industry && !CONTACT_INDUSTRIES.includes(industry                                       )) errors.industry = 'Choose an industry from the available options.';
  const jobTitle = speaker || splitSponsor ? read('jobTitle', 160, true) : '';
  const phone = splitSponsor ? read('phone', 60, true) : '';
  if (phone) {
    const parts = phone.match(/^(\+?[\d\s().-]+?)(?:\s*(?:ext\.?|extension|x|#)\s*(\d{1,8}))?$/iu);
    const digits = parts?.[1]?.replace(/\D/gu, '') ?? '';
    if (!parts || digits.length < 7 || digits.length > 15) errors.phone = 'Enter a valid phone number, including a country code where needed.';
  }
  const category = speaker ? read('category', 80, true) : '';
  if (speaker && category && !SPEAKER_CATEGORIES.includes(category                                       )) errors.category = 'Choose a category from the available options.';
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
  if (!EVENT_IDS.includes(event                              )) errors.event = 'Choose an event from the available options.';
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
  if (kind === 'investor' && !INVESTOR_TYPES.includes(investorType                                   )) errors.investorType = 'Choose the investor type that best describes you.';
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


function escapeHtml(value) {
  return String(value).replace(/[&<>"']/gu, character => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[character]);
}

function reply(request, result, status) {
  const headers = new Headers({
    'Cache-Control':'no-store',
    'X-Content-Type-Options':'nosniff',
    'Referrer-Policy':'no-referrer',
    'X-Robots-Tag':'noindex, nofollow',
  });
  if (status === 405) headers.set('Allow','POST');
  const accept = request.headers.get('accept') || '';
  if (accept.includes('text/html') && !accept.includes('application/json')) {
    headers.set('Content-Type','text/html; charset=utf-8');
    headers.set('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'");
    const errors = result.fieldErrors ? `<ul>${Object.values(result.fieldErrors).map(error => `<li>${escapeHtml(error)}</li>`).join('')}</ul>` : '';
    const body = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${result.ok ? 'Preview test result' : 'Check your preview form'} | youngStartup Ventures</title><style>body{background:#111312;color:#f3f1ec;font:1rem/1.7 system-ui,sans-serif;margin:0}main{max-width:44rem;margin:10vh auto;padding:2rem}h1{line-height:1.15}a{color:#f27c76;text-underline-offset:.2em}a:focus-visible{outline:3px solid #f4ce7d;outline-offset:4px}code{overflow-wrap:anywhere}p{max-width:65ch}</style></head><body><main><h1>${result.ok ? 'Preview test passed' : 'Check the form fields'}</h1><p>${escapeHtml(result.message)}</p>${errors}${result.receipt ? `<p>Test reference: <code>${escapeHtml(result.receipt)}</code></p><p>This reference identifies this test response only. It is not a saved enquiry, booking or subscription.</p>` : '<p>Use your browser’s Back button to return to the form and correct the fields.</p>'}<p><a href="/contact-us/" target="_blank" rel="noopener noreferrer" aria-label="Return to the contact form (opens in a new tab)">Return to the contact form</a> · <a href="/" target="_blank" rel="noopener noreferrer" aria-label="Return to the homepage (opens in a new tab)">Return to the homepage</a></p></main></body></html>`;
    return new Response(body,{status,headers});
  }
  headers.set('Content-Type','application/json; charset=utf-8');
  return new Response(JSON.stringify(result),{status,headers});
}

class PayloadError extends Error {
  constructor(status,code,message) { super(message); this.status=status; this.code=code; }
}

async function readBody(request) {
  const length = request.headers.get('content-length');
  if (length && (!/^\d+$/u.test(length) || Number(length)>MAX_BYTES)) throw new PayloadError(413,'payload_too_large','Keep your message under 3,000 characters and do not attach files.');
  const type = request.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase();
  if (type !== 'application/json' && type !== 'application/x-www-form-urlencoded') throw new PayloadError(415,'unsupported_format','Use the website form to run this preview test. File uploads are not accepted.');
  if (!request.body) throw new PayloadError(400,'invalid_payload','Complete the form before submitting.');
  const reader = request.body.getReader();
  const chunks = [];
  let size=0;
  try {
    while (true) {
      const {value,done} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) { await reader.cancel(); throw new PayloadError(413,'payload_too_large','Keep your message under 3,000 characters and do not attach files.'); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const merged = new Uint8Array(size);
  let offset=0;
  for (const chunk of chunks) { merged.set(chunk,offset); offset+=chunk.byteLength; }
  const body = new TextDecoder('utf-8',{fatal:true}).decode(merged);
  if (type==='application/json') {
    try { return JSON.parse(body); }
    catch { throw new PayloadError(400,'invalid_payload','We could not read that submission. Reload the form and try again.'); }
  }
  const fields = new URLSearchParams(body);
  const record = Object.create(null);
  for (const [key,value] of fields) {
    if (Object.hasOwn(record,key)) throw new PayloadError(400,'invalid_payload','A field was submitted more than once. Reload the form and try again.');
    record[key]=value;
  }
  return record;
}

/** Test-mode endpoint: validates only, never persists or delivers entered information. */
export async function handlePreviewLead(request) {
  if (request.method !== 'POST') return reply(request,{ok:false,code:'method_not_allowed',message:'Use a website form to run a preview test.'},405);
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin || request.headers.get('sec-fetch-site')==='cross-site') {
    return reply(request,{ok:false,code:'origin_not_allowed',message:'Open the form on this preview website before submitting.'},403);
  }
  let raw;
  try { raw=await readBody(request); }
  catch (error) {
    return reply(request,{ok:false,code:error instanceof PayloadError ? error.code:'invalid_payload',message:error instanceof PayloadError ? error.message:'We could not read that submission. Reload the form and try again.'},error instanceof PayloadError ? error.status:400);
  }
  const parsed=validateLead(raw);
  if (!parsed.value) return reply(request,{ok:false,code:'validation_error',message:'Check the highlighted fields. Your entries are still in the form.',fieldErrors:parsed.errors},422);
  if (request.headers.has('idempotency-key') && request.headers.get('idempotency-key')!==parsed.value.requestId) return reply(request,{ok:false,code:'reference_conflict',message:'The submission reference does not match. Reload the form before trying again.'},409);
  return reply(request,{
    ok:true,
    code:'preview_validated',
    message:'Preview test passed. Nothing was saved or sent to YSV.',
    receipt:`PREVIEW-${crypto.randomUUID()}`,
    mode:'preview',
    stored:false,
    delivered:false,
  },200);
}

