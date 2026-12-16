import test from 'node:test';
import assert from 'node:assert/strict';
import { homeTestimonials } from '../src/data/home-testimonials.ts';
import archive from '../docs/sources/home-testimonials-2026-12-15/lineup.json' with { type: 'json' };
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import {
  canOpenTestimonial, isLinkedInEmbedUrl, isLocalMediaPath, isSocialPostUrl, isYouTubeVideoId, matchesTestimonial, publishedTestimonials, selectTestimonials,
  testimonialSearchEntry, validateTestimonialFeed,
  type Testimonial, type TestimonialSocialProvider,
} from '../src/lib/testimonials.ts';

const seed = JSON.parse(readFileSync(new URL('../src/data/testimonials.json', import.meta.url), 'utf8'));
const feed = validateTestimonialFeed(seed);
const originalPeople = [
  'stephen-mckay', 'scott-larson', 'chenoa-farnsworth', 'dennis-kambeitz',
  'ross-bundy', 'dan-burstein', 'dan-conley', 'dave-kirkpatrick', 'peter-longo',
  'sonali-vijayavargiya', 'nicole-shimer', 'mary-lincoln-campbell', 'mo-hamzian',
];
const originalAccounts = feed.records.filter(record => originalPeople.includes(record.personId));
const linkedInRecordIds = [
  'ysv-t-jack-liu-linkedin-nyvs26',
  'ysv-t-margaret-seeley-linkedin-nyvs26',
  'ysv-t-fiercely-linkedin-nyvs26',
];
const suppliedDanQuote = JSON.parse(readFileSync(new URL('../docs/sources/dan-burstein-user-supplied-quote.json', import.meta.url), 'utf8'));
const verifiedWording = JSON.parse(readFileSync(new URL('../docs/sources/testimonial-verbatim-2026-12-09.json', import.meta.url), 'utf8'));
const suppliedDanQuoteHash = '4438ce0264ac2cb2c55d5f2e6e09b0a7e34a9bf6545dc0ca48a9603c9295a149';

/** Only the exact quote supplied in chat qualifies; approval alone is insufficient. */
function isExactUserSuppliedDanQuote(record: Testimonial): boolean {
  return record.id === 'ysv-t-dan-burstein-01' &&
    suppliedDanQuote.recordId === record.id && suppliedDanQuote.origin === 'user-message' &&
    suppliedDanQuote.textSha256 === suppliedDanQuoteHash &&
    record.text.kind === 'excerpt' && record.text.body === suppliedDanQuote.suppliedText &&
    createHash('sha256').update(record.text.body).digest('hex') === suppliedDanQuoteHash &&
    record.reuseBasis === 'organiser-approved-submission' &&
    record.permissionRecord === suppliedDanQuote.permissionRecord;
}

test('the general homepage selects eight startup stories then two investor stories with original attributions', () => {
  const home = selectTestimonials(validateTestimonialFeed(homeTestimonials), { placement: 'home' });
  assert.deepEqual(home.map(record => record.personId), [
    'dave-gwozdz', 'cora-leibig', 'igal-ladabaum', 'ross-bundy', 'samantha-scott',
    'walter-greenblatt', 'ali-tehrani', 'stephen-mckay', 'chenoa-farnsworth', 'sonali-vijayavargiya',
  ]);
  for (const [index, record] of home.entries()) {
    const original = feed.records.find(item => item.id === record.id)
      ?? archive.additionalRecords.find(item => item.id === record.id);
    assert.ok(original?.media.portrait);
    assert.deepEqual(record, { ...original, status: 'published', allowedPlacements: ['home'], featuredPriority: index + 1 });
  }
  assert.equal(selectTestimonials(feed, { placement: 'home' })[0].personId, 'stephen-mckay');
});

test('all 25 stories remain available from the shared feed and the two archived drafts', () => {
  const library = validateTestimonialFeed({
    ...feed,
    sourceCollections: [...feed.sourceCollections, ...archive.sourceCollections],
    records: [...feed.records, ...archive.additionalRecords],
  });
  assert.equal(archive.orderedIds.length, 25);
  assert.equal(new Set(archive.orderedIds).size, 25);
  for (const id of archive.orderedIds) assert.ok(library.records.some(record => record.id === id), id);
  for (const draft of archive.additionalRecords) {
    assert.equal(draft.status, 'draft');
    const file = new URL(`../docs/sources/home-testimonials-2026-12-15/${draft.personId}.png`, import.meta.url);
    const png = readFileSync(file);
    assert.deepEqual(readFileSync(new URL(`../public${draft.media.portrait.src}`, import.meta.url)), png);
    assert.equal(png.readUInt32BE(16), draft.media.portrait.width);
    assert.equal(png.readUInt32BE(20), draft.media.portrait.height);
  }
});

