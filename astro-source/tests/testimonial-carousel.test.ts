import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createCarouselRotation,
  getCarouselAutomaticTarget,
  getCarouselState,
  getCarouselTarget,
  getTestimonialDriftDistance,
  isHorizontalCarouselWheel,
  TESTIMONIAL_ROTATION_DELAY,
  type CarouselGeometry,
} from '../src/scripts/testimonial-carousel.ts';

const row: CarouselGeometry = {
  scrollLeft: 0,
  width: 700,
  scrollWidth: 1580,
  cards: [0, 320, 640, 960, 1280].map(start => ({ start, end: start + 300 })),
};

test('ordinary vertical page scrolling does not suspend continuous testimonials', () => {
  assert.equal(isHorizontalCarouselWheel({ deltaX: 0, deltaY: 80, shiftKey: false }), false);
  assert.equal(isHorizontalCarouselWheel({ deltaX: 2, deltaY: 80, shiftKey: false }), false);
  assert.equal(isHorizontalCarouselWheel({ deltaX: 80, deltaY: 2, shiftKey: false }), true);
  assert.equal(isHorizontalCarouselWheel({ deltaX: 0, deltaY: 80, shiftKey: true }), true);
});

test('automatic drift covers the same distance at normal and sparse foreground frame rates', () => {
  for (const interval of [1000 / 60, 100, 500, 1000]) {
    const frames = Math.round(10_000 / interval);
    let distance = 0;
    for (let frame = 1; frame <= frames; frame++) {
      distance += getTestimonialDriftDistance((frame - 1) * interval, frame * interval);
    }
    assert.ok(Math.abs(distance - 500) < .00001, `${interval}ms frames should move 500px in 10 seconds, got ${distance}.`);
  }
});

test('new or resumed drift does not catch up from a pause and a long stall stays bounded', () => {
  assert.equal(getTestimonialDriftDistance(undefined, 60_000), 0);
  assert.equal(getTestimonialDriftDistance(1000, 1000), 0);
  assert.equal(getTestimonialDriftDistance(1000, 900), 0);
  assert.equal(getTestimonialDriftDistance(1000, 61_000), 50);
});

test('a wide viewport reports all visible cards, including its partially visible next card', () => {
  const state = getCarouselState(row);
  assert.deepEqual(state.visible, [0, 1, 2]);
  assert.equal(state.atStart, true);
  assert.equal(state.atEnd, false);
  assert.equal(getCarouselTarget(row, 1), 320);
});

test('navigation follows real card widths and gaps after a native partial scroll', () => {
  const variable: CarouselGeometry = {
    scrollLeft: 310,
    width: 360,
    scrollWidth: 1180,
    cards: [{ start: 0, end: 220 }, { start: 240, end: 540 }, { start: 560, end: 900 }, { start: 920, end: 1180 }],
  };
  assert.deepEqual(getCarouselState(variable).visible, [1, 2]);
  assert.equal(getCarouselTarget(variable, -1), 240);
  assert.equal(getCarouselTarget(variable, 1), 560);
});

test('the last navigation clamps to the physical end without wrapping or hiding earlier visible cards', () => {
  assert.equal(getCarouselTarget({ ...row, scrollLeft: 640 }, 1), 880);
  const end = { ...row, scrollLeft: 880 };
  assert.deepEqual(getCarouselState(end).visible, [2, 3, 4]);
  assert.equal(getCarouselState(end).atEnd, true);
  assert.equal(getCarouselTarget(end, 1), 880);
  assert.equal(getCarouselTarget(end, -1), 640);
  assert.equal(getCarouselTarget(row, -1), 0);
});

test('resizing uses the new scroll bounds and disables navigation when every card fits', () => {
  const resized = getCarouselState({ ...row, scrollLeft: 880, width: 1000 });
  assert.equal(resized.left, 580);
  assert.equal(resized.atEnd, true);
  assert.deepEqual(resized.visible, [1, 2, 3, 4]);
  const allFit = { ...row, width: 1600, scrollWidth: 1600 };
  assert.equal(getCarouselState(allFit).atStart, true);
  assert.equal(getCarouselState(allFit).atEnd, true);
  assert.deepEqual(getCarouselState(allFit).visible, [0, 1, 2, 3, 4]);
  assert.equal(getCarouselTarget(allFit, 1), 0);
});

