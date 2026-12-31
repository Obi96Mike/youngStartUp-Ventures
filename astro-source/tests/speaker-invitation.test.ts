import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path: string) => readFileSync(new URL('../src/' + path, import.meta.url), 'utf8');
const page = read('pages/form1/index.astro');
const banner = read('components/speaker-invitation/OnStage.astro');
const navigation = read('components/speaker-invitation/StepNavigation.astro');
const fields = read('components/speaker-invitation/fields.html');
const script = read('components/speaker-invitation/preview.js');

test('invitation is an unindexed preview with no form delivery', () => {
  assert.match(page, /X-Robots-Tag.*noindex, nofollow/);
  assert.match(page, /form-action 'none'; connect-src 'none'/);
  assert.doesNotMatch(fields + script, /preview-note|preview only/i);
  assert.match(fields, /id="progress"[^>]*>Step 1 of 4/);
  assert.doesNotMatch(page, /No data is sent|class="form-status"/);
  assert.doesNotMatch(fields, /<form[^>]+action=|<script|type="submit"/i);
  assert.doesNotMatch(script, /hsforms\.net|fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage/);
});

test('four steps and all nine speaker panels are available on the invitation page', () => {
  assert.equal(fields.match(/class="hsfc-Step"/g)?.length, 4);
  assert.equal(fields.match(/<details><summary>/g)?.length, 9);
  assert.equal(fields.match(/name="0-1\/vsw27_panel_choice_[123]"/g)?.length, 3);
});

test('only the panel question offers the session guide', () => {
  const header = fields.slice(0, fields.indexOf('<p class="loading"'));
  assert.match(header, /id="stepTitle"/);
  assert.doesNotMatch(header, /<(nav|a|button)\b/);
  assert.doesNotMatch(page, /id="schedule"/);
  assert.match(fields, /Explore the panel topics and descriptions \(9 sessions\)/);
  assert.match(script, /link\.addEventListener\('click', topicsGuide\)/);
  assert.match(script, /anchor\.append\(link\)[\s\S]*anchor\.append\(rankBox\)/);
});

test('all four speaker steps use title case for their headings', () => {
  assert.match(fields, /id="stepTitle"[^>]*>Speaking &amp; Judging Preferences<\/h2>/);
  for (const title of ['Meet the Founders', 'Investment Focus', 'Your Speaker Profile']) {
    assert.ok(script.includes(`'${title}'`));
  }
});

test('speaker sections keep the original wording with title-cased headings', () => {
  const sections = fields.split('class="hsfc-Step"').slice(1);
  const introductions = [
    ['Let’s Plan Your Participation', 'Which Panels Would You Most Like to Join?'],
    ['Discover Your Next Investment: Host an Investor Table', 'Would you or someone from your investment team like to host an Investor-Hosted Table?'],
    ['Tell Us About Your Investment Interests', 'Which industries do you actively invest in?'],
    ['Complete Your Featured Speaker Profile', 'Will you be joining us for the networking reception on Tuesday, May 18, 6:15–7:30 PM?'],
  ];
  introductions.forEach(([heading, question], i) => {
    const start = sections[i].indexOf(`<h3>${heading}</h3>`);
    assert.ok(start >= 0 && sections[i].indexOf(question) > start);
  });
  assert.match(fields, /Please select at least two rounds, if your schedule permits\./);
  assert.match(fields, /<h3>1-on-1 Matchmaking Throughout the Summit<\/h3>/);
  assert.doesNotMatch(script, /anchor\.replaceChildren\(|Who can host an investor table\?|Work email/);
});

test('banner pairs the official summit and organizer logos above the event details', () => {
  assert.match(page, /<OnStage \/>/);
  const brands = banner.match(/<div class="brands">([\s\S]*?)<\/div>/)?.[1];
  assert.ok(brands);
  assert.match(brands, /src="\/images\/vsw27-hero-logo\.webp"[^>]*alt="Venture Summit West"/);
  assert.match(brands, /src="\/images\/speaker-invitation-ysv\.png"[^>]*alt="youngStartup Ventures"/);
  assert.equal(banner.match(/\/images\/conference-gallery\/vsw26-/g)?.length, 3);
  assert.doesNotMatch(banner, /On stage at Venture Summit West 2026|Choose your panels/i);
  assert.doesNotMatch(banner, /class="star"|<span>\.<\/span>/);
  assert.match(banner, /May 18–19, 2027.*In person/);
  assert.match(page, /class="skip" href="#main"/);
});

test('one footer follows the form with the summit logo, date and venue in that order', () => {
  assert.equal(page.match(/<footer\b/g)?.length, 1);
  const footer = page.split('</main>')[1].match(/<footer [^>]*id="event-footer"[^>]*>([\s\S]*?)<\/footer>/)?.[1];
  assert.ok(footer);
  assert.match(footer, /vsw27-hero-logo\.webp"[^>]*alt="Venture Summit West"/);
  assert.match(footer, /<strong>May 18–19, 2027<\/strong>\s*<span>Computer History Museum, .*Mountain View, CA<\/span>/);
});

test('judging tracks are direct choices with three ordered preference fields', () => {
  const group = fields.match(/<fieldset id="judge"[\s\S]*?<\/fieldset>/)?.[0];
  assert.ok(group);
  assert.doesNotMatch(group, /combobox|<select/);
  const options = Array.from(group.matchAll(/track-option" value="([^"]+)"/g), m => m[1]);
  assert.equal(new Set(options).size, 8);
  assert.deepEqual(Array.from(group.matchAll(/type="hidden" name="0-1\/([^"]+)"/g), m => m[1]), [
    'judging_track_contact', 'judging_track_2_contact', 'judging_choice_3',
  ]);
});

test('the four speaker sections share one responsive set of step buttons', () => {
  assert.match(page, /<StepNavigation \/>/);
  assert.equal(navigation.match(/title: '/g)?.length, fields.match(/class="hsfc-Step"/g)?.length);
  assert.match(navigation, /sections = speakerSections, label = 'Speaker form steps'/);
  assert.match(navigation, /<nav class="speaker-steps" aria-label=\{label\}>/);
  assert.match(navigation, /aria-controls="questions"/);
  assert.doesNotMatch(navigation, /class="waves"/);
  assert.match(fields, /id="questions"/);
  assert.match(script, /setAttribute\('aria-current', 'step'\)/);
  assert.doesNotMatch(fields + script, / id="progressbar"|demo-skip|demo-links/i);
});
