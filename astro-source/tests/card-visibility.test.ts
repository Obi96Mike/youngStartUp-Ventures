import assert from 'node:assert/strict';
import test from 'node:test';
import { dominantCardIndex } from '../src/scripts/card-visibility.ts';

function card(top: number, bottom: number, left = 0) {
  return { top, bottom, left, right: left + 300 };
}

test('disregards the sticky header and follows the middle of the reading area in both directions', () => {
  const cards = [card(0, 425), card(426, 980)];
  assert.equal(dominantCardIndex(cards, 0, 800, 150), 0);
  assert.equal(dominantCardIndex(cards, 104, 800, 150), 1);
  assert.equal(dominantCardIndex(cards, 104, 674, 150), 0);
});

test('leaves cards neutral above and below the reading area', () => {
  const cards = [card(-40, 500), card(501, 830)];
  assert.equal(dominantCardIndex(cards, 80, 900, 150), 0);
  assert.equal(dominantCardIndex(cards, 1000, 1500, 150), -1);
  assert.equal(dominantCardIndex([card(460, 970)], 66, 844, 150), -1);
});

test('prefers the center on tall screens and follows the pointer column in a tied row', () => {
  const rows = [card(0, 300), card(301, 601), card(602, 902)];
  assert.equal(dominantCardIndex(rows, 0, 902, 150), 1);
  const across = [0, 301, 602, 903].map(left => card(0, 480, left));
  assert.equal(dominantCardIndex(across, 0, 800, 601.5), 1);
  assert.equal(dominantCardIndex(across, 0, 800, 1150), 3);
  assert.equal(dominantCardIndex(across, 0, 800, 200), 0);
});

test('a short centered card gets its turn even with a taller neighbor and a divider', () => {
  const cards = [card(107, 471), card(472, 903)];
  assert.equal(dominantCardIndex(cards, 66, 844, 150), 0);
  assert.equal(dominantCardIndex(cards, 66, 877, 150), 0);
  assert.equal(dominantCardIndex(cards, 66, 879, 150), 1);
});
