#!/usr/bin/env node
/** Export the actual built Astro UI for the private review Worker without an HTTP server. */
import { IncomingMessage, ServerResponse, Server } from 'node:http';
import { Duplex } from 'node:stream';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, join, extname, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const target = resolve(fileURLToPath(new URL('../preview/', import.meta.url)));
const input = process.argv[2];
if (!input) throw new Error('Pass the path to the built Astro project.');
const root = resolve(input);
const entry = join(root, 'dist/server/entry.mjs');
if (!existsSync(entry)) throw new Error('Build the Astro project first.');
let handler;
let requestNumber = 0;
const modifications = {};
const hash = value => createHash('sha256').update(value).digest('base64');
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

const substitutions = [
  ['Submissions are saved on this preview’s server. They are not sent to youngStartup Ventures and do not create an email subscription. Use test details when trying the form.', 'This preview validates test entries without saving or sending them. It does not create an email subscription. Use fictional details.'],
  ['Your details are used to handle this request and the email preferences you choose.', 'Your entries are checked only to test the form. This preview does not save your details or activate email preferences.'],
  ['Your receipt will open on a separate page after submission.', 'Your test result will open on a separate page after submission.'],
  ['Submitting your request. Please keep this page open.', 'Checking your preview test. Please keep this page open.'],
  ['Request recorded', 'Test passed'],
  ['Reference: ', 'Test reference: '],
  ['We record the page path, request reference, submission time and the permissions you select. We do not include page-query parameters, pitch files, payment details or analytics identifiers in a form submission. Please do not send sensitive personal information or confidential pitch material through these forms.', 'A test request includes the page path, a request reference and the choices you select so the form can validate them. The application does not save those entries. Please use fictional details and do not submit sensitive personal information or confidential pitch material.'],
  ['<strong>This deployment is in local preview mode.</strong> A valid submission is saved to a private database on the preview server. The application does not send it to youngStartup Ventures or an email platform. A local receipt is not a sent enquiry, active subscription, purchased ticket or presentation application.', '<strong>This is a private test preview.</strong> The application validates form entries only. It does not save the entered information, send it to youngStartup Ventures or create a subscription. A test reference identifies a response, not a stored request.'],
  ['The private record supports request handling, retries and duplicate prevention. A valid request is recorded only after you submit; simply opening a form does not create a lead. There is no public endpoint for browsing submissions.', 'Successful validation returns a test result. It does not create an enquiry, subscription, purchased ticket or presentation application. There is no submission database or public listing of test entries in this preview.'],
  ['The form endpoint uses short-lived, in-memory rate limits to control repeated submissions. It hashes the connection address for that purpose and does not store that address in the lead record. Hosting infrastructure may maintain separate operational logs; the production operator must document its actual logging and retention.', 'The test endpoint checks the request origin, limits the payload to 16 KiB and uses a honeypot field. It does not save form entries or connection addresses in an application database. Hosting infrastructure may maintain separate operational logs; production logging and retention must be documented before real collection.'],
  ['The server operator can access private submission records. In connected mode, the configured receiver also receives the submitted fields and permissions. The production version of this notice must identify the responsible organisation, relevant service providers and any applicable international processing arrangements.', 'No form submission records are retained by this preview application, and no email or CRM receiver is configured. Entries are temporarily processed to validate the form and produce a test response. The production notice must identify the responsible organisation, service providers and applicable processing arrangements before real enquiries are collected.'],
  ['This development build does not yet run an automatic retention schedule. Local test records remain until the server operator removes them. Use fictional test details while reviewing the preview. Before production, the operator must set and implement an appropriate retention period for enquiries, delivery records and marketing preferences, including deletion and backup handling.', 'This preview application retains no form submission records. Use fictional details when testing. Browser consent preferences remain until they expire, are replaced or are cleared. Before production collection, the operator must implement retention, deletion and backup handling for real enquiries and marketing preferences.'],
  ['To request access, correction or deletion of preview submissions, contact the person or team that supplied this preview and provide your receipt reference. Avoid sending additional sensitive information.', 'The preview application has no stored form submissions to retrieve or delete. Direct questions about the preview or hosting to the person or team that supplied this link, and avoid sending sensitive information.'],
  ['Form submissions are saved on the server, not in browser storage.', 'Preview form entries are validated without being saved by the application.'],
  ['The preview explains when a request is only saved locally. In that mode, no enquiry is sent to youngStartup Ventures and no email subscription is created. In connected mode, a successful receipt means the configured submission receiver accepted the request; it does not approve investor eligibility or a presentation place.', 'Forms in this private preview validate test entries only. They do not save or send an enquiry, create an email subscription, purchase a pass or submit a presentation application. A successful test result confirms validation only. Use fictional details.'],
];
function convertText(value, path) {
  let out = value;
  for (const [before, after] of substitutions) {
    const count = out.split(before).length - 1;
    if (count) { out = out.replaceAll(before, after); modifications[before] = (modifications[before] ?? 0) + count; }
  }
  out = out.replace(/\s*<span aria-hidden="true"[^>]*>↗<\/span>/gu, '');
  return out;
}
function transformHtml(body, headers, path) {
  const scriptsBefore = [...body.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/giu)];
  let out = convertText(body, path);
  const scriptsAfter = [...out.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/giu)];
  if (scriptsBefore.length !== scriptsAfter.length) throw new Error(`${path}: script count changed`);
  scriptsBefore.forEach((before, i) => {
    if (before[2] === scriptsAfter[i][2]) return;
    const oldHash = `sha256-${hash(before[2])}`;
    const newHash = `sha256-${hash(scriptsAfter[i][2])}`;
    out = out.replaceAll(oldHash, newHash);
    for (const key of Object.keys(headers)) headers[key] = headers[key].replaceAll(oldHash, newHash);
  });
  return out;
}
const mime = {
  '.mp4':'video/mp4', '.webm':'video/webm', '.vtt':'text/vtt; charset=utf-8',
  '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.mjs':'text/javascript; charset=utf-8',
  '.woff2':'font/woff2', '.woff':'font/woff', '.png':'image/png', '.gif':'image/gif', '.webp':'image/webp', '.avif':'image/avif', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.svg':'image/svg+xml', '.ico':'image/x-icon', '.json':'application/json; charset=utf-8', '.txt':'text/plain; charset=utf-8',
};
function walk(dir) {
  return readdirSync(dir,{withFileTypes:true}).flatMap(item => item.isDirectory() ? walk(join(dir,item.name)) : item.isFile() ? [join(dir,item.name)] : []);
}
const pages = {};
const assets = {};
const previous = { autostart:process.env.ASTRO_NODE_AUTOSTART, mode:process.env.YSV_FORM_MODE, cwd:process.cwd() };
const oldListen = Server.prototype.listen;
const oldFetch = globalThis.fetch;
process.env.ASTRO_NODE_AUTOSTART = 'disabled';
process.env.YSV_FORM_MODE = 'local';
Server.prototype.listen = function () { throw new Error('Exporter does not allow a listening server.'); };
globalThis.fetch = async () => { throw new Error('Exporter does not allow network requests.'); };
let publicRoutes, canonicalRouteAliases;
try {
  process.chdir(root);
  ({ handler } = await import(pathToFileURL(entry).href));
  ({ publicRoutes, canonicalRouteAliases } = await import(pathToFileURL(join(root,'src/data/routes.ts')).href));
  const routes = [...publicRoutes, '/404/', '/robots.txt', '/sitemap.xml', '/events/vsw27/calendar.ics', '/events/nyvs26/calendar.ics', '/api/health/', '/about/', '/contact/', '/events/', '/summits/past/'];
  for (const path of routes) {
    const result = await invoke(path);
    const headers = Object.fromEntries([...result.headers.entries()].filter(([name]) => !['content-length','transfer-encoding','connection','date','keep-alive'].includes(name)));
    const body = (headers['content-type'] ?? '').includes('text/html') ? transformHtml(result.text,headers,path) : result.text;
    if (publicRoutes.includes(path) && result.status !== (Object.hasOwn(canonicalRouteAliases, path) ? 301 : 200)) throw new Error(`${path}: expected 200, got ${result.status}`);
    pages[path] = { status:result.status, headers, body };
  }
  const client = join(root,'dist/client');
  for (const file of walk(client)) {
    const path = '/'+relative(client,file).split('\\').join('/');
    const type = mime[extname(file)] ?? 'application/octet-stream';
    const original = readFileSync(file);
    const bytes = /javascript/.test(type) ? Buffer.from(convertText(original.toString('utf8'),path)) : original;
    assets[path] = { type, bodyBase64:bytes.toString('base64') };
  }
} finally {
  Server.prototype.listen = oldListen;
  globalThis.fetch = oldFetch;
  process.chdir(previous.cwd);
  if (previous.autostart === undefined) delete process.env.ASTRO_NODE_AUTOSTART; else process.env.ASTRO_NODE_AUTOSTART=previous.autostart;
  if (previous.mode === undefined) delete process.env.YSV_FORM_MODE; else process.env.YSV_FORM_MODE=previous.mode;
}
// A build-time form copy must not retain local-storage or real-delivery claims.
const stale = ['Submissions are saved on this preview’s server','A valid submission is saved to a private database','Local test records remain until','The preview explains when a request is only saved locally','Form submissions are saved on the server'];
for (const [path,page] of Object.entries(pages)) for (const phrase of stale) if (page.body.includes(phrase)) throw new Error(`${path}: stale preview wording: ${phrase}`);
// Only the startup application and the summit overview still use this preview notice.
for (const path of ['/startups/apply/', '/events/vsw27/']) {
  if (!pages[path].body.includes(substitutions[0][1])) throw new Error(path + ': missing adapted form notice.');
}
// Check every executable inline script's hash after copy adaptation.
let inlineScripts = 0;
for (const [path,page] of Object.entries(pages)) {
  if (page.body.includes('data-linkedin-embed')) {
    const frames = page.headers['content-security-policy']?.split(';').find(rule => rule.trim().startsWith('frame-src '));
    if (!frames?.split(/\s+/).includes('https://www.linkedin.com/embed/feed/update/')) {
      throw new Error(`${path}: LinkedIn post embeds blocked by the Astro response policy`);
    }
  }
  for (const script of page.body.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/giu)) {
    if (/\bsrc=|application\/ld\+json|application\/json/iu.test(script[1]) || !script[2].trim()) continue;
    const digest = `sha256-${hash(script[2])}`;
    const policy = (page.headers['content-security-policy'] ?? '')+' '+page.body.match(/<meta\b[^>]*http-equiv="Content-Security-Policy"[^>]*>/iu)?.[0];
    if (!policy.includes(digest)) throw new Error(`${path}: missing updated inline script hash ${digest}`);
    inlineScripts++;
  }
}
mkdirSync(target,{recursive:true});
writeFileSync(join(target,'pages.json'),JSON.stringify(pages));
// Keep individual tracked snapshots below the repository's per-file size limit.
const videos = {};
const otherAssets = {};
for (const [path, asset] of Object.entries(assets)) {
  const group = asset.type.startsWith('video/') ? videos : otherAssets;
  group[path] = asset;
}
writeFileSync(join(target,'assets.json'),JSON.stringify(otherAssets));
writeFileSync(join(target,'videos.json'),JSON.stringify(videos));
const manifest = {source:'YSV Astro rebuild 1.0.0',exportedAt:new Date().toISOString(),publicRoutes:publicRoutes.length,pageEntries:Object.keys(pages).length,assetEntries:Object.keys(assets).length,inlineScriptsVerified:inlineScripts,handlerRequests:requestNumber,networkRequests:0,listeningServers:0,formMode:'validation-only',formEntriesSaved:false,formMessagesSent:false,modifications,pagesBytes:readFileSync(join(target,'pages.json')).length,assetsBytes:readFileSync(join(target,'assets.json')).length + readFileSync(join(target,'videos.json')).length};
writeFileSync(join(target,'export-manifest.json'),JSON.stringify(manifest,null,2));
console.log(JSON.stringify({...manifest,modifications:Object.keys(modifications).length},null,2));
