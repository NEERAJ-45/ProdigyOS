import assert from 'node:assert/strict';
import test from 'node:test';
import { groupActivities } from '../src/lib/history.ts';

test('groups consecutive activities by calendar day', () => {
  const groups = groupActivities([
    { text: 'a', createdAt: '2026-12-08T10:00:00' },
    { text: 'b', createdAt: '2026-12-08T08:00:00' },
    { text: 'c', createdAt: '2026-12-07T20:00:00' },
  ]);
  assert.equal(groups.length, 2);
  assert.equal(groups[0].items.length, 2);
  assert.equal(groups[1].items[0].text, 'c');
});

test('drops invalid dates', () => {
  assert.equal(groupActivities([{ text: 'x', createdAt: 'nope' }]).length, 0);
});
