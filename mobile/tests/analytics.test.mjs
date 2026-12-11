import assert from 'node:assert/strict';
import test from 'node:test';
import { currentStreak, roadmapStats } from '../src/lib/analytics.ts';

test('streak counts back from today, tolerating a missing today', () => {
  const today = new Date(2026, 11, 8);
  assert.equal(
    currentStreak(['2026-12-08', '2026-12-07', '2026-12-06'], today),
    3,
  );
  assert.equal(currentStreak(['2026-12-07', '2026-12-06'], today), 2);
  assert.equal(currentStreak(['2026-12-05'], today), 0);
});

test('roadmap stats count rows per storage key', () => {
  const stats = roadmapStats(
    [{ slug: 'a', title: 'A', storageKeys: ['a-completed'], total: 4 }],
    [{ storagePrefix: 'a-completed' }, { storagePrefix: 'other' }],
  );
  assert.equal(stats[0].done, 1);
  assert.equal(stats[0].pct, 25);
});
