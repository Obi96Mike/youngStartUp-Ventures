import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createTestimonialPlayback,
  createTestimonialStorySession,
  getTestimonialStoryNavigation,
  getYouTubeEmbedUrl,
} from '../src/scripts/testimonial-media.ts';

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

type Story = { id: string };
type Reel = { id: string };

function storyHarness(blockedId?: string) {
  const events: string[] = [];
  const open = new Set<Story>();
  const playing = new Set<Story>();
  const focused: Reel[] = [];
  const session = createTestimonialStorySession<Story, Reel>({
    show(story) {
      if (story.id === blockedId) return false;
      events.push(`show:${story.id}`);
      open.add(story);
      return true;
    },
    close(story) {
      events.push(`close:${story.id}`);
      open.delete(story);
    },
    start(story) {
      assert.equal(playing.size, 0, 'Only the selected story may play.');
      events.push(`play:${story.id}`);
      playing.add(story);
    },
    stop(story) {
      events.push(`stop:${story.id}`);
      playing.delete(story);
    },
    restoreFocus(reel) { focused.push(reel); },
  });
  return { session, events, open, playing, focused };
}

test('story navigation skips filtered stories and never wraps at either end', () => {
  const visibleIds = ['first', 'third', 'fourth'];
  assert.deepEqual(getTestimonialStoryNavigation(visibleIds, 'first'), { previous: null, next: 'third' });
  assert.deepEqual(getTestimonialStoryNavigation(visibleIds, 'third'), { previous: 'first', next: 'fourth' });
  assert.deepEqual(getTestimonialStoryNavigation(visibleIds, 'fourth'), { previous: 'third', next: null });
  assert.deepEqual(getTestimonialStoryNavigation(visibleIds, 'filtered-out'), { previous: null, next: null });
  assert.deepEqual(getTestimonialStoryNavigation(['only'], 'only'), { previous: null, next: null });
});

test('next story gets modal focus before the previous closes; final close returns to the original reel', () => {
  const h = storyHarness();
  const first = { id: 'youtube' };
  const second = { id: 'native' };
  const reel = { id: 'original-reel' };
  assert.equal(h.session.open(first, reel), true);
  assert.equal(h.session.navigate(second), true);
  assert.equal(h.session.current, second);
  assert.deepEqual([...h.open], [second]);
  assert.deepEqual([...h.playing], [second]);
  assert.equal(h.focused.length, 0, 'Navigation must not send focus back to the rail.');
  assert.deepEqual(h.events, ['show:youtube', 'play:youtube', 'show:native', 'stop:youtube', 'close:youtube', 'play:native']);
  h.session.close();
  assert.equal(h.open.size, 0);
  assert.equal(h.playing.size, 0);
  assert.deepEqual(h.focused, [reel]);
});

test('a delayed native close event from an earlier dialog cannot stop the selected story', () => {
  const h = storyHarness();
  const first = { id: 'first' };
  const second = { id: 'second' };
  const reel = { id: 'reel' };
  h.session.open(first, reel);
  h.session.navigate(second);
  h.session.didClose(first);
  assert.equal(h.session.current, second);
  assert.equal(h.playing.has(second), true);
  assert.equal(h.focused.length, 0);
  h.open.delete(second); // The browser has already closed the selected dialog.
  h.session.didClose(second);
  h.session.didClose(second);
  assert.equal(h.session.current, undefined);
  assert.equal(h.playing.size, 0);
  assert.deepEqual(h.focused, [reel]);
});

test('document suspension stops playback while retaining the dialog for explicit resume', () => {
  const h = storyHarness();
  const story = { id: 'youtube' };
  h.session.open(story, { id: 'reel' });
  h.session.suspend();
  assert.equal(h.session.current, story);
  assert.equal(h.open.has(story), true);
  assert.equal(h.playing.size, 0);
  assert.equal(h.focused.length, 0);
  h.session.close(false);
  assert.equal(h.session.current, undefined);
  assert.equal(h.open.size, 0);
  assert.equal(h.focused.length, 0, 'Page swaps must not explicitly restore rail focus.');
});

test('a dialog that cannot open leaves the previous story and fallback activation intact', () => {
  const h = storyHarness('unavailable');
  const unavailable = { id: 'unavailable' };
  assert.equal(h.session.open(unavailable, { id: 'fallback-link' }), false);
  assert.equal(h.session.current, undefined);
  assert.equal(h.events.length, 0);
  const current = { id: 'current' };
  const reel = { id: 'original-reel' };
  h.session.open(current, reel);
  assert.equal(h.session.navigate(unavailable), false);
  assert.equal(h.session.current, current);
  assert.equal(h.playing.has(current), true);
  h.session.close();
  assert.deepEqual(h.focused, [reel]);
});

test('reopening a new reel establishes a new return target and does not replay a currently open story', () => {
  const h = storyHarness();
  const story = { id: 'story' };
  const original = { id: 'original' };
  h.session.open(story, original);
  h.session.open(story, { id: 'ignored-duplicate' });
  assert.equal(h.events.filter(event => event.startsWith('play:')).length, 1);
  h.session.close();
  const nextReel = { id: 'next-reel' };
  h.session.open(story, nextReel);
  h.session.close();
  assert.deepEqual(h.focused, [original, nextReel]);
});
