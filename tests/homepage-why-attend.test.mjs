import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };

const benefits = pages['/'].body.match(/<section\b[^>]*id="why-attend"[^>]*>([\s\S]*?)<\/section>/)?.[1];

test('summit benefits lead with startups and expose each audience without scripting', () => {
  const heading = benefits.match(/<h2\b[^>]*>(.*?)<\/h2>/)?.[1];
  assert.equal(heading?.replace(/<[^>]+>/g, ''), 'How We Help You Meet the Right People');
  assert.match(benefits, /aria-controls="why-startups" aria-pressed="true"/);
  for (const role of ['startups', 'investors', 'partners']) {
    const panel = benefits.match(new RegExp('<div[^>]*id="why-' + role + '"[^>]*>'))?.[0];
    assert.ok(panel && !panel.includes('hidden'));
    const goals = [...benefits.matchAll(new RegExp('<details name="goals-' + role + '"[^>]*>', 'g'))];
    assert.ok(goals.length);
    assert.deepEqual(goals.filter(([tag]) => tag.includes(' open')), [goals[0]]);
  }
  assert.match(benefits, /Gold and Platinum passes/);
  assert.match(benefits, /acceptance and availability/);
  assert.doesNotMatch(benefits, /Apply to Exhibit/i);
});

test('each summit goal has a matching photo and a working destination', () => {
  const goals = [...benefits.matchAll(/<details\b[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/details>/g)];
  for (const id of ['innovative-technologies', 'meetings', 'exclusive-networking', 'insightful-content']) {
    assert.ok(goals.some(match => match[1] === id), id);
  }
  for (const [, id, content] of goals) {
    assert.ok(benefits.includes('data-goal="' + id + '"'), id);
    const href = content.match(/<a\b[^>]*href="([^"]+)"/)?.[1];
    assert.ok(href, id);
    const [path, target] = href.split('#');
    assert.equal(pages[path]?.status, 200, href);
    if (target) assert.ok(pages[path].body.includes('id="' + target + '"'), href);
  }
});
