import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { industries, stages, regions, tracks, reception, type Choice } from '../src/components/judge-invitation/choices.ts';
import { steps } from '../src/components/judge-invitation/steps.ts';

const read = (file: string) => readFileSync(new URL('../src/' + file, import.meta.url), 'utf8');
const page = read('pages/form2/index.astro');
const choices = read('components/judge-invitation/Choices.astro');
const script = read('components/judge-invitation/preview.ts');
const stored = (option: Choice) => typeof option === 'string' ? option : option[1];

test('form2 uses the West invitation, venue and opening reception throughout', () => {
  assert.match(page, /<OnStage roleLabel="Judge" \/>/);
  assert.match(page, /May 18–19, 2027/);
  assert.match(page, /Computer History Museum, .*Mountain View, CA/);
  assert.match(page, /Tuesday, May 18, 6:15–7:30 PM Pacific/);
  assert.doesNotMatch(page, /November|New York|nyvs26|panel topics|choose your panels/i);
  assert.equal(page.match(/<section class="judge-step"/g)?.length, steps.length);
  assert.deepEqual(steps.map(step => step.short), ['Judging', 'Focus', 'Profile', 'Pledge']);
});

test('one ranked set fills the three source fields and preserves all the judge options', () => {
  assert.deepEqual([...choices.matchAll(/type="hidden" name="([^"]+)"/g)].map(m => m[1]),
    ['judging_track_contact', 'judging_track_2_contact', 'judging_choice_3']);
  assert.match(page, /kind="ranked" options=\{tracks\}/);
  assert.deepEqual(tracks.map(stored), ['AI', 'Clean Tech', 'Digital Health', 'Fin Tech', 'LifeSciences/Healthcare', 'Medtech', 'Seed', 'Tech']);
  assert.deepEqual(reception.map(stored), ['Accepted', 'Declined', 'Not sure yet']);
  assert.deepEqual([industries, stages, regions].map(list => new Set(list.map(stored)).size), [25, 4, 14]);
});

test('judge contact fields, profile, media and pledge are required while recommendations and portfolio data are optional', () => {
  const fields = [...page.matchAll(/<Field name="([^"]+)"([^>]+)\/>/g)];
  assert.deepEqual(fields.filter(m => m[2].includes('required')).map(m => m[1]),
    ['firstname', 'lastname', 'email', 'mobilephone', 'jobtitle', 'company', 'website', 'bio', 'speaker_head_shot', 'logo']);
  assert.deepEqual(fields.filter(m => !m[2].includes('required')).map(m => m[1]),
    ['number_of_companies_in_portfolio', 'average_check_size', 'linkedin_uid', 'recommended_vcs']);
  assert.match(page, /wordLimit=\{200\}/);
  assert.match(page, /at least seven startups/);
  assert.match(page, /12 minutes/);
  assert.match(page, /name="agree_to_terms_and_conditions"[^>]+required/);
});

test('the judge preview never submits answers or files', () => {
  assert.match(page, /X-Robots-Tag.*noindex, nofollow/);
  assert.match(page, /form-action 'none'; connect-src 'none'/);
  assert.match(script, /'submit', event => event.preventDefault\(\)/);
  assert.doesNotMatch(page + script + read('components/speaker-invitation/rank-tracks.js'),
    /<form[^>]+action=|type="submit"|hsforms\.net|fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage/);
});
