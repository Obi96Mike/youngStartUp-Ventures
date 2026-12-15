import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Server } from 'node:http';
import { publicRoutes, indexableRoutes, canonicalRouteAliases } from '../astro-source/src/data/routes.ts';
import { homeTestimonials } from '../astro-source/src/data/home-testimonials.ts';
import worker from '../dist/server/index.js';

const origin='https://ysv-private-preview.example';
const assets={
  ...JSON.parse(await readFile(new URL('../preview/assets.json',import.meta.url),'utf8')),
  ...JSON.parse(await readFile(new URL('../preview/videos.json',import.meta.url),'utf8')),
};
const manifest=JSON.parse(await readFile(new URL('../preview/export-manifest.json',import.meta.url),'utf8'));
const counts={pages:0,assets:0,assetBytes:0,forms:0,missingRoutes:0,headRequests:0,redirects:0,formPosts:0,healthChecks:0,mediaRanges:0,requests:0};
const previousFetch=globalThis.fetch;
const previousListen=Server.prototype.listen;
globalThis.fetch=async()=>{throw new Error('Preview verification does not allow external network requests.');};
Server.prototype.listen=function(){throw new Error('Preview verification does not allow a listening server.');};

function verifyHeaders(response,path) {
  assert.match(response.headers.get('x-robots-tag') || '',/noindex/i,`${path}: missing noindex`);
  assert.equal(response.headers.get('x-content-type-options'),'nosniff',`${path}: missing nosniff`);
  assert.ok(response.headers.get('cache-control'),`${path}: missing cache control`);
}
async function invoke(path,options={}) {
  counts.requests++;
  const response=await worker.fetch(new Request(new URL(path,origin),options));
  verifyHeaders(response,path);
  return response;
}
function fixture(overrides={}) {
  return {kind:'contact',name:'Preview Test',email:'preview@example.invalid',organization:'',event:'general',intent:'general',message:'This fictional entry tests the private preview.',investorType:'',marketingPermission:false,subscriptionPermission:false,sourcePath:'/contact-us/',requestId:crypto.randomUUID(),website:'',...overrides};
}
async function post(input) {
  return invoke('/api/leads/',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',Accept:'application/json','Idempotency-Key':input.requestId},body:JSON.stringify(input)});
}

try {
  assert.equal(typeof worker.fetch,'function');
  assert.equal(publicRoutes.length,46);
  for (const slug of ['volunteer','press','venture-nurturing']) {
    assert.ok(publicRoutes.includes('/events/vsw27/' + slug + '/'));
  }
  assert.equal(manifest.publicRoutes,publicRoutes.length);
  assert.equal(Object.keys(assets).length,manifest.assetEntries);
  for (const path of publicRoutes) {
    const response=await invoke(path);
    if (Object.hasOwn(canonicalRouteAliases,path)) {
      assert.equal(response.status,301);
      assert.equal(response.headers.get('location'),new URL(canonicalRouteAliases[path],origin).href);
      counts.redirects++;
      continue;
    }
    assert.equal(response.status,200,`${path}: expected direct successful response`);
    assert.match(response.headers.get('content-type') || '',/text\/html/);
    const html=await response.text();
    if (html.includes('astro-view-transitions-enabled')) {
      assert.doesNotMatch(html, /<style\b/i, path + ': inline CSS can be blocked when switching summit pages');
    }
    for (const [, attrs, content] of html.matchAll(/<(?:a|button)\b([^>]*)>([\s\S]*?)<\/(?:a|button)>/gi)) {
      const classes = attrs.match(/\bclass="([^"]*)"/)?.[1].split(/\s+/) ?? [];
      const label = content.replace(/<[^>]*>/g, ' ').trim();
      const isButton = classes.includes('button') || classes.includes('summit-card-action');
      assert.equal(/\bdata-ticket-action\b/.test(attrs), isButton && /\btickets?\b/i.test(label), path + ': ticket effect for ' + label);
    }
    if (html.includes('class="site-header')) {
      assert.match(html, /<button\b[^>]*aria-controls="mobile-navigation"[^>]*aria-expanded="false"/, path + ': missing closed menu trigger');
      assert.match(html, /<dialog\b[^>]*id="mobile-navigation"[\s\S]*?class="menu-close"[\s\S]*?class="menu-pages"/, path + ': missing navigation panel');
    }
    if (path === '/') {
      const deck = html.match(/<section\b[^>]*data-community-deck[^>]*>[\s\S]*?<\/section>/)?.[0];
      assert.ok(deck, 'Homepage testimonial carousel missing');
      const names = [...deck.matchAll(/data-carousel-name="([^"]+)"/g)].map(match => match[1]);
      assert.deepEqual(names, homeTestimonials.records.map(record => record.displayName));
      assert.equal((deck.match(/<blockquote\b/g) ?? []).length, homeTestimonials.records.length);
      assert.doesNotMatch(deck, /data-linkedin-embed|data-about-summit-video/);
    }
    if (['/homepage-preview/', '/testimonials/'].includes(path)) {
      const cards = [...html.matchAll(/<article\b[^>]*class="story-reel[^"]*"[^>]*>[\s\S]*?<\/article>/g)]
        .map(match => match[0]).filter(card => card.includes('data-linkedin-embed'));
      assert.ok(cards.length, path + ': missing inline LinkedIn testimonials');
      for (const card of cards) {
        const id = card.match(/<div\b[^>]*id="([^"]+)"[^>]*hidden[^>]*data-story-linkedin\b/)?.[1];
        assert.ok(id && card.includes('data-linkedin-open="' + id + '"') && card.includes('data-linkedin-close'), path + ': missing inline post controls');
        assert.doesNotMatch(card, /data-story-open|<iframe\b/, path + ': post must load in the card only after activation');
      }
    }
    if (html.includes('data-about-summit-video')) {
      assert.match(html, /data-summit-video-play[\s\S]*?data-inline-video hidden/, path + ': missing inline player');
      assert.doesNotMatch(html, /video-caption|cc_load_policy=1|summit-video-controls|data-summit-video-close|summit-video-dialog/, path + ': unexpected video overlay or toolbar');
      assert.match(html, /<template\b[^>]*data-embed-player[^>]*>\s*<iframe[^>]*youtube-nocookie\.com\/embed\/[^>]*autoplay=1[^>]*playsinline=1[^>]*allowfullscreen/, path + ': missing on-demand inline player');
      if (['/about-us/', '/investors/', '/events/vsw27/'].includes(path)) {
        assert.match(html, /youtube-nocookie\.com\/embed\/RnGcaDW2o7w\?/, path + ': missing official YouTube recap');
      }
      assert.doesNotMatch(html, /vsw26-recap\.mp4/, path + ': unexpected local recap');
      assert.doesNotMatch(html.replace(/<template\b[^>]*>[\s\S]*?<\/template>/g, ''), /<iframe[^>]*youtube-nocookie\.com/, path + ': player loaded before activation');
    }
    assert.doesNotMatch(html, /data-consent-banner|ysv-cookie-inset/, path + ': unexpected cookie banner');
    assert.match(html, /<footer\b[^>]*>[\s\S]*?href="\/cookies\/"[\s\S]*?data-cookie-settings[\s\S]*?<\/footer>/, path + ': missing footer cookie controls');
    assert.match(html, /<dialog\b(?=[^>]*data-consent-dialog)(?![^>]*\sopen\b)[^>]*>/, path + ': expected a closed cookie settings dialog');
    assert.equal((html.match(/<h1(?:\s|>)/gi) || []).length,1,`${path}: expected one H1`);
    assert.match(html,/<title>[^<]+<\/title>/i,`${path}: missing title`);
    assert.match(html,/<meta[^>]+name="robots"[^>]+noindex/i,`${path}: missing preview robots meta`);
    assert.match(html,/<link[^>]+rel="canonical"/i,`${path}: missing canonical`);
    for (const [tag] of html.matchAll(/<(?:a|area|base)\b[^>]*>/gi)) {
      assert.doesNotMatch(tag, /\starget\s*=\s*["'](?!_self["'])[^"']+["']/i, path + ': link opens another browsing context');
    }
    if (path.endsWith('/press/') || path === '/media/' || path.endsWith('/venture-nurturing/')) {
      const press = path.endsWith('/press/') || path === '/media/';
      const form = html.match(/<form[^>]*class="opportunity-form"[^>]*>[\s\S]*?<\/form>/)?.[0];
      assert.ok(form, path + ': missing application design');
      assert.match(form, /method="dialog"/);
      assert.doesNotMatch(form, /\s(?:action|formaction|name)=/);
      assert.equal((form.match(/<(input|select|textarea)\b/g) || []).length, press ? 7 : 13);
      assert.match(html, /youtube-nocookie.com\/embed\/9o0uXtzun58/);
    }
    if (path === '/events/vsw27/volunteer/') {
      assert.match(html, /This form is no longer accepting submissions\./);
      assert.match(html, /id="application"/);
    }
    if (path==='/signup/') {
      assert.match(html,/data-signup-preview/);
      assert.doesNotMatch(html,/<form\b[^>]*data-lead-form/i);
      assert.match(html,/no account is created/);
    }
    if (['/', '/homepage-preview/', '/about-us/'].includes(path)) {
      assert.match(html, /data-newsletter-design/, path + ': original homepage signup missing');
      assert.match(html, /name="audience"/, path + ': signup role selector missing');
    }
    const formCount=(html.match(/<form\b[^>]*data-lead-form/gi) || []).length;
    if (formCount) {
      // Contact and Partners omit inline preview notices at the user's request;
      // their submission responses still describe validation-only behaviour.
      const disclosure = /This preview validates test entries without saving or sending them\./;
      if (path === '/contact-us/' || path === '/partners/') {
        assert.ok(!disclosure.test(html),`${path}: removed inline preview notice returned`);
        if (path === '/partners/') {
          assert.doesNotMatch(html,/Preview form\./,`${path}: removed preview heading returned`);
          assert.doesNotMatch(html,/This preview checks your entries without sending them to YSV\./,`${path}: removed short preview note returned`);
        }
      } else if (path === '/investors/') {
        assert.match(html,/This preview checks your entries without sending them to YSV/);
      } else assert.ok(disclosure.test(html),`${path}: test-only explanation missing`);
      assert.ok(!html.includes('Submissions are saved on this preview’s server.'),`${path}: obsolete storage claim`);
      counts.forms+=formCount;
    }
    counts.pages++;
  }
  for (const [path,asset] of Object.entries(assets)) {
    const response=await invoke(path);
    assert.equal(response.status,200,`${path}: asset unavailable`);
    assert.equal(response.headers.get('content-type'),asset.type,`${path}: wrong asset type`);
    const expected=Buffer.from(asset.bodyBase64,'base64');
    const actual=Buffer.from(await response.arrayBuffer());
    assert.equal(actual.length,expected.length,`${path}: wrong asset byte count`);
    assert.deepEqual(actual,expected,`${path}: asset bytes changed during serving`);
    counts.assets++;
    counts.assetBytes+=actual.length;
  }
  const videoPath='/media/ysv-hero-desktop.mp4';
  assert.ok(assets[videoPath],'The local hero video must be packaged.');
  const videoBytes=Buffer.from(assets[videoPath].bodyBase64,'base64');
  for (const [range,start,end] of [
    ['bytes=0-15',0,15],
    ['bytes=-8',videoBytes.length-8,videoBytes.length-1],
    [`bytes=${videoBytes.length-8}-`,videoBytes.length-8,videoBytes.length-1],
    [`bytes=${videoBytes.length-8}-${videoBytes.length+50}`,videoBytes.length-8,videoBytes.length-1]
  ]) {
    const response=await invoke(videoPath,{headers:{Range:range}});
    assert.equal(response.status,206);
    assert.equal(response.headers.get('content-type'),'video/mp4');
    assert.equal(response.headers.get('accept-ranges'),'bytes');
    assert.equal(response.headers.get('content-range'),`bytes ${start}-${end}/${videoBytes.length}`);
    assert.equal(response.headers.get('content-length'),String(end-start+1));
    assert.deepEqual(Buffer.from(await response.arrayBuffer()),videoBytes.subarray(start,end+1));
    counts.mediaRanges++;
  }
  const unavailableRange=await invoke(videoPath,{headers:{Range:`bytes=${videoBytes.length}-`}});
  assert.equal(unavailableRange.status,416);
  assert.equal(unavailableRange.headers.get('content-range'),`bytes */${videoBytes.length}`);
  assert.equal((await unavailableRange.arrayBuffer()).byteLength,0);
  counts.mediaRanges++;
  const videoHead=await invoke(videoPath,{method:'HEAD',headers:{Range:'bytes=0-15'}});
  assert.equal(videoHead.status,200);
  assert.equal(videoHead.headers.get('content-length'),String(videoBytes.length));
  assert.equal((await videoHead.arrayBuffer()).byteLength,0);
  counts.mediaRanges++;
  const conditionalRange=await invoke(videoPath,{headers:{Range:'bytes=0-15','If-Range':'"unknown-version"'}});
  assert.equal(conditionalRange.status,200);
  assert.equal((await conditionalRange.arrayBuffer()).byteLength,videoBytes.length);
  counts.mediaRanges++;
  for (const path of ['/missing-preview-route/','/events/missing/','/resources/missing-guide/','/404/']) {
    const response=await invoke(path);
    assert.equal(response.status,404,`${path}: missing content must return 404`);
    assert.match(await response.text(),/<h1(?:\s|>)/i);
    counts.missingRoutes++;
  }
  for (const path of ['/',Object.keys(assets)[0],'/missing-preview-route/','/api/health/']) {
    const get=await invoke(path);
    const head=await invoke(path,{method:'HEAD'});
    assert.equal(head.status,get.status,`${path}: HEAD status differs from GET`);
    assert.equal(head.headers.get('content-type'),get.headers.get('content-type'));
    assert.equal((await head.arrayBuffer()).byteLength,0,`${path}: HEAD must be empty`);
    counts.headRequests++;
  }
  for (const [path,destination] of [['/about/','/about-us/'],['/contact/','/contact-us/'],['/events/','/summits/'],['/summits/past/','/summits/'],['/startups','/startups/'],['/events/vsw27/registration','/events/vsw27/registration/']]) {
    const response=await invoke(path);
    assert.equal(response.status,301,`${path}: missing canonical redirect`);
    assert.equal(response.headers.get('location'),new URL(destination,origin).href);
    counts.redirects++;
  }
  const health=await invoke('/api/health/');
  assert.equal(health.status,200);
  assert.deepEqual(await health.json(),{application:'ysv-preview',status:'ok',mode:'preview',storesSubmissions:false});
  counts.healthChecks++;
  const success=await post(fixture());
  assert.equal(success.status,200);
  const result=await success.json();
  assert.equal(result.ok,true);
  assert.equal(result.message,'Preview test passed. Nothing was saved or sent to YSV.');
  assert.equal(result.stored,false);
  assert.equal(result.delivered,false);
  assert.match(result.receipt,/^PREVIEW-/);
  counts.formPosts++;
  const speaker=await post(fixture({kind:'speaker',intent:'speaking',firstName:'Preview',lastName:'Speaker',jobTitle:'Partner',organization:'Fictional Company',companyUrl:'https://company.example.invalid',category:'Investor',linkedInProfile:'https://www.linkedin.com/in/fictional-speaker',speakingExperience:'A fictional workshop presentation.',bio:'Fictional professional background.',topicSuggestions:'Early stage investing',sourcePath:'/investors/'}));
  assert.equal(speaker.status,200);
  const speakerResult=await speaker.json();
  assert.equal(speakerResult.ok,true);
  assert.equal(speakerResult.stored,false);
  assert.equal(speakerResult.delivered,false);
  assert.equal(speakerResult.message,'Preview test passed. Nothing was saved or sent to YSV.');
  counts.formPosts++;
  const partnership=await post(fixture({kind:'sponsor',intent:'sponsorship',firstName:'Preview',lastName:'Partner',jobTitle:'Partnerships Director',phone:'+1 (212) 555-0100 ext. 12',organization:'Fictional Company',companyUrl:'https://company.example.invalid',sourcePath:'/partners/'}));
  assert.equal(partnership.status,200);
  const partnershipResult=await partnership.json();
  assert.equal(partnershipResult.ok,true);
  assert.equal(partnershipResult.stored,false);
  assert.equal(partnershipResult.delivered,false);
  assert.equal(partnershipResult.message,'Preview test passed. Nothing was saved or sent to YSV.');
  counts.formPosts++;
  const invalid=await post(fixture({email:'invalid'}));
  assert.equal(invalid.status,422);
  const invalidResult=await invalid.json();
  assert.equal(invalidResult.ok,false);
  assert.ok(invalidResult.fieldErrors.email);
  counts.formPosts++;
  const unsupported=await invoke('/api/leads/');
  assert.equal(unsupported.status,405);
  assert.equal(unsupported.headers.get('allow'),'POST');
  for (const path of ['/robots.txt','/sitemap.xml','/events/vsw27/calendar.ics']) {
    const response=await invoke(path);
    assert.equal(response.status,200,`${path}: supporting endpoint missing`);
    const text=await response.text();
    assert.ok(text.length>0);
    if (path==='/robots.txt') assert.match(text,/Disallow:\s*\//);
    if (path==='/sitemap.xml') {
      assert.equal((text.match(/<loc>/g)||[]).length,indexableRoutes.length);
      assert.ok(!text.includes('youngstartup.com/signup/'),'The account design preview must stay out of the sitemap.');
      assert.ok(!text.includes('youngstartup.com/homepage-preview/'),'The homepage layout preview must stay out of the sitemap.');
    }
    if (path.endsWith('.ics')) assert.match(text,/BEGIN:VCALENDAR/);
  }
  const closedCalendar=await invoke('/events/nyvs26/calendar.ics');
  assert.equal(closedCalendar.status,404,'Past-event calendars must remain closed, matching the Astro source.');
  assert.match(await closedCalendar.text(),/not available for this event/);
  console.log('Private preview Worker integration passed.');
  console.log(JSON.stringify({...counts,networkRequests:0,listeningServers:0,persistentTestRecords:0},null,2));
} finally {
  globalThis.fetch=previousFetch;
  Server.prototype.listen=previousListen;
}