test('seed preserves the 13 original attributions with six added YSV accounts, three LinkedIn stories and a video preview', () => {
  const personal = feed.records.filter(record => record.contentType !== 'event-video');
  assert.equal(originalAccounts.length, 13);
  assert.deepEqual(originalAccounts.map(record => record.personId).sort(), [...originalPeople].sort());
  assert.ok(originalAccounts.every(record => record.id === `ysv-t-${record.personId}-01` && record.contentType !== 'event-video'));
  assert.equal(personal.length, 22);
  assert.equal(feed.records.length, 23);
  assert.equal(new Set(feed.records.map(record => record.personId)).size, 23);
  assert.equal(feed.records.filter(record => record.sourcePageEventId === 'vsw27').length, 8);
  assert.equal(feed.records.filter(record => record.sourcePageEventId === 'nyvs25').length, 11);
  assert.ok(originalAccounts.every(record => record.experienceEventId === null && record.experienceDate === null));
  assert.ok(originalAccounts.every(record => record.roleAsPublished === null));
  assert.ok(originalAccounts.filter(record => record.personId !== 'dan-burstein').every(record => record.permissionRecord === null));
  assert.ok(feed.records.every(record => record.media.video === null));
  assert.ok(originalAccounts.filter(record => record.allowedPlacements.includes('home')).slice(0, 3).every(record => record.media.portrait !== null));
  const linkedInStories = feed.records.filter(record => linkedInRecordIds.includes(record.id));
  assert.deepEqual(linkedInStories.map(record => record.id).sort(), [...linkedInRecordIds].sort());
  assert.ok(linkedInStories.every(record => record.experienceEventId === 'nyvs26' && record.experienceDate === null));
  const companyPost = linkedInStories.find(record => record.id === 'ysv-t-fiercely-linkedin-nyvs26');
  assert.equal(companyPost?.displayName, 'Cindy Ball');
  assert.equal(companyPost?.personId, 'cindy-ball');
  assert.equal(companyPost?.organisationAsPublished, 'Fiercely');
});

test('YSV testimonials retain verified source words and social excerpts keep their source links', () => {
  for (const evidence of verifiedWording.records) {
    const record = feed.records.find(item => item.id === evidence.recordId);
    assert.ok(record, evidence.recordId);
    assert.equal(record.text.kind, 'excerpt');
    assert.equal(record.displayName, evidence.displayName);
    assert.equal(record.organisationAsPublished, evidence.organisationAsPublished);
    // The retained VEL story uses the full source rather than the earlier excerpt.
    const fullQuote = record.id === 'ysv-t-mo-hamzian-01';
    assert.equal(record.text.body, fullQuote ? evidence.exactOriginalSourceBody : evidence.chosenBody);
    assert.ok(evidence.exactOriginalSourceBody.includes(record.text.body), evidence.recordId);
    assert.equal(createHash('sha256').update(record.text.body).digest('hex'),
      fullQuote ? 'c3db9d0395abd12cac9b299a4002333e99a6fb277f4eb8d52599ef70fadd9079' : evidence.chosenBodySha256);
  }
  assert.equal(originalAccounts.filter(record => record.text.kind === 'excerpt').length, 13);
  assert.equal(originalAccounts.filter(record => record.text.kind === 'summary').length, 0);
  const linkedInSources = new Set<string>();
  for (const id of linkedInRecordIds) {
    const record = feed.records.find(item => item.id === id);
    assert.ok(record, id);
    assert.equal(record.text.kind, 'excerpt');
    assert.ok(record.text.body.trim().split(/\s+/).length <= 25, id);
    const source = feed.sourceCollections.find(item => item.id === record.sourcePageEventId);
    const external = record.media.external;
    assert.ok(source && external?.kind === 'social' && external.provider === 'linkedin', id);
    assert.equal(external.url, source.url);
    assert.equal(isSocialPostUrl(source.url, 'linkedin'), true);
    linkedInSources.add(source.url);
  }
  assert.equal(linkedInSources.size, 3);
  assert.equal(feed.records.filter(record => record.text.kind === 'excerpt').length, 22);
  assert.equal(feed.records.filter(record => record.text.kind === 'summary').length, 1);
});

