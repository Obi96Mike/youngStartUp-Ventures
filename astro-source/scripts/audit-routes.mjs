#!/usr/bin/env node
/**
 * Audit the built Node handler in-process. No port is opened and no HTTP client is used.
 * Run `npm run build` first, then `npm run audit:routes` on Node 24+.
 * POST fixtures are fictional, forced into local mode, and deleted in finally.
 */
import { IncomingMessage, ServerResponse, Server } from 'node:http';
import { Duplex } from 'node:stream';
import { randomUUID } from 'node:crypto';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, join, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const entry = join(root, 'dist/server/entry.mjs');
const auditOrigin = 'http://localhost:4321';
const live = process.argv.includes('--live');
const failures = [];
const counts = { pages: 0, internalLinks: 0, anchors: 0, assets: 0, forms: 0, missingRoutes: 0, posts: 0, legacySiteLinks: 0, footerSocialLinks: 0 };
const responses = new Map();
let handler;
let requestNumber = 0;

function check(condition, detail) { if (!condition) failures.push(detail); }
function decode(value = '') {
  return value.replace(/&(?:amp|quot|apos|lt|gt|nbsp);|&#(?:x[0-9a-f]+|\d+);/giu, entity => {
    const named = { '&amp;': '&', '&quot;': '"', '&apos;': "'", '&lt;': '<', '&gt;': '>', '&nbsp;': ' ' };
    if (named[entity.toLowerCase()]) return named[entity.toLowerCase()];
    const number = entity.slice(2, -1);
    const code = number[0]?.toLowerCase() === 'x' ? parseInt(number.slice(1), 16) : parseInt(number, 10);
    return Number.isInteger(code) && code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : entity;
  });
}
function attributes(tag) {
  const values = {};
  for (const match of tag.matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/gu)) values[match[1].toLowerCase()] = decode(match[2] ?? match[3] ?? match[4] ?? '');
  return values;
}
function tags(html, name) { return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'giu'))].map(match => attributes(match[0])); }
function meta(html, name) { return tags(html, 'meta').filter(item => item.name === name || item.property === name).map(item => item.content ?? ''); }
function identifiers(html) {
  const ids = [...html.matchAll(/<[a-z][^>]*>/giu)].map(match => attributes(match[0])).flatMap(item => item.id ? [item.id] : []);
  return ids;
}
function plain(value) { return decode(value.replace(/<[^>]*>/gu, '')).trim(); }

class CaptureSocket extends Duplex {
  constructor() { super(); this.remoteAddress = '127.0.0.1'; this.remotePort = 50000; this.localAddress = '127.0.0.1'; this.localPort = 4321; this.encrypted = false; this.output = []; }
  _read() {}
  _write(chunk, _encoding, callback) { this.output.push(Buffer.from(chunk)); callback(); }
  setTimeout() { return this; }
  setNoDelay() { return this; }
  setKeepAlive() { return this; }
  ref() { return this; }
  unref() { return this; }
}

