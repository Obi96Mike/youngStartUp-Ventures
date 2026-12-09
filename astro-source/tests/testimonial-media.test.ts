import test from 'node:test';
import assert from 'node:assert/strict';
import { createTestimonialPlayback, getYouTubeEmbedUrl } from '../src/scripts/testimonial-media.ts';

test('a valid video ID produces only the approved privacy-enhanced YouTube embed', () => {
  const url = new URL(getYouTubeEmbedUrl('Abcde_12-45')!);
  assert.equal(url.origin, 'https://www.youtube-nocookie.com');
  assert.equal(url.pathname, '/embed/Abcde_12-45');
  assert.equal(url.username, '');
  assert.equal(url.password, '');
  assert.equal(url.hash, '');
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    autoplay: '1', playsinline: '1', rel: '0', cc_load_policy: '1',
  });
});

test('malformed IDs cannot become arbitrary URLs or add embed parameters', () => {
  for (const value of [undefined, null, 123, '', 'too-short', 'Abcde_12-45x', 'Abcde_12-45?autoplay=0', '../Abcde1234', 'https://example.com/', 'Abcde 12-45']) {
    assert.equal(getYouTubeEmbedUrl(value), null, String(value));
  }
});

test('initialization does not activate media and starting another player stops the previous one', () => {
  const playback = createTestimonialPlayback();
  const nativeVideo = {};
  const youtube = {};
  const stops: string[] = [];
  assert.equal(playback.stop(), false);
  playback.start(nativeVideo, () => stops.push('native'));
  assert.equal(stops.length, 0);
  playback.start(youtube, () => stops.push('youtube'));
  assert.deepEqual(stops, ['native']);
  playback.start(nativeVideo, () => stops.push('native-again'));
  assert.deepEqual(stops, ['native', 'youtube']);
  playback.stop();
  playback.stop();
  assert.deepEqual(stops, ['native', 'youtube', 'native-again']);
});

test('repeated activation and an unrelated close do not restart or stop the current player', () => {
  const playback = createTestimonialPlayback();
  const current = {};
  let stops = 0;
  playback.start(current, () => stops++);
  playback.start(current, () => { throw new Error('Repeated activation replaced the original cleanup.'); });
  assert.equal(playback.stop({}), false);
  assert.equal(stops, 0);
  assert.equal(playback.stop(current), true);
  assert.equal(stops, 1);
});

test('leaving an unrelated card visible does not stop playback; leaving its own card does', () => {
  const playback = createTestimonialPlayback();
  const player = {};
  let stops = 0;
  playback.start(player, () => stops++);
  playback.stopWithin(() => false);
  assert.equal(stops, 0);
  playback.stopWithin(owner => owner === player);
  assert.equal(stops, 1);
});

test('a delayed pause from the previous native player cannot release its replacement', () => {
  const playback = createTestimonialPlayback();
  const previous = {};
  const current = {};
  let stops = 0;
  playback.start(previous, () => playback.release(previous));
  playback.start(current, () => stops++);
  playback.release(previous);
  assert.equal(playback.stop(current), true);
  assert.equal(stops, 1);
});
