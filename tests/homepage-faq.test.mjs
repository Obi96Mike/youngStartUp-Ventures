import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };
import pricing from '../astro-source/src/data/vsw27-presentation.json' with { type: 'json' };

const block = pages['/'].body.match(/<section\b[^>]*id="questions"[^>]*>[\s\S]*?<\/section>/)?.[0];
const questions = [...block.matchAll(/<details\b([^>]*)>([\s\S]*?)<\/details>/g)];

test('the four homepage answers work without scripts and lead with investor access', () => {
  assert.equal(questions.length, 4);
  for (const [, tag, content] of questions) {
    assert.match(tag, /name="home-questions"/);
    assert.match(content, /<summary\b.*\?[\s\S]*?<\/summary>[\s\S]*?<p\b.+<\/p>[\s\S]*?<a\b/);
  }
  assert.deepEqual(questions.filter(([, tag]) => tag.includes(' open')), [questions[0]]);
  assert.match(questions[0][2], /without pitching/);
  assert.match(questions[0][2], /Gold and Platinum.*request.*accept/);
  assert.match(questions[1][2], /12–18 months/);
  assert.match(questions[3][2], /stage, traction, market opportunity/);
});

test('homepage pitch prices follow the available West packages', () => {
  const fees = questions[2][2];
  const available = pricing.packages.filter(pkg => pkg.remainingPlaces === null || pkg.remainingPlaces > 0);
  if (!available.length) return assert.match(fees, /slots .* filled/);
  assert.match(fees, /free to apply.*If selected/);
  for (const pkg of pricing.packages) {
    const label = '$' + pkg.price.toLocaleString('en-US') + ' for ' + pkg.title;
    assert.equal(fees.includes(label), available.includes(pkg), label);
  }
});

test('the homepage FAQ keeps only the four answer actions and their working destinations', () => {
  const links = [...block.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(match => match[1]);
  assert.equal(links.length, 4);
  assert.doesNotMatch(block, /Explore All FAQs|Contact the Team/);
  for (const href of links) {
    const [path, anchor] = href.split('#');
    assert.equal(pages[path]?.status, 200, path);
    if (anchor) assert.ok(pages[path].body.includes('id="' + anchor + '"'), href);
  }
});
