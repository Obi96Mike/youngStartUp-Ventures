import test from 'node:test';
import assert from 'node:assert/strict';
import { getFeaturedSummit, isUpcoming, localEventDate, summits } from '../src/data/site.ts';
const west = summits.find(e => e.id === 'vsw27')!;
test('Pacific event remains current through its final local calendar day', () => {
  const now = new Date('2027-05-20T06:59:59Z');
  assert.equal(localEventDate(west,now),'2027-05-19');
  assert.equal(isUpcoming(west,now),true);
  assert.equal(getFeaturedSummit(now)?.id,'vsw27');
});
test('event expires at local midnight without a server restart', () => {
  const now = new Date('2027-05-20T07:00:00Z');
  assert.equal(isUpcoming(west,now),false);
  assert.equal(getFeaturedSummit(now),undefined);
});
test('cancelled and postponed events cannot be promoted', () => {
  const now = new Date('2026-12-07T12:00:00Z');
  assert.equal(isUpcoming({...west,status:'cancelled'},now),false);
  assert.equal(isUpcoming({...west,status:'postponed'},now),false);
});
test('historical edition remains closed and upcoming selection is explicit', () => {
  const now = new Date('2026-12-07T12:00:00Z');
  assert.equal(isUpcoming(summits.find(e=>e.id==='nyvs26')!,now),false);
  assert.equal(getFeaturedSummit(now)?.id,'vsw27');
});