test('card alignment retains the initial inset instead of accumulating padding', () => {
  const padded: CarouselGeometry = {
    scrollLeft: 0,
    width: 400,
    scrollWidth: 980,
    cards: [{ start: 16, end: 316 }, { start: 340, end: 640 }, { start: 664, end: 964 }],
  };
  assert.equal(getCarouselTarget(padded, 1), 324);
  assert.equal(getCarouselTarget({ ...padded, scrollLeft: 324 }, 1), 580);
});

test('only fully outside cards lose visibility and fractional edge offsets do not enable dead-end buttons', () => {
  const tinyOverlap = getCarouselState({ ...row, scrollLeft: 299.75 });
  assert.ok(tinyOverlap.visible.includes(0));
  assert.ok(!getCarouselState({ ...row, scrollLeft: 300 }).visible.includes(0));
  assert.equal(getCarouselState({ ...row, scrollLeft: -4 }).atStart, true);
  assert.equal(getCarouselState({ ...row, scrollLeft: 879.5 }).atEnd, true);
  assert.deepEqual(getCarouselState({ ...row, width: 0 }).visible, []);
});

function fakeClock() {
  let now = 0;
  let nextId = 0;
  const jobs = new Map<number, { at: number; callback: () => void }>();
  const callbacks: Array<() => void> = [];
  return {
    callbacks,
    get pending() { return jobs.size; },
    schedule(callback: () => void, delay: number) {
      const id = ++nextId;
      jobs.set(id, { at: now + delay, callback });
      callbacks.push(callback);
      return () => { jobs.delete(id); };
    },
    advance(milliseconds: number) {
      const end = now + milliseconds;
      while (true) {
        const next = [...jobs].sort((a, b) => a[1].at - b[1].at)[0];
        if (!next || next[1].at > end) break;
        const [id, job] = next;
        now = job.at;
        jobs.delete(id);
        job.callback();
      }
      now = end;
    },
  };
}

test('automatic rotation advances one actual card and loops only after the end of a long row', () => {
  const longRow: CarouselGeometry = {
    ...row,
    scrollWidth: 6380,
    cards: Array.from({ length: 20 }, (_, index) => ({ start: index * 320, end: index * 320 + 300 })),
  };
  assert.equal(getCarouselAutomaticTarget(longRow), 320);
  assert.equal(getCarouselAutomaticTarget({ ...longRow, scrollLeft: 5440 }), 5680);
  const end = { ...longRow, scrollLeft: 5680 };
  assert.equal(getCarouselAutomaticTarget(end), 0);
  assert.equal(getCarouselTarget(end, 1), 5680, 'Manual Next must remain at the end.');
  assert.equal(getCarouselAutomaticTarget({ ...row, width: 1600, scrollWidth: 1600 }), 0);
});

test('homepage stories get five full seconds after entering view and after manual navigation', () => {
  const clock = fakeClock();
  let index = 0;
  const rotation = createCarouselRotation(() => index++, clock.schedule);
  rotation.setBlocked('offscreen', true);
  clock.advance(30_000);
  assert.equal(index, 0);
  rotation.setBlocked('offscreen', false);
  clock.advance(4_999);
  assert.equal(index, 0);
  clock.advance(1);
  assert.equal(index, 1);
  clock.advance(4_000);
  rotation.restart();
  clock.advance(4_999);
  assert.equal(index, 1);
  clock.advance(1);
  assert.equal(index, 2);
  clock.advance(5_000);
  assert.equal(index, 3);
  rotation.dispose();
});

test('automatic rotation waits a full reading interval and keeps only one future timer', () => {
  const clock = fakeClock();
  let advances = 0;
  createCarouselRotation(() => advances++, clock.schedule);
  assert.equal(clock.pending, 1);
  clock.advance(TESTIMONIAL_ROTATION_DELAY - 1);
  assert.equal(advances, 0);
  clock.advance(1);
  assert.equal(advances, 1);
  assert.equal(clock.pending, 1);
  clock.advance(TESTIMONIAL_ROTATION_DELAY);
  assert.equal(advances, 2);
  assert.equal(clock.pending, 1);
});

