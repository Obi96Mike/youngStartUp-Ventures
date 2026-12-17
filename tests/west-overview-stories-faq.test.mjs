import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };

const west = pages['/events/vsw27/'].body;
const stories = west.match(/<section id="testimonials"[^>]*>.*?<\/section>/s)?.[0];
const faq = west.match(/<section\b[^>]*id="questions"[^>]*>.*?<\/section>/s)?.[0];

test('West overview uses the homepage deck with the existing eight stories in order', () => {
  assert.match(west, /id="who-attends" data-quote-only data-next="faq"/);
  assert.match(stories, /data-community-deck data-pause-on-hover/);
  assert.doesNotMatch(stories, /<h2|Explore all testimonials|data-testimonial-carousel/i);
  assert.match(stories, /Stories advance every 5 seconds/);
  assert.match(stories, /data-deck-rotation/);
  assert.match(stories, /aria-label="Previous story"/);
  assert.match(stories, /aria-label="Next story"/);
  assert.deepEqual([...stories.matchAll(/data-carousel-name="([^"]+)"/g)].map(([,name]) => name), [
    'Stephen McKay', 'Cora Leibig', 'Ross Bundy', 'Samantha Scott',
    'Dave Kirkpatrick', 'Chenoa Farnsworth', 'Mo Hamzian', 'Sonali Vijayavargiya',
  ]);
  assert.equal(stories.match(/data-testimonial-copy/g)?.length, 8);
  assert.equal(stories.match(/<img src="\/images\/testimonials\//g)?.length, 8);
});

test('West keeps all eleven event answers and existing links in the homepage FAQ layout', () => {
  assert.ok(west.indexOf(faq) > west.indexOf(stories));
  assert.match(faq, /class="brand-faq"/);
  assert.match(faq, /class="summit-peaks"/);
  assert.match(faq, /Frequently Asked <span[^>]*>Questions/);
  const questions = [...faq.matchAll(/<details\b([^>]*)>(.*?)<\/details>/gs)];
  assert.equal(questions.length, 11);
  assert.deepEqual(questions.filter(([,tag]) => tag.includes(' open')), [questions[0]]);
  for (const [,tag,answer] of questions) {
    assert.match(tag, /name="west-questions"/);
    assert.match(answer, /class="toggle"/);
    assert.match(answer, /class="answer".*?<p\b[^>]*>[^<]+<\/p>/s);
  }
  assert.match(questions[0][2], /Who Can Attend Venture Summit West/);
  assert.match(questions[9][2], /Computer History Museum/);
  assert.match(questions[10][2], /Gold and Platinum/);
  assert.equal(faq.match(/<a\b/g)?.length, 10);
  assert.match(faq, /href="\/events\/vsw27\/faq\/"/);
  assert.match(faq, /href="\/events\/vsw27\/venue\/#hotel-blocks"/);
});
