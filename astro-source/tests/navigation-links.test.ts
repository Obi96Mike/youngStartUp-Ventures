import test from 'node:test';
import assert from 'node:assert/strict';
import { opensNewTab, setNavigationLinkTargets } from '../src/lib/navigation-links.ts';

const page = new URL('https://ysv.example/partners/?view=all&year=2026');

test('page destinations open separately while fragments, protocols and downloads remain native', () => {
  for (const href of ['/about-us/', 'https://partner.example/', '//partner.example/', '/contact-us/#enquiry', '?view=nyvs26', '/partners/?view=all&year=2026']) assert.equal(opensNewTab(href, page), true, href);
  for (const href of ['', '#enquiry', '/partners/?view=all&amp;year=2026#enquiry', 'mailto:team@example.com', 'tel:+12125550100', 'javascript:void(0)', 'data:text/plain,hello']) assert.equal(opensNewTab(href, page), false, href);
  assert.equal(opensNewTab('/events/vsw27/calendar.ics', page, true), false);
});

test('rendered anchors retain accessible names and relationship tokens without altering inline code or form behavior', () => {
  const untouched = '<script>const html = \'<a href="/inside-script/">example</a>\';</script><style>a:after{content:"<a href=\'/inside-style/\'>"}</style><textarea><a href="/inside-textarea/">example</a></textarea><title>A <a href="/inside-title/">title</a></title>';
  const input = '<span id="new-tab-description" hidden>Opens in a new tab</span>' + untouched + '<form action="/api/leads/" method="post"><a href="#name">Name</a><button type="submit">Submit</button></form><a href="/resources/?q=one&amp;page=2" target="_self" rel="nofollow opener" aria-labelledby="article-title" aria-describedby="article-summary">Article</a>';
  const output = setNavigationLinkTargets(input, page);
  assert.ok(output.includes(untouched));
  assert.ok(output.includes('<form action="/api/leads/" method="post"><a href="#name">Name</a><button type="submit">Submit</button></form>'));
  assert.match(output, /href="\/resources\/\?q=one&amp;page=2" target="_blank" rel="nofollow noopener noreferrer" aria-labelledby="article-title" aria-describedby="article-summary new-tab-description"/);
  assert.ok(!output.includes('&amp;amp;'));
  assert.equal(setNavigationLinkTargets(output, page), output);
});

test('same-page and download anchors remain byte-identical and existing new-tab announcements stay intact', () => {
  const stable = '<a href="#enquiry">Enquire</a><a href="/partners/?view=all&amp;year=2026#enquiry">This enquiry</a><a href="/calendar.ics" download>Calendar</a><a href="mailto:team@example.com">Email</a>';
  assert.equal(setNavigationLinkTargets(stable, page), stable);
  const output = setNavigationLinkTargets('<span id="new-tab-description" hidden>Opens in a new tab</span><a href="https://example.com/" aria-label="Company website — opens in a new tab" target="_blank" rel="noopener">Visit</a>', page);
  assert.match(output, /aria-label="Company website — opens in a new tab"/);
  assert.match(output, /rel="noopener noreferrer"/);
  assert.ok(!output.includes('aria-describedby='));
});
