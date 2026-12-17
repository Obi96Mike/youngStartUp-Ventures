import test from 'node:test';
import assert from 'node:assert/strict';
import { getSummit, localEventDate } from '../src/data/site.ts';
import { activeRegistrationStage, registrationCategories } from '../src/data/registration-pricing.ts';

// Commercial-content regression fixtures preserve the distinct audience prices
// verified in the official rendered registration pages on 10 December 2026.
test('audience selection retains the nine verified ticket and package prices', () => {
  const pricesByCategory = Object.fromEntries(registrationCategories.map(category => [
    category.id,
    category.passes.map(pass => [pass.id, pass.price, pass.fullPrice]),
  ]));
  assert.deepEqual(pricesByCategory, {
    startups: [['silver', 397, 797], ['gold', 497, 897], ['platinum', 1297, 1697]],
    investors: [['silver', 497, 897], ['gold', 597, 997], ['platinum', 1397, 1797]],
    general: [['silver', 597, 997], ['gold', 697, 1097], ['platinum', 1897, 2297]],
  });
});

test('Platinum remains a three-person package without changing individual passes', () => {
  for (const category of registrationCategories) {
    assert.deepEqual(category.passes.map(pass => pass.attendees), [1, 1, 3]);
    assert.deepEqual(category.passes.map(pass => pass.unit), ['per ticket', 'per ticket', 'per package']);
    const [silver, gold, platinum] = category.passes;
    assert.ok(silver.benefits.every(benefit => gold.benefits.includes(benefit)));
    assert.ok(gold.benefits.every(benefit => platinum.benefits.includes(benefit)));
    assert.deepEqual(category.passes.filter(pass => pass.featured).map(pass => pass.id), ['gold']);
  }
});

test('each audience hands off to its verified official category without fabricated cart parameters', () => {
  for (const category of registrationCategories) {
    const checkout = new URL(category.checkoutUrl);
    assert.equal(checkout.origin, 'https://www.youngstartup.com');
    assert.equal(checkout.pathname, `/events/vsw27/registration/${category.id}`);
    assert.equal(checkout.search, '');
    assert.equal(checkout.hash, '');
    assert.equal(category.sourceUrl, category.checkoutUrl);
  }
});

test('West deadlines run through the final Pacific day and stop highlighting after the summit', () => {
  const event = getSummit('vsw27')!;
  const stageAt = (utc: string) => activeRegistrationStage(localEventDate(event, new Date(utc)), event.endDate)?.id;
  assert.equal(stageAt('2027-03-26T06:59:59Z'), 'super-early-bird');
  assert.equal(stageAt('2027-03-26T07:00:00Z'), 'early-bird');
  assert.equal(stageAt('2027-04-16T06:59:59Z'), 'early-bird');
  assert.equal(stageAt('2027-04-16T07:00:00Z'), 'final-savings');
  assert.equal(stageAt('2027-05-07T06:59:59Z'), 'final-savings');
  assert.equal(stageAt('2027-05-07T07:00:00Z'), 'full-price');
  assert.equal(stageAt('2027-05-20T07:00:00Z'), undefined);
});