test('the exact user-supplied Dan quote has a record-specific, evidenced budget exception', () => {
  const record = feed.records.find(item => item.id === 'ysv-t-dan-burstein-01');
  assert.ok(record);
  assert.equal(isExactUserSuppliedDanQuote(record), true);
  assert.equal(suppliedDanQuote.suppliedReferenceUrl, 'https://youngstartup.com/testimonials');
  assert.equal(suppliedDanQuote.suppliedAt, '2026-12-09');
  assert.equal(suppliedDanQuote.characterCount, 380);
  assert.equal(record.text.body.length, 380);
  assert.equal(record.text.body.trim().split(/\s+/).length, suppliedDanQuote.wordCount);
  assert.equal(record.displayName, 'Dan Burstein');
  assert.equal(record.organisationAsPublished, 'Millenium Technology');
  assert.equal(record.sourcePageEventId, suppliedDanQuote.previousRecord.sourcePageEventId);
  assert.equal(record.experienceEventId, null);
  assert.equal(record.experienceDate, null);
  assert.deepEqual(feed.records.filter(isExactUserSuppliedDanQuote).map(item => item.id), [record.id]);
  for (const change of [
    (item: Testimonial) => { item.id = 'ysv-t-stephen-mckay-01'; },
    (item: Testimonial) => { item.text.body = item.text.body.replace('numerous', 'many'); },
    (item: Testimonial) => { item.text.kind = 'summary'; },
    (item: Testimonial) => { item.reuseBasis = 'existing-ysv-publication'; },
    (item: Testimonial) => { item.permissionRecord = 'Approved for publication.'; },
  ]) {
    const changed: Testimonial = structuredClone(record);
    change(changed);
    assert.equal(isExactUserSuppliedDanQuote(changed), false);
  }
});

test('Dan has a verified official portrait and featured text stays within the 380-character limit', () => {
  const record = feed.records.find(item => item.id === 'ysv-t-dan-burstein-01');
  assert.ok(record?.media.portrait);
  assert.ok(record.featuredPriority > 0 && record.featuredPriority < 1000);
  assert.ok(record.allowedPlacements.includes('home') && record.allowedPlacements.includes('investors'));
  assert.equal(record.media.portrait.src, suppliedDanQuote.portrait.publicPath);
  assert.equal(record.media.portrait.width, suppliedDanQuote.portrait.width);
  assert.equal(record.media.portrait.height, suppliedDanQuote.portrait.height);
  assert.equal(suppliedDanQuote.portrait.sourcePageUrl, 'https://mtvlp.com/2024/12/31/daniel-burstein/');
  assert.equal(suppliedDanQuote.portrait.sourceBytesUnchanged, true);
  const portrait = readFileSync(new URL(`../public${record.media.portrait.src}`, import.meta.url));
  assert.equal(portrait.readUInt16BE(0), 0xffd8);
  assert.equal(portrait.length, suppliedDanQuote.portrait.bytes);
  assert.equal(createHash('sha256').update(portrait).digest('hex'), suppliedDanQuote.portrait.sha256);
  const featured = selectTestimonials(feed, { placement: 'home', limit: 24 });
  assert.equal(featured.length, 20);
  assert.equal(new Set(featured.map(item => item.id)).size, 20);
  assert.ok(featured.some(item => item.id === record.id));
  assert.equal(featured.at(-1)?.id, 'ysv-video-vsw26-youtube-01');
  const founderAccounts = new Set(['stephen-mckay', 'cora-leibig', 'samantha-scott', 'ross-bundy', 'dave-kirkpatrick', 'chenoa-farnsworth', 'mo-hamzian', 'sonali-vijayavargiya']);
  assert.ok(featured.slice(0, 5).every(item => founderAccounts.has(item.personId)));
  assert.ok(featured.every(item => item.text.body.length <= 380));
});

test('selection respects placement, source collection, publication state and limit', () => {
  assert.equal(selectTestimonials(feed, { placement: 'home', limit: 3 }).length, 3);
  const west = selectTestimonials(feed, { placement: 'event-overview', collection: 'vsw27', limit: 3 });
  assert.equal(west.length, 3);
  assert.ok(west.every(record => record.sourcePageEventId === 'vsw27' && record.allowedPlacements.includes('event-overview')));
  assert.equal(selectTestimonials(feed, { placement: 'partners' }).length, 0);
  assert.equal(selectTestimonials(feed, { placement: 'home', collection: 'unknown' }).length, 0);
  assert.equal(selectTestimonials(feed, { placement: 'home', limit: 0 }).length, 0);
  const unpublished = structuredClone(feed);
  unpublished.records[0].status = 'draft';
  unpublished.records[1].status = 'retired';
  assert.equal(publishedTestimonials(unpublished).length, 21);
  assert.ok(selectTestimonials(unpublished, { placement: 'home' }).every(record => !['stephen-mckay', 'scott-larson'].includes(record.personId)));
});

