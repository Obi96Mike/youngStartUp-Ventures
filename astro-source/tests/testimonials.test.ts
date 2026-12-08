import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  isLocalMediaPath, matchesTestimonial, publishedTestimonials, selectTestimonials,
  testimonialSearchEntry, validateTestimonialFeed,
} from '../src/lib/testimonials.ts';

const seed = JSON.parse(readFileSync(new URL('../src/data/testimonials.json', import.meta.url), 'utf8'));
const feed = validateTestimonialFeed(seed);

test('seed preserves 13 distinct published attributions without inventing an experience edition', () => {
  assert.equal(feed.records.length, 13);
  assert.equal(new Set(feed.records.map(record => record.personId)).size, 13);
  assert.equal(feed.records.filter(record => record.sourcePageEventId === 'vsw27').length, 9);
  assert.equal(feed.records.filter(record => record.sourcePageEventId === 'nyvs25').length, 4);
  assert.ok(feed.records.every(record => record.experienceEventId === null && record.experienceDate === null));
  assert.ok(feed.records.every(record => record.roleAsPublished === null && record.permissionRecord === null));
  assert.ok(feed.records.every(record => record.media.video === null));
  assert.ok(selectTestimonials(feed, { placement: 'home', limit: 3 }).every(record => record.media.portrait !== null));
});

test('quoted source text remains within the curated word allowance per source', () => {
  for (const source of feed.sourceCollections) {
    const words = feed.records.filter(record => record.sourcePageEventId === source.id && record.text.kind === 'excerpt')
      .flatMap(record => record.text.body.trim().split(/\s+/));
    assert.ok(words.length <= 25, `${source.id} has ${words.length} verbatim words`);
  }
  assert.equal(feed.records.filter(record => record.text.kind === 'excerpt').length, 6);
  assert.equal(feed.records.filter(record => record.text.kind === 'summary').length, 7);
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
  assert.equal(publishedTestimonials(unpublished).length, 11);
  assert.ok(selectTestimonials(unpublished, { placement: 'home' }).every(record => !['stephen-mckay', 'scott-larson'].includes(record.personId)));
});

test('filters combine search, editorial audience, topic and published collection', () => {
  const index = publishedTestimonials(feed).map(record => testimonialSearchEntry(record, feed.sourceCollections));
  const filters = { query: 'BLUE CHÉNOA', audience: 'investors', theme: 'capital-connections', collection: 'vsw27' };
  const results = index.filter(entry => matchesTestimonial(entry, filters));
  assert.equal(results.length, 1);
  assert.equal(results[0].id, 'ysv-t-chenoa-farnsworth-01');
  assert.equal(index.filter(entry => matchesTestimonial(entry, { ...filters, collection: 'nyvs25' })).length, 0);
  assert.equal(index.filter(entry => matchesTestimonial(entry, { query: 'no matching person' })).length, 0);
  assert.equal(index.filter(entry => matchesTestimonial(entry, { query: '   ', audience: '', theme: '', collection: '' })).length, 13);
  assert.equal(index.filter(entry => matchesTestimonial(entry, { collection: 'nyvs25' })).length, 4);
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