function invoke(path, { method = 'GET', body, headers = {} } = {}) {
  requestNumber++;
  return new Promise((resolveRequest, rejectRequest) => {
    const socket = new CaptureSocket();
    const req = new IncomingMessage(socket);
    req.method = method;
    req.url = path;
    req.httpVersion = '1.1';
    req.httpVersionMajor = 1;
    req.httpVersionMinor = 1;
    req.headers = { host: 'localhost:4321', accept: '*/*', ...Object.fromEntries(Object.entries(headers).map(([key, value]) => [key.toLowerCase(), String(value)])) };
    if (body !== undefined) req.headers['content-length'] = String(Buffer.byteLength(body));
    req.rawHeaders = Object.entries(req.headers).flat();
    req.complete = true;
    const res = new ServerResponse(req);
    res.assignSocket(socket);
    // A real HTTP server installs this bridge on each connection. The in-process
    // socket needs it too, otherwise a static-file pipe stalls after its first
    // chunk exceeds the writable high-water mark.
    socket.on('drain', () => res.emit('drain'));
    const chunks = [];
    const write = res.write.bind(res);
    const end = res.end.bind(res);
    res.write = (chunk, ...rest) => {
      if (chunk !== undefined && chunk !== null) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, typeof rest[0] === 'string' ? rest[0] : undefined));
      return write(chunk, ...rest);
    };
    res.end = (chunk, ...rest) => {
      if (chunk !== undefined && chunk !== null && typeof chunk !== 'function') chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, typeof rest[0] === 'string' ? rest[0] : undefined));
      return end(chunk, ...rest);
    };
    const timeout = setTimeout(() => fail(new Error(`${method} ${path}: built handler did not finish within 10 seconds`)), 10_000);
    let settled = false;
    function fail(error) {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      socket.destroy();
      rejectRequest(error);
    }
    req.on('error', fail);
    res.on('error', fail);
    socket.on('error', fail);
    res.on('finish', () => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      const wire = Buffer.concat(socket.output).toString('latin1');
      const head = wire.slice(0, wire.indexOf('\r\n\r\n'));
      const responseHeaders = new Headers();
      for (const line of head.split('\r\n').slice(1)) {
        const colon = line.indexOf(':');
        if (colon > 0) responseHeaders.append(line.slice(0, colon), line.slice(colon + 1).trim());
      }
      for (const [name, value] of Object.entries(res.getHeaders())) if (!responseHeaders.has(name)) responseHeaders.set(name, Array.isArray(value) ? value.join(', ') : String(value));
      const bytes = Buffer.concat(chunks);
      resolveRequest({ path, status: res.statusCode, headers: responseHeaders, bytes, text: bytes.toString('utf8') });
      setImmediate(() => socket.destroy());
    });
    if (body !== undefined) req.push(Buffer.from(body));
    req.push(null);
    try { Promise.resolve(handler(req, res)).catch(fail); } catch (error) { fail(error); }
  });
}

async function get(path) {
  if (!responses.has(path)) responses.set(path, invoke(path));
  return responses.get(path);
}

function checkHeaders(response, context) {
  const header = name => response.headers.get(name) ?? '';
  check(header('x-content-type-options') === 'nosniff', `${context}: missing nosniff header`);
  check(header('x-frame-options').toUpperCase() === 'DENY', `${context}: missing frame-denial header`);
  check(header('referrer-policy').length > 0, `${context}: missing referrer policy`);
  check(header('permissions-policy').includes('camera=()'), `${context}: missing restrictive permissions policy`);
  const shouldBlock = !live || response.path.startsWith('/api/') || response.status >= 400;
  check(/noindex/iu.test(header('x-robots-tag')) === shouldBlock, `${context}: unexpected X-Robots-Tag`);
}

function localReference(value, source) {
  if (!value || /^(?:mailto:|tel:|data:|javascript:|blob:)/iu.test(value)) return null;
  try {
    const target = new URL(value, new URL(source, auditOrigin));
    if (target.origin !== auditOrigin) return null;
    return target;
  } catch { failures.push(`${source}: malformed reference ${value}`); return null; }
}

