import assert from 'node:assert/strict';
import test from 'node:test';
import pages from '../preview/pages.json' with { type: 'json' };

test('West startup visitors see the full schedule before choosing a ticket', () => {
  const page = pages['/events/vsw27/startups/'].body;
  const attend = page.split('id="startup-attend-content"')[1].split('id="startup-present-content"')[0];
  const intro = attend.split('class="pass-grid"')[0];
  assert.match(intro, /id="registration-dates"/);
  assert.doesNotMatch(attend, /<summary[^>]*>Registration Dates/);
  assert.doesNotMatch(intro, /<details|<summary/);
  assert.doesNotMatch(intro, /current rate/i);
  assert.deepEqual([...intro.matchAll(/<time datetime="([^"]+)"/g)].map(([,date]) => date),
    ['2027-03-25', '2027-04-15', '2027-05-06']);
  assert.match(intro, /Full Price[\s\S]*Standard rate/);
  assert.match(intro, /Additional fees apply/);
  assert.equal((attend.match(/data-registration-card="startups-/g) || []).length, 3);
  assert.match(attend, /href="\/events\/vsw27\/registration\/#tickets-startups"/);
});