test('the investor carousel requires a verified investor even when another story is tagged for investors', () => {
  const mixed = structuredClone(feed);
  for (const record of mixed.records) {
    if (['cora-leibig', 'jack-liu', 'youngstartup-ventures'].includes(record.personId)) {
      record.allowedPlacements.push('investors');
      record.featuredPriority = 1;
    }
  }
  const stories = selectTestimonials(mixed, { placement: 'investors' });
  assert.deepEqual(stories.map(story => story.displayName), [
    'Dave Kirkpatrick', 'Chenoa Farnsworth', 'Mary Lincoln Campbell', 'Peter Longo',
    'Dan Burstein', 'Nicole Shimer', 'Daniel Ellis',
  ]);
  assert.ok(stories.every(story => story.media.portrait && !story.sampleProfile));
  assert.ok(selectTestimonials(mixed, { placement: 'startups' }).some(story => story.personId === 'cora-leibig'));
});

test('filters combine search, editorial audience, topic and published collection', () => {
  const index = publishedTestimonials(feed).map(record => testimonialSearchEntry(record, feed.sourceCollections));
  const filters = { query: 'BLUE CHÉNOA', audience: 'investors', theme: 'capital-connections', collection: 'vsw27' };
  const results = index.filter(entry => matchesTestimonial(entry, filters));
  assert.equal(results.length, 1);
  assert.equal(results[0].id, 'ysv-t-chenoa-farnsworth-01');
  assert.equal(index.filter(entry => matchesTestimonial(entry, { ...filters, collection: 'nyvs25' })).length, 0);
  assert.equal(index.filter(entry => matchesTestimonial(entry, { query: 'no matching person' })).length, 0);
  assert.equal(index.filter(entry => matchesTestimonial(entry, { query: '   ', audience: '', theme: '', collection: '' })).length, 23);
  assert.equal(index.filter(entry => matchesTestimonial(entry, { collection: 'nyvs25' })).length, 11);
  assert.deepEqual(index.filter(entry => matchesTestimonial(entry, { query: 'LOULOU', collection: 'nyvs26-linkedin-margaret-seeley' })).map(entry => entry.id), ['ysv-t-margaret-seeley-linkedin-nyvs26']);
});

test('malformed published content and duplicate attribution IDs fail validation', () => {
  const changes = [
    (data: any) => { data.records[0].text.body = ' '; },
    (data: any) => { data.records[0].displayName = ''; },
    (data: any) => { data.records[0].text.kind = 'invented-quote'; },
    (data: any) => { data.records[0].sourcePageEventId = 'unreviewed'; },
    (data: any) => { data.records[0].sourceCheckedAt = '2026-02-30'; },
    (data: any) => { data.records[0].experienceDate = '2027-05-18'; },
    (data: any) => { data.records[1].id = data.records[0].id; },
    (data: any) => { data.sourceCollections[0].url = 'javascript:alert(1)'; },
    (data: any) => { data.records[0].allowedPlacements = ['fake-placement']; },
    (data: any) => { data.records[0].reuseBasis = 'organiser-approved-submission'; },
  ];
  for (const change of changes) {
    const data = structuredClone(seed);
    change(data);
    assert.throws(() => validateTestimonialFeed(data), /Invalid testimonial data/);
  }
});

test('editorial hooks are optional, bounded text independent of the source quotation', () => {
  const data = structuredClone(seed);
  const originalText = structuredClone(data.records[0].text);
  delete data.records[0].hook;
  const before = JSON.stringify(data);
  assert.equal(validateTestimonialFeed(data), data);
  assert.equal(JSON.stringify(data), before);
  data.records[0].hook = 'a'.repeat(96);
  assert.equal(validateTestimonialFeed(data).records[0].hook, data.records[0].hook);
  assert.deepEqual(data.records[0].text, originalText);
});

test('editorial hooks reject blank, oversized and non-text values', () => {
  for (const invalid of [null, false, 0, [], {}, { html: '<img src=x onerror=alert(1)>' }, new String('A headline'), '', ' \n\t ', 'a'.repeat(97)]) {
    const data = structuredClone(seed);
    data.records[0].hook = invalid;
    assert.throws(() => validateTestimonialFeed(data), /hook must be nonblank text up to 96 characters/);
  }
});

