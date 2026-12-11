import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildDayCounts,
  buildHeatmap,
  buildWeeklyActivity,
} from '../src/lib/analytics-charts.ts';

test('heatmap is 7 weeks of 7 days and marks future days empty', () => {
  const heat = buildHeatmap([], new Date(2026, 11, 8));
  assert.equal(heat.cells.length, 49);
  assert.equal(heat.weekLabels.length, 7);
  assert.equal(heat.cells.some((cell) => cell.future), true);
});

test('day counts and buckets scale to the busiest day', () => {
  const { counts, maxCount } = buildDayCounts(['2026-12-08', '2026-12-08', '2026-12-07']);
  assert.equal(counts.get('2026-12-08'), 2);
  assert.equal(maxCount, 2);
  const heat = buildHeatmap(['2026-12-08', '2026-12-08'], new Date(2026, 11, 8));
  const today = heat.cells.find((cell) => cell.date === '2026-12-08');
  assert.equal(today.bucket, '4');
});

test('weekly activity returns eight ordered points', () => {
  const points = buildWeeklyActivity(['2026-12-08'], new Date(2026, 11, 8));
  assert.equal(points.length, 8);
  assert.equal(points[7].value, 1);
});