async function run() {
  const { publicRoutes, indexableRoutes, canonicalRouteAliases, alternateLayouts } = await import(pathToFileURL(join(root, 'src/data/routes.ts')).href);
  const { brand, summits, isUpcoming } = await import(pathToFileURL(join(root, 'src/data/site.ts')).href);
  const { getPastSummitEditions, getArchiveStartupShowcase } = await import('../src/data/summit-archive.ts');
  const { registrationCategories } = await import('../src/data/registration-pricing.ts');
  const { default: programme } = await import('../src/data/nyvs26-programme.json', { with: { type: 'json' } });
  const checkout = registrationCategories.map(item => item.checkoutUrl);
  // Only explicitly published archive, support and purchase handoffs may leave the rebuild.
  const handoffs = new Map([
    ['/summits/', getPastSummitEditions().map(item => item.href)],
    ['/events/vsw27/agenda/', [programme.source]],
    ['/events/vsw27/registration/', [...checkout, 'https://youngstartup.com/contact-us']],
    ['/events/vsw27/startups/', checkout],
    ['/events/nyvs26/startups/', [getArchiveStartupShowcase('nyvs26').href]],
  ]);
  check(publicRoutes.length === 46, `Expected 46 declared public routes, including the homepage layout preview; found ${publicRoutes.length}. Update the audit intentionally when scope changes.`);
  check(new Set(publicRoutes).size === publicRoutes.length, 'Declared route list contains duplicates');
  for (const [alias, target] of Object.entries({ ...canonicalRouteAliases, ...alternateLayouts })) {
    const { pathname: canonical, hash } = new URL(target, brand.site);
    if (hash) check(identifiers((await get(canonical)).text).includes(hash.slice(1)), `${alias}: missing target ${hash}`);
    check(publicRoutes.includes(alias) && publicRoutes.includes(canonical), `Canonical alias ${alias}: both routes must be declared`);
    check(alias !== canonical && !Object.hasOwn(canonicalRouteAliases, canonical), `Canonical alias ${alias}: must resolve directly to one canonical page`);
    check(!indexableRoutes.includes(alias) && indexableRoutes.includes(canonical), `Canonical alias ${alias}: sitemap must contain only its canonical destination`);
  }
  const titleOwners = new Map();
  const descriptionOwners = new Map();
  const linkReferences = [];
  const assetPaths = new Set();
  const anchorReferences = [];

  for (const path of publicRoutes) {
    const response = await get(path);
    counts.pages++;
    if (Object.hasOwn(canonicalRouteAliases, path)) {
      check(response.status === 301 && response.headers.get('location') === canonicalRouteAliases[path], `${path}: incorrect permanent redirect`);
      continue;
    }
    check(response.status === 200, `${path}: expected 200, received ${response.status}`);
    if (response.status !== 200) continue;
    check(/text\/html/iu.test(response.headers.get('content-type') ?? ''), `${path}: not served as HTML`);
    checkHeaders(response, path);
    const html = response.text;
    const titles = [...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/giu)];
    check(titles.length === 1 && plain(titles[0]?.[1] ?? '').length > 0, `${path}: expected one nonempty title`);
    const title = plain(titles[0]?.[1] ?? '');
    if (indexableRoutes.includes(path)) {
      check(!titleOwners.has(title), `${path}: title duplicates ${titleOwners.get(title)}`);
      titleOwners.set(title, path);
      const description = meta(html, 'description')[0];
      check(!descriptionOwners.has(description), `${path}: description duplicates ${descriptionOwners.get(description)}`);
      descriptionOwners.set(description, path);
    }
    check((html.match(/<h1\b/giu) ?? []).length === 1, `${path}: expected exactly one H1`);
    check(meta(html, 'description').length === 1 && meta(html, 'description')[0]?.trim().length > 0, `${path}: expected one nonempty meta description`);
    check(meta(html, 'viewport').some(value => value.includes('width=device-width')), `${path}: missing responsive viewport`);
    const shouldIndex = live && !['/signup/', '/homepage-preview/'].includes(path);
    const robotsMeta = meta(html, 'robots');
    check(robotsMeta.length === 1 && robotsMeta[0].startsWith(shouldIndex ? 'index,' : 'noindex,'), `${path}: incorrect indexing directive`);
    check(/<html\b[^>]*\blang=["']en["']/iu.test(html), `${path}: missing English document language`);
    const canonicals = tags(html, 'link').filter(item => item.rel === 'canonical');
    check(canonicals.length === 1 && canonicals[0]?.href === new URL(alternateLayouts[path] ?? path, brand.site).href, `${path}: canonical URL does not match the declared route or explicit campaign alias`);
    const canonical = canonicals[0]?.href;
    check(meta(html, 'og:url')[0] === canonical, `${path}: Open Graph URL differs from canonical`);
    check(meta(html, 'og:image')[0] === meta(html, 'twitter:image')[0], `${path}: inconsistent social image`);
    if (path.endsWith('/faq/')) {
      const questions = tags(html, 'details').filter(item => item.itemprop === 'mainEntity');
      const answers = tags(html, 'div').filter(item => item.itemprop === 'acceptedAnswer');
      check(html.includes('itemtype="https://schema.org/FAQPage"') && questions.length > 0
        && questions.length === answers.length && questions.length === (html.match(/itemprop="text"/gu) ?? []).length,
        `${path}: missing visible structured FAQ answers`);
      counts.questions = (counts.questions ?? 0) + questions.length;
    }
    for (const name of ['og:title', 'og:description', 'og:url', 'og:image', 'twitter:card']) check(meta(html, name).length === 1 && meta(html, name)[0], `${path}: missing ${name}`);
    for (const source of meta(html, 'og:image')) {
      try { const url = new URL(source); if (url.origin === new URL(brand.site).origin) assetPaths.add(url.pathname); } catch { failures.push(`${path}: malformed Open Graph image URL`); }
    }
    const csp = [response.headers.get('content-security-policy') ?? '', ...tags(html, 'meta').filter(item => item['http-equiv']?.toLowerCase() === 'content-security-policy').map(item => item.content ?? '')].join(';');
    check(csp.includes("default-src 'self'") && csp.includes("object-src 'none'"), `${path}: expected a restrictive content security policy`);
    const ids = identifiers(html);
    check(ids.length === new Set(ids).size, `${path}: duplicate HTML IDs`);
    const entities = [];
    for (const script of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/giu)) {
      if (attributes(script[1]).type === 'application/ld+json') {
        try { entities.push(...[JSON.parse(script[2])].flat()); } catch { failures.push(`${path}: invalid JSON-LD`); }
      }
    }
    const page = entities.find(item => item['@id'] === canonical);
    const organization = entities.find(item => item['@type'] === 'Organization');
    const website = entities.find(item => item['@type'] === 'WebSite');
    check(page && website && organization && page.isPartOf?.['@id'] === website['@id']
      && website.publisher?.['@id'] === organization['@id'], `${path}: broken publisher or website reference`);
    const main = entities.find(item => item['@id'] === page?.mainEntity?.['@id']);
    if (/^\/resources\/[^/]+\/$/u.test(path)) {
      check(main?.['@type'] === 'Article' && main.mainEntityOfPage?.['@id'] === canonical
        && meta(html, 'og:type')[0] === 'article', `${path}: missing article metadata`);
    }
    const summit = summits.find(item => path === `/events/${item.id}/`);
    if (summit) {
      check(main?.['@type'] === 'Event' && main.location?.name === summit.venue
        && main.startDate === summit.startDate && main.endDate === summit.endDate
        && main.organizer?.['@id'] === organization?.['@id'] && main.image === meta(html, 'og:image')[0]
        && (main.eventStatus === 'https://schema.org/EventScheduled') === isUpcoming(summit),
        `${path}: event metadata does not match the edition`);
    }
    for (const form of tags(html, 'form')) {
      if (!Object.hasOwn(form, 'data-lead-form')) continue;
      counts.forms++;
      check(form.method?.toLowerCase() === 'post', `${path}: lead form does not use POST`);
      check(form.action === '/api/leads/', `${path}: lead form must use canonical action /api/leads/ (found ${form.action})`);
    }
    for (const link of tags(html, 'a')) {
      try {
        const url = new URL(link.href, auditOrigin);
        if (/^https?:$/u.test(url.protocol) && (url.hostname === 'youngstartup.com' || url.hostname.endsWith('.youngstartup.com'))) {
          counts.legacySiteLinks++;
          check(handoffs.get(path)?.includes(link.href), `${path}: unexpected legacy link ${link.href}`);
        }
      } catch { /* The ordinary destination audit records malformed links below. */ }
      const target = localReference(link.href, path);
      if (!target) continue;
      linkReferences.push({ source: path, target });
      if (target.hash) anchorReferences.push({ source: path, target });
    }
    const footer = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/iu)?.[1] ?? '';
    for (const destination of ['https://www.linkedin.com/company/youngstartup-ventures', 'https://www.youtube.com/user/youngStartup', 'https://www.facebook.com/pages/youngStartUp-Ventures/600332763334585', 'https://www.instagram.com/youngstartupventures/']) {
      const social = tags(footer, 'a').find(link => link.href === destination);
      check(Boolean(social), `${path}: missing footer social destination ${destination}`);
      if (social) {
        counts.footerSocialLinks++;
        check(!social.target && Boolean(social['aria-label']), `${path}: social link needs same-tab navigation and an accessible label`);
      }
    }
    for (const tagName of ['link', 'script', 'img', 'source', 'video', 'audio', 'track']) {
      for (const item of tags(html, tagName)) {
        const candidates = [item.src, item.poster];
        if (tagName === 'link' && item.rel !== 'canonical') candidates.push(item.href);
        if (item.srcset) candidates.push(...item.srcset.split(',').map(value => value.trim().split(/\s/u)[0]));
        for (const candidate of candidates) {
          const target = localReference(candidate, path);
          if (target) assetPaths.add(target.pathname);
        }
      }
    }
    // CSS url() references belong to style blocks and style attributes. Scanning
    // script bodies mistakes JavaScript's new URL(window.location.href) for an asset.
    const inlineStyles = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/giu)].map(match => match[1]);
    for (const match of html.matchAll(/<[a-z][^>]*>/giu)) {
      const style = attributes(match[0]).style;
      if (style) inlineStyles.push(style);
    }
    for (const style of inlineStyles) {
      for (const match of style.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/giu)) {
        const target = localReference(match[1], path);
        if (target) assetPaths.add(target.pathname);
      }
    }
  }

  const internalPaths = new Set(linkReferences.map(({ target }) => target.pathname));
  for (const path of internalPaths) {
    counts.internalLinks++;
    const response = await get(path);
    check(response.status === 200, `Internal link ${path}: expected direct 200, received ${response.status}`);
    if (!extname(path)) check(path.endsWith('/'), `Internal link ${path}: missing canonical trailing slash`);
  }
  for (const { source, target } of anchorReferences) {
    counts.anchors++;
    const response = await get(target.pathname);
    let anchor;
    try { anchor = decodeURIComponent(target.hash.slice(1)); } catch { failures.push(`${source}: invalid anchor encoding ${target.hash}`); continue; }
    if (anchor) check(identifiers(response.text).includes(anchor) || tags(response.text, 'a').some(item => item.name === anchor), `${source}: missing anchor ${target.pathname}${target.hash}`);
  }
  for (const path of assetPaths) {
    counts.assets++;
    const response = await get(path);
    check(response.status === 200 && response.bytes.length > 0, `Asset ${path}: missing or empty (${response.status})`);
    check(!/text\/html/iu.test(response.headers.get('content-type') ?? ''), `Asset ${path}: unexpectedly returned HTML`);
    if (path.startsWith('/_astro/')) check((response.headers.get('cache-control') ?? '').includes('immutable'), `Asset ${path}: fingerprinted asset is missing immutable caching`);
    if (path.endsWith('.css')) {
      for (const match of response.text.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/giu)) {
        const target = localReference(match[1], path);
        if (target) assetPaths.add(target.pathname);
      }
    }
  }

  for (const path of ['/audit-missing-route/', '/events/audit-missing-event/', '/events/vsw27/audit-missing-section/', '/resources/audit-missing-guide/']) {
    const response = await get(path);
    counts.missingRoutes++;
    check(response.status === 404, `${path}: expected a genuine 404, received ${response.status}`);
    checkHeaders(response, path);
    check(meta(response.text, 'robots').some(value => /noindex/iu.test(value)), `${path}: error page lacks noindex meta`);
  }
  const api = await get('/api/leads/');
  check(api.status === 405, '/api/leads/: GET must return 405, never a private listing');
  check((api.headers.get('allow') ?? '').includes('POST'), '/api/leads/: 405 response lacks Allow: POST');
  check(api.headers.get('cache-control') === 'no-store', '/api/leads/: response is not no-store');
  checkHeaders(api, '/api/leads/');

  const health = await get('/api/health/');
  check(health.status === 200, `/api/health/: expected 200, received ${health.status}`);
  check(/application\/json/iu.test(health.headers.get('content-type') ?? ''), '/api/health/: response is not JSON');
  check(health.headers.get('cache-control') === 'no-store', '/api/health/: response is not no-store');
  let healthResult;
  try { healthResult = JSON.parse(health.text); } catch { healthResult = {}; }
  check(healthResult.application === 'ysv-website' && healthResult.status === 'ok', '/api/health/: response does not identify a healthy ysv-website application');
  checkHeaders(health, '/api/health/');

  const robots = await get('/robots.txt');
  check(robots.status === 200 && /text\/plain/iu.test(robots.headers.get('content-type') ?? ''), '/robots.txt: invalid response');
  if (live) {
    check(robots.text.includes('Allow: /\n') && robots.text.includes('Disallow: /api/\n')
      && robots.text.includes(`Sitemap: ${brand.site}/sitemap.xml`) && !/^Disallow:\s*\/\s*$/mu.test(robots.text),
      '/robots.txt: missing production crawl rules');
  } else check(/^Disallow:\s*\/\s*$/mu.test(robots.text) && !/^Allow:/mu.test(robots.text), '/robots.txt: preview must disallow all crawling');
  checkHeaders(robots, '/robots.txt');
  const sitemap = await get('/sitemap.xml');
  check(sitemap.status === 200 && /xml/iu.test(sitemap.headers.get('content-type') ?? ''), '/sitemap.xml: invalid response');
  const locations = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/gu)].map(match => decode(match[1]));
  check(locations.length === indexableRoutes.length && new Set(locations).size === indexableRoutes.length, '/sitemap.xml: missing or duplicate route locations');
  for (const path of indexableRoutes) check(locations.includes(new URL(path, brand.site).href), `/sitemap.xml: missing ${path}`);
  check(!locations.some(location => /\/api\/|\/404\/|\/signup\/|\/homepage-preview\//u.test(location)), '/sitemap.xml: includes a private, preview-only or error route');
  checkHeaders(sitemap, '/sitemap.xml');

  const signup = (await get('/signup/')).text;
  const signupForm = [...signup.matchAll(/<form\b([^>]*)>([\s\S]*?)<\/form>/giu)].find(match => Object.hasOwn(attributes(match[1]), 'data-signup-preview'));
  check(Boolean(signupForm), '/signup/: missing separate account preview form');
  if (signupForm) {
    check(!Object.hasOwn(attributes(signupForm[1]), 'data-lead-form'), '/signup/: account preview must not use the lead receiver');
    check(tags(signupForm[2], 'input').every(input => !input.name), '/signup/: preview input must not be serializable by native submission');
    check(tags(signupForm[2], 'button').some(button => button.type === 'submit' && Object.hasOwn(button, 'disabled')), '/signup/: submission must start disabled');
  }
  check(tags(signup, 'a').some(link => link.href === 'mailto:topinnovators@youngstartup.com'), '/signup/: missing account support');
  const application = (await get('/startups/apply/')).text;
  check(tags(application, 'a').some(link => link.href === '/signup/'), '/startups/apply/: missing local account setup');
  check(tags(application, 'a').some(link => link.href === '/contact-us/#contact-support'), '/startups/apply/: missing local account support');
  const westProgramme = (await get('/events/vsw27/agenda/')).text;
  check(identifiers(westProgramme).includes('schedule') && westProgramme.includes(programme.edition)
    && westProgramme.includes('All times Eastern'), '/events/vsw27/agenda/: missing sample edition or timezone');
  const westPasses = (await get('/events/vsw27/registration/')).text;
  for (const category of registrationCategories) {
    check(identifiers(westPasses).includes('tickets-' + category.id)
      && tags(westPasses, 'a').some(item => item.href === category.checkoutUrl), 'Missing pass choices or checkout for ' + category.id);
  }
  check(/applications are closed|application cycle has ended/iu.test((await get('/events/nyvs26/apply/')).text), '/events/nyvs26/apply/: historical applications must be closed');

  for (const event of summits) {
    const path = `/events/${event.id}/calendar.ics`;
    const calendar = await get(path);
    if (!isUpcoming(event)) { check(calendar.status === 404, `${path}: past/unavailable edition should not offer a new calendar reminder`); continue; }
    check(calendar.status === 200 && /text\/calendar/iu.test(calendar.headers.get('content-type') ?? ''), `${path}: invalid calendar response`);
    const end = new Date(`${event.endDate}T00:00:00Z`); end.setUTCDate(end.getUTCDate() + 1);
    check(calendar.text.startsWith('BEGIN:VCALENDAR\r\n') && calendar.text.endsWith('END:VCALENDAR\r\n'), `${path}: missing calendar envelope or CRLF endings`);
    check(calendar.text.includes(`DTSTART;VALUE=DATE:${event.startDate.replaceAll('-', '')}\r\n`), `${path}: incorrect date-only start`);
    check(calendar.text.includes(`DTEND;VALUE=DATE:${end.toISOString().slice(0, 10).replaceAll('-', '')}\r\n`), `${path}: end date is not exclusive`);
    check(calendar.text.includes(`UID:${event.id}@youngstartup.com\r\n`) && calendar.text.includes('DTSTAMP:'), `${path}: missing stable UID or timestamp`);
    check((calendar.headers.get('content-disposition') ?? '').includes(`${event.id}.ics`), `${path}: missing download filename`);
  }

  // All submissions below are fictional and saved only inside the owned temporary directory.
  const common = { name: 'Route Audit Fixture', email: 'route-audit@example.test', organization: 'Fictional Audit Company', event: 'vsw27', message: 'Fictional integration audit request; no delivery requested.', investorType: '', marketingPermission: false, subscriptionPermission: false, sourcePath: '/contact-us/', website: '' };
  const inputs = [
    { ...common, kind: 'contact', intent: 'general', requestId: randomUUID() },
    { ...common, kind: 'sponsor', intent: 'sponsorship', requestId: randomUUID() },
    { ...common, kind: 'investor', intent: 'investor-participation', investorType: 'angel', organization: '', requestId: randomUUID() },
    { ...common, kind: 'updates', intent: 'ticket', name: '', message: '', subscriptionPermission: true, requestId: randomUUID() },
    { ...common, kind: 'newsletter', event: 'general', intent: 'newsletter', name: '', message: '', subscriptionPermission: true, requestId: randomUUID() },
  ];
  async function post(input, native = false) {
    counts.posts++;
    return invoke('/api/leads/', { method: 'POST', headers: { origin: auditOrigin, accept: native ? 'text/html' : 'application/json', 'content-type': native ? 'application/x-www-form-urlencoded' : 'application/json', 'idempotency-key': input.requestId }, body: native ? new URLSearchParams(Object.entries(input).map(([key, value]) => [key, String(value)])).toString() : JSON.stringify(input) });
  }
  let firstReceipt;
  for (const input of inputs) {
    const response = await post(input);
    check(response.status === 201, `POST ${input.kind}: expected 201, received ${response.status}`);
    let result;
    try { result = JSON.parse(response.text); } catch { failures.push(`POST ${input.kind}: response was not JSON`); continue; }
    check(result.ok === true && result.code === 'saved_locally' && result.mode === 'local', `POST ${input.kind}: missing truthful local receipt`);
    check(/not been sent/iu.test(result.message ?? '') && /no email subscription/iu.test(result.message ?? ''), `POST ${input.kind}: local receipt implies a live submission`);
    check(typeof result.receipt === 'string' && result.receipt.startsWith('YSV-'), `POST ${input.kind}: missing receipt reference`);
    checkHeaders(response, `POST ${input.kind}`);
    check(response.headers.get('cache-control') === 'no-store', `POST ${input.kind}: receipt is cacheable`);
    if (input.kind === 'contact') firstReceipt = result.receipt;
  }
  const duplicate = await post(inputs[0]);
  let duplicateResult;
  try { duplicateResult = JSON.parse(duplicate.text); } catch { duplicateResult = {}; }
  check(duplicate.status === 200 && duplicateResult.duplicate === true && duplicateResult.receipt === firstReceipt, 'Built POST retry did not preserve the original receipt');
  const invalid = await post({ ...inputs[3], requestId: randomUUID(), subscriptionPermission: false });
  check(invalid.status === 422, `Built POST missing subscription permission: expected 422, received ${invalid.status}`);
  const native = await post({ ...inputs[0], requestId: randomUUID(), message: 'Separate fictional native-form integration audit request.' }, true);
  check(native.status === 201 && /text\/html/iu.test(native.headers.get('content-type') ?? '') && native.text.includes('Your request receipt'), 'Built native POST did not produce its readable receipt');
  const dbPath = join(process.env.YSV_DATA_DIR, 'leads.sqlite');
  check(existsSync(dbPath), 'Built POST did not create the isolated private fixture database');
  if (existsSync(dbPath)) {
    const db = new DatabaseSync(dbPath, { readOnly: true });
    try {
      const row = db.prepare('SELECT COUNT(*) AS count FROM leads').get();
      check(row.count === 6, `Expected six unique local fixture records, found ${row.count}`);
      check(db.prepare("SELECT COUNT(*) AS count FROM leads WHERE status != 'local'").get().count === 0, 'Fixture records include a non-local delivery state');
    } finally { db.close(); }
  }
}

if (!existsSync(entry)) {
  console.error('No built server found. Run npm run build before npm run audit:routes.');
  process.exitCode = 1;
} else {
  const fixture = mkdtempSync(join(tmpdir(), 'ysv-route-audit-'));
  const oldListen = Server.prototype.listen;
  const oldFetch = globalThis.fetch;
  const previous = { autostart: process.env.ASTRO_NODE_AUTOSTART, mode: process.env.YSV_FORM_MODE, data: process.env.YSV_DATA_DIR };
  process.env.ASTRO_NODE_AUTOSTART = 'disabled';
  process.env.YSV_FORM_MODE = 'local';
  process.env.YSV_DATA_DIR = fixture;
  Server.prototype.listen = function () { throw new Error('Route audit does not allow a listening server.'); };
  globalThis.fetch = async () => { throw new Error('Route audit does not allow network fetches.'); };
  try {
    ({ handler } = await import(pathToFileURL(entry).href));
    if (typeof handler !== 'function') throw new Error('Built entry does not export a Node request handler.');
    await run();
  } catch (error) {
    failures.push(error instanceof Error ? error.stack ?? error.message : String(error));
  } finally {
    Server.prototype.listen = oldListen;
    globalThis.fetch = oldFetch;
    for (const [key, value] of [['ASTRO_NODE_AUTOSTART', previous.autostart], ['YSV_FORM_MODE', previous.mode], ['YSV_DATA_DIR', previous.data]]) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
    rmSync(fixture, { recursive: true, force: true });
  }
  if (failures.length) {
    console.error(`Route audit failed (${failures.length} finding${failures.length === 1 ? '' : 's'}).`);
    for (const failure of failures) console.error(`- ${failure}`);
    process.exitCode = 1;
  } else console.log('Built-handler route audit passed.');
  console.log(JSON.stringify({ ...counts, handlerRequests: requestNumber, networkRequests: 0, listeningServers: 0, fixtureDirectoryRemoved: !existsSync(fixture) }, null, 2));
}