test('reel fit is optional and only accepts cover or contain', () => {
  const data = structuredClone(seed);
  delete data.records[0].media.reelFit;
  const before = JSON.stringify(data);
  assert.doesNotThrow(() => validateTestimonialFeed(data));
  assert.equal(JSON.stringify(data), before);
  for (const reelFit of ['cover', 'contain']) {
    data.records[0].media.reelFit = reelFit;
    assert.equal(validateTestimonialFeed(data).records[0].media.reelFit, reelFit);
  }
  for (const invalid of [null, false, 0, [], {}, '', 'fill', 'crop', 'Cover']) {
    data.records[0].media.reelFit = invalid;
    assert.throws(() => validateTestimonialFeed(data), /reelFit must be cover or contain/);
  }
});

test('local media validation rejects third-party sources, traversal and missing captions', () => {
  for (const path of ['https://video.example/movie.mp4', '//video.example/movie.mp4', '/media/../private.mp4', '/media/%2e%2e/private.mp4', '/media/%252e%252e/private.mp4', '/media\\movie.mp4', '/media/movie.mp4?token=1']) {
    assert.equal(isLocalMediaPath(path), false, path);
  }
  assert.equal(isLocalMediaPath('/media/testimonials/stephen-mckay.mp4'), true);
  const withMedia = structuredClone(seed);
  withMedia.records[0].media = {
    portrait: { src: '/images/testimonials/stephen-mckay.webp', alt: '', width: 400, height: 400 },
    video: {
      src: '/media/testimonials/stephen-mckay.mp4', poster: null,
      captionsSrc: '/media/testimonials/stephen-mckay.en.vtt', captionLanguage: 'en', captionLabel: 'English',
      transcript: 'An approved full transcript including relevant visual information.',
    },
  };
  assert.doesNotThrow(() => validateTestimonialFeed(withMedia));
  withMedia.records[0].media.video.captionsSrc = null;
  assert.throws(() => validateTestimonialFeed(withMedia), /captions are required/);
  withMedia.records[0].media.video.captionsSrc = '/media/testimonials/stephen-mckay.en.vtt';
  withMedia.records[0].media.video.transcript = '';
  assert.throws(() => validateTestimonialFeed(withMedia), /transcript is required/);
});

// Synthetic media fixtures test the contract; none are published in the feed.
const youtube = {
  kind: 'youtube', videoId: 'Abcde_12-45', poster: '/images/testimonials/example-poster.webp',
  captionsAvailable: true, transcript: null,
};

test('only exact original LinkedIn post embeds are allowed, without redirect or compact-preview parameters', () => {
  for (const type of ['ugcPost', 'share']) {
    assert.equal(isLinkedInEmbedUrl(`https://www.linkedin.com/embed/feed/update/urn:li:${type}:7536147408645304320`), true);
  }
  for (const value of [
    null, '', 'https://example.com/embed/feed/update/urn:li:share:7536147408645304320',
    'https://www.linkedin.com.evil.example/embed/feed/update/urn:li:share:7536147408645304320',
    'https://www.linkedin.com/embed/feed/update/urn:li:activity:7536416135378812928',
    'https://www.linkedin.com/embed/feed/update/urn:li:share:7536147408645304320?collapsed=1',
    'https://www.linkedin.com/embed/feed/update/urn:li:share:7536147408645304320#fragment',
    'javascript:alert(1)', 'https://www.linkedin.com@evil.example/embed/feed/update/urn:li:share:7536147408645304320',
  ]) assert.equal(isLinkedInEmbedUrl(value), false, String(value));
});