test('reading, gestures, reduced motion and visibility blockers each restart a full interval', () => {
  for (const reason of ['hover', 'focus', 'pointer', 'motion', 'media', 'document', 'offscreen', 'dialog']) {
    const clock = fakeClock();
    let advances = 0;
    const rotation = createCarouselRotation(() => advances++, clock.schedule);
    clock.advance(4000);
    rotation.setBlocked(reason, true);
    assert.equal(clock.pending, 0, reason);
    clock.advance(TESTIMONIAL_ROTATION_DELAY * 5);
    assert.equal(advances, 0, reason);
    rotation.setBlocked(reason, false);
    clock.advance(TESTIMONIAL_ROTATION_DELAY - 1);
    assert.equal(advances, 0, reason);
    clock.advance(1);
    assert.equal(advances, 1, reason);
    rotation.dispose();
  }
});

test('clearing one blocker cannot resume rotation while another still applies', () => {
  const clock = fakeClock();
  let advances = 0;
  const rotation = createCarouselRotation(() => advances++, clock.schedule);
  rotation.setBlocked('hover', true);
  rotation.setBlocked('dialog', true);
  rotation.setBlocked('hover', false);
  clock.advance(TESTIMONIAL_ROTATION_DELAY * 2);
  assert.equal(advances, 0);
  assert.equal(clock.pending, 0);
  rotation.setBlocked('dialog', false);
  clock.advance(TESTIMONIAL_ROTATION_DELAY);
  assert.equal(advances, 1);
});

test('focus or manual pauses stay paused through pointer exit, visibility changes, and resize until Play', () => {
  const clock = fakeClock();
  let advances = 0;
  const rotation = createCarouselRotation(() => advances++, clock.schedule);
  rotation.setEnabled(false);
  rotation.setBlocked('hover', true);
  rotation.setBlocked('document', true);
  rotation.setBlocked('hover', false);
  rotation.setBlocked('document', false);
  rotation.restart();
  clock.advance(TESTIMONIAL_ROTATION_DELAY * 3);
  assert.equal(rotation.enabled, false);
  assert.equal(advances, 0);
  assert.equal(clock.pending, 0);
  rotation.setEnabled(true);
  clock.advance(TESTIMONIAL_ROTATION_DELAY);
  assert.equal(advances, 1);
});

test('reduced-motion or missing-toggle initialization stays manual until explicitly enabled', () => {
  const clock = fakeClock();
  let advances = 0;
  const rotation = createCarouselRotation(() => advances++, clock.schedule, false);
  clock.advance(TESTIMONIAL_ROTATION_DELAY * 2);
  assert.equal(advances, 0);
  assert.equal(clock.pending, 0);
  assert.equal(getCarouselTarget(row, 1), 320, 'Manual navigation remains available.');
  rotation.setEnabled(true);
  clock.advance(TESTIMONIAL_ROTATION_DELAY);
  assert.equal(advances, 1);
});

test('resize restarts reading time and cancellation makes stale timer callbacks harmless', () => {
  const clock = fakeClock();
  let advances = 0;
  const rotation = createCarouselRotation(() => advances++, clock.schedule);
  clock.advance(TESTIMONIAL_ROTATION_DELAY - 1000);
  const stale = clock.callbacks[0]!;
  rotation.restart();
  stale();
  assert.equal(advances, 0);
  assert.equal(clock.pending, 1);
  clock.advance(TESTIMONIAL_ROTATION_DELAY - 1);
  assert.equal(advances, 0);
  clock.advance(1);
  assert.equal(advances, 1);
  rotation.dispose();
  clock.callbacks.at(-1)!();
  rotation.setEnabled(true);
  rotation.setBlocked('hover', false);
  rotation.restart();
  clock.advance(TESTIMONIAL_ROTATION_DELAY * 2);
  assert.equal(advances, 1);
  assert.equal(clock.pending, 0);
});
