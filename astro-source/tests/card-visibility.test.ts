import assert from 'node:assert/strict';
import test from 'node:test';
import { dominantCardIndex } from '../src/scripts/card-visibility.ts';

test('disregards the sticky header and follows the larger visible portion in both directions', () => {
  const cards = [{top: 0, bottom: 425}, {top: 426, bottom: 980}];
  assert.equal(dominantCardIndex(cards, 0, 800, 1), 0);
  assert.equal(dominantCardIndex(cards, 104, 800, 0), 1);
  assert.equal(dominantCardIndex(cards, 104, 674, 1), 0);
});

test('chooses the most visible card even if a shorter neighbor is entirely visible', () => {
  const cards = [{top: -40, bottom: 500}, {top: 501, bottom: 830}];
  assert.equal(dominantCardIndex(cards, 80, 900), 0);
  assert.equal(dominantCardIndex(cards, 1000, 1500), -1);
});

test('prefers the center on tall screens and retains the tapped card in a tied row', () => {
  const rows = [{top: 0, bottom: 300}, {top: 301, bottom: 601}, {top: 602, bottom: 902}];
  assert.equal(dominantCardIndex(rows, 0, 902), 1);
  assert.equal(dominantCardIndex([rows[0], rows[0]], 0, 800, 1), 1);
  assert.equal(dominantCardIndex([rows[0], rows[0]], 0, 800), 0);
});