test('text and unsupported social cards cannot open a media popup', () => {
  const record = structuredClone(originalAccounts[0]);
  record.media.external = null;
  record.media.video = null;
  assert.equal(canOpenTestimonial(record), false, 'A portrait alone must not make a text testimonial clickable.');
  record.media.external = { ...youtube, kind: 'youtube' };
  assert.equal(canOpenTestimonial(record), true);
  record.media.external = { kind: 'social', provider: 'linkedin', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7536416135378812928', previewImage: youtube.poster };
  assert.equal(canOpenTestimonial(record), false, 'A reviewed post permalink alone is not an embed.');
  record.media.external.embedUrl = 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7536147408645304320';
  assert.equal(canOpenTestimonial(record), true);
  record.media.external.provider = 'instagram';
  assert.equal(canOpenTestimonial(record), false);
});

test('the feed rejects an embed on another social provider and rejects an unreviewed embed URL shape', () => {
  const social = { kind: 'social', provider: 'linkedin', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7536416135378812928', previewImage: youtube.poster, embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7536147408645304320' };
  assert.doesNotThrow(() => validateTestimonialFeed(feedWithExternal(social)));
  assert.throws(() => validateTestimonialFeed(feedWithExternal({ ...social, embedUrl: social.url })), /verified full LinkedIn post URL/);
  assert.throws(() => validateTestimonialFeed(feedWithExternal({ ...social, provider: 'instagram', url: 'https://www.instagram.com/p/AbCd123/' })), /verified full LinkedIn post URL/);
});

function feedWithExternal(external: unknown): any {
  const data = structuredClone(seed);
  data.records[0].media.external = external;
  return data;
}

test('external media is optional and does not alter the legacy version 1 feed', () => {
  const legacy = structuredClone(seed);
  legacy.records = legacy.records.filter((record: any) => originalPeople.includes(record.personId));
  legacy.sourceCollections = legacy.sourceCollections.filter((source: any) => ['vsw27', 'nyvs25'].includes(source.id));
  const before = JSON.stringify(legacy);
  assert.equal(validateTestimonialFeed(legacy), legacy);
  assert.equal(JSON.stringify(legacy), before);
  assert.equal(validateTestimonialFeed(legacy).schemaVersion, 1);
  assert.doesNotThrow(() => validateTestimonialFeed(feedWithExternal(null)));
  assert.doesNotThrow(() => validateTestimonialFeed(feedWithExternal(youtube)));
});

test('event videos use summaries and explicit layouts without becoming personal quotes', () => {
  const data = feedWithExternal({ ...youtube, format: 'portrait' });
  data.records[0].contentType = 'event-video';
  assert.throws(() => validateTestimonialFeed(data), /event video requires a summary/);
  data.records[0].text.kind = 'summary';
  assert.doesNotThrow(() => validateTestimonialFeed(data));
  data.records[0].media.external.format = 'landscape';
  assert.doesNotThrow(() => validateTestimonialFeed(data));
  for (const format of ['square', '', null, 16]) {
    data.records[0].media.external.format = format;
    assert.throws(() => validateTestimonialFeed(data), /YouTube format/);
  }
  delete data.records[0].media.external.format;
  data.records[0].contentType = 'testimonial';
  assert.doesNotThrow(() => validateTestimonialFeed(data));
  for (const contentType of ['review', '', null]) {
    data.records[0].contentType = contentType;
    assert.throws(() => validateTestimonialFeed(data), /unsupported content type/);
  }
});

test('the supplied YouTube example retains its real publisher and verified source metadata', () => {
  const record = feed.records.find(item => item.id === 'ysv-video-vsw26-youtube-01');
  assert.ok(record);
  assert.equal(record.contentType, 'event-video');
  assert.equal(record.displayName, 'Venture Summit West 2026');
  assert.equal(record.organisationAsPublished, 'youngStartup Ventures');
  assert.deepEqual(record.sampleProfile, { name: 'Alex Morgan', company: 'Northstar AI', role: 'Founder & CEO' });
  assert.equal(record.text.kind, 'summary');
  assert.equal(record.permissionRecord, null);
  assert.deepEqual(record.allowedPlacements, ['home']);
  const external = record.media.external;
  assert.equal(external?.kind, 'youtube');
  assert.ok(external?.kind === 'youtube');
  assert.equal(external.videoId, 'PM2013qxtwI');
  assert.equal(external.format, 'portrait');
  assert.equal(external.captionsAvailable, true);
  assert.equal(external.transcript, null);
  assert.equal(feed.sourceCollections.find(item => item.id === record.sourcePageEventId)?.url, 'https://www.youtube.com/shorts/PM2013qxtwI');
  const poster = readFileSync(new URL(`../public${external.poster}`, import.meta.url));
  assert.ok(poster.length > 1000);
  assert.equal(poster.readUInt16BE(0), 0xffd8);
  const provenance = JSON.parse(readFileSync(new URL('../docs/sources/vsw26-youtube-short.json', import.meta.url), 'utf8'));
  assert.equal(provenance.thumbnailAltered, false);
  assert.equal(provenance.thumbnailBytes, poster.length);
  assert.equal(provenance.captionTracks[0].kind, 'asr');
  assert.equal(provenance.transcript, null);
});

test('illustrative sample profiles cannot be attached to actual personal testimonials', () => {
  const data = structuredClone(seed);
  const sample = data.records.find((record: any) => record.id === 'ysv-video-vsw26-youtube-01');
  assert.doesNotThrow(() => validateTestimonialFeed(data));
  sample.contentType = 'testimonial';
  assert.throws(() => validateTestimonialFeed(data), /sample profiles are allowed only on event-video previews/);
  delete sample.contentType;
  assert.throws(() => validateTestimonialFeed(data), /sample profiles are allowed only on event-video previews/);
  delete sample.sampleProfile;
  assert.doesNotThrow(() => validateTestimonialFeed(data));
});

test('sample profiles require explicit nonblank name, company and role', () => {
  for (const field of ['name', 'company', 'role']) {
    for (const invalid of [undefined, null, '', '   ']) {
      const data = structuredClone(seed);
      const sample = data.records.find((record: any) => record.id === 'ysv-video-vsw26-youtube-01');
      sample.sampleProfile[field] = invalid;
      assert.throws(() => validateTestimonialFeed(data), /sample profile .* must be nonblank text/);
    }
  }
});

test('YouTube IDs cannot supply a URL, query, path or markup', () => {
  assert.equal(isYouTubeVideoId('Abcde_12-45'), true);
  for (const invalid of [null, 12345678901, '', 'Abcde_12-4', 'Abcde_123-45', 'abcdefghij/', 'abcdefghij?', 'abcdefghij<', 'abcdefghij ', 'https://youtu.be/Abcde_12-45']) {
    assert.equal(isYouTubeVideoId(invalid), false, String(invalid));
    assert.throws(() => validateTestimonialFeed(feedWithExternal({ ...youtube, videoId: invalid })), /YouTube videoId/);
  }
});

test('published YouTube media requires stated captions or an actual transcript', () => {
  assert.doesNotThrow(() => validateTestimonialFeed(feedWithExternal({ ...youtube, captionsAvailable: false, transcript: 'Transcript supplied for this test fixture.' })));
  assert.throws(() => validateTestimonialFeed(feedWithExternal({ ...youtube, captionsAvailable: false })), /requires captions or a transcript/);
  for (const captionsAvailable of [undefined, null, 'true', 1]) {
    assert.throws(() => validateTestimonialFeed(feedWithExternal({ ...youtube, captionsAvailable })), /captionsAvailable must be explicit/);
  }
  for (const transcript of [undefined, '', '   ', false]) {
    assert.throws(() => validateTestimonialFeed(feedWithExternal({ ...youtube, transcript })), /YouTube transcript/);
  }
  const draft = feedWithExternal({ ...youtube, captionsAvailable: false });
  draft.records[0].status = 'draft';
  assert.doesNotThrow(() => validateTestimonialFeed(draft));
});

test('external previews require local image assets and reject unsupported or ambiguous media', () => {
  const social = { kind: 'social', provider: 'linkedin', url: 'https://www.linkedin.com/feed/update/urn:li:activity:1234567890/', previewImage: youtube.poster };
  for (const image of [null, '', 'https://images.example/poster.jpg', '//images.example/poster.jpg', '/images/../poster.jpg', '/images/%2e%2e/poster.jpg', '/images/poster.svg', '/images/poster.webp?x=1']) {
    assert.throws(() => validateTestimonialFeed(feedWithExternal({ ...youtube, poster: image })), /YouTube poster/);
    assert.throws(() => validateTestimonialFeed(feedWithExternal({ ...social, previewImage: image })), /social preview/);
  }
  assert.throws(() => validateTestimonialFeed(feedWithExternal({ kind: 'embed', html: '<iframe></iframe>' })), /unsupported external media kind/);
  assert.throws(() => validateTestimonialFeed(feedWithExternal({ ...social, provider: 'constructor' })), /unsupported social provider/);
  const ambiguous = feedWithExternal(youtube);
  ambiguous.records[0].media.video = {
    src: '/media/testimonials/example.mp4', poster: null,
    captionsSrc: '/media/testimonials/example.en.vtt', captionLanguage: 'en', captionLabel: 'English',
    transcript: 'Local video test transcript.',
  };
  assert.throws(() => validateTestimonialFeed(ambiguous), /choose local video or external media/);
});

test('provider permalinks preserve their exact reviewed URL and optional transcript', () => {
  const examples: [TestimonialSocialProvider, string][] = [
    ['linkedin', 'https://www.linkedin.com/posts/example_test-activity-1234567890-AbCd?utm_source=share&utm_medium=member_desktop'],
    ['linkedin', 'https://www.linkedin.com/feed/update/urn:li:activity:1234567890/'],
    ['instagram', 'https://www.instagram.com/reel/AbCd_123-xy/?igsh=example'],
    ['instagram', 'https://instagram.com/p/AbCd_123-xy/'],
    ['facebook', 'https://www.facebook.com/example/videos/1234567890/'],
    ['facebook', 'https://m.facebook.com/example/posts/pfbidSynthetic123/'],
    ['facebook', 'https://www.facebook.com/reel/1234567890/'],
    ['facebook', 'https://www.facebook.com/watch/?v=1234567890'],
    ['facebook', 'https://www.facebook.com/video.php?v=1234567890'],
    ['vimeo', 'https://vimeo.com/123456789'],
    ['vimeo', 'https://vimeo.com/123456789/abcdef0123'],
    ['vimeo', 'https://vimeo.com/channels/example/123456789'],
    ['vimeo', 'https://vimeo.com/groups/example/videos/123456789'],
    ['tiktok', 'https://www.tiktok.com/@example.user/video/1234567890123456789?is_from_webapp=1'],
  ];
  for (const [provider, url] of examples) {
    assert.equal(isSocialPostUrl(url, provider), true, url);
    const data = feedWithExternal({ kind: 'social', provider, url, previewImage: youtube.poster });
    const validated = validateTestimonialFeed(data);
    const external = validated.records[0].media.external;
    assert.equal(external?.kind, 'social');
    assert.equal(external?.kind === 'social' && external.url, url);
    data.records[0].media.external.transcript = null;
    assert.doesNotThrow(() => validateTestimonialFeed(data));
    data.records[0].media.external.transcript = 'An optional transcript for this fixture.';
    assert.doesNotThrow(() => validateTestimonialFeed(data));
    data.records[0].media.external.transcript = ' ';
    assert.throws(() => validateTestimonialFeed(data), /social transcript/);
  }
});

test('social URLs reject impersonated hosts, redirects, unsafe syntax and profile pages', () => {
  const invalid: [TestimonialSocialProvider, string][] = [
    ['linkedin', 'http://www.linkedin.com/posts/example'],
    ['linkedin', '//www.linkedin.com/posts/example'],
    ['linkedin', 'https://www.linkedin.com.evil.example/posts/example'],
    ['linkedin', 'https://evil.example/https://www.linkedin.com/posts/example'],
    ['linkedin', 'https://www.linkedin.com@evil.example/posts/example'],
    ['linkedin', 'https://attacker@www.linkedin.com/posts/example'],
    ['linkedin', 'https://www.linkedin.com:8443/posts/example'],
    ['linkedin', 'https://www.linkedin.com:443/posts/example'],
    ['linkedin', 'https://www.linkedin.com./posts/example'],
    ['linkedin', 'https://%77ww.linkedin.com/posts/example'],
    ['linkedin', 'https://www.linkedin.com\\@evil.example/posts/example'],
    ['linkedin', 'https://www.linkedin.com/posts/../posts/example'],
    ['linkedin', 'https://www.linkedin.com/posts/%2e%2e/posts/example'],
    ['linkedin', 'https://www.linkedin.com/posts/example%2fextra'],
    ['linkedin', 'https://www.linkedin.com/posts/%252e%252e'],
    ['linkedin', 'https://www.linkedin.com/posts/%00example'],
    ['linkedin', ' https://www.linkedin.com/posts/example'],
    ['linkedin', 'https://www.linkedin.com/posts/example\n'],
    ['linkedin', 'https://www.linkedin.com/in/example/'],
    ['linkedin', 'https://www.linkedin.com/redir/redirect?url=https://evil.example'],
    ['linkedin', 'https://www.instagram.com/reel/example/'],
    ['instagram', 'https://www.instagram.com/example/'],
    ['instagram', 'https://www.instagram.com/reel/example/embed/'],
    ['facebook', 'https://www.facebook.com/'],
    ['facebook', 'https://www.facebook.com/?v=1234567890'],
    ['facebook', 'https://www.facebook.com/watch/'],
    ['facebook', 'https://www.facebook.com/watch/?v=not-a-video'],
    ['facebook', 'https://www.facebook.com/l.php?u=https://evil.example'],
    ['facebook', 'https://fb.watch/shortcode/'],
    ['vimeo', 'https://vimeo.com/example'],
    ['vimeo', 'https://player.vimeo.com/video/123456789'],
    ['tiktok', 'https://www.tiktok.com/@example'],
    ['tiktok', 'https://vm.tiktok.com/shortcode/'],
    ['tiktok', 'javascript:alert(1)'],
  ];
  for (const [provider, url] of invalid) {
    assert.equal(isSocialPostUrl(url, provider), false, url);
    assert.throws(() => validateTestimonialFeed(feedWithExternal({ kind: 'social', provider, url, previewImage: youtube.poster })), /HTTPS post or video URL/);
  }
});
