import assert from 'node:assert/strict';
import test from 'node:test';
import { carriedRows } from '../src/lib/daily-plan.ts';

test('carriedRows keeps only incomplete past events, oldest first', () => {
  const planA = {
    name: 'A',
    events: [
      { id: 'today', date: '2026-12-10', completed: false, startTime: '09:00' },
      { id: 'done', date: '2026-12-08', completed: true, startTime: '09:00' },
      { id: 'old', date: '2026-12-07', completed: false, startTime: '18:00' },
    ],
  };
  const planB = {
    name: 'B',
    events: [{ id: 'mid', date: '2026-12-09', completed: false, startTime: '10:00' }],
  };

  const rows = carriedRows([planA, planB], '2026-12-10');

  assert.deepEqual(
    rows.map(({ plan, event }) => `${plan.name}:${event.id}`),
    ['A:old', 'B:mid'],
  );
});

test('carriedRows sorts same-day events by start time and handles missing times', () => {
  const plan = {
    events: [
      { id: 'late', date: '2026-12-09', completed: false, startTime: '20:00' },
      { id: 'none', date: '2026-12-09', completed: false, startTime: null },
      { id: 'early', date: '2026-12-09', completed: false, startTime: '07:00' },
    ],
  };

  const rows = carriedRows([plan], '2026-12-10');

  assert.deepEqual(
    rows.map(({ event }) => event.id),
    ['early', 'late', 'none'],
  );
});
