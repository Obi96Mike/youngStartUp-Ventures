import test from 'node:test';
import assert from 'node:assert/strict';
import { getCarouselState, getCarouselTarget, type CarouselGeometry } from '../src/scripts/testimonial-carousel.ts';

const row: CarouselGeometry = {
  scrollLeft: 0,
  width: 700,
  scrollWidth: 1580,
  cards: [0, 320, 640, 960, 1280].map(start => ({ start, end: start + 300 })),
};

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
