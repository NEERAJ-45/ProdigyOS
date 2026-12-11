import assert from 'node:assert/strict';
import test from 'node:test';
import { buildWeek, formatRange, weekDates } from '../src/lib/weekly.ts';

const plan = (scheduleId, events) => ({ scheduleId, name: scheduleId, events });

test('week runs Monday to Sunday', () => {
  const dates = weekDates(new Date(2026, 11, 8, 10));
  assert.equal(dates[0], '2026-12-07');
  assert.equal(dates[6], '2026-12-13');
});

test('buildWeek filters to the week and sorts by start time', () => {
  const { dates, byDate } = buildWeek(
    [
      plan('p1', [
        { id: 'b', date: '2026-12-08', startTime: '10:00', title: 'late' },
        { id: 'a', date: '2026-12-08', startTime: '08:00', title: 'early' },
        { id: 'c', date: '2026-12-20', startTime: '09:00', title: 'next week' },
      ]),
    ],
    new Date(2026, 11, 8, 10),
  );
  assert.equal(dates.length, 7);
  assert.equal(byDate.get('2026-12-08').length, 2);
  assert.equal(byDate.get('2026-12-08')[0].event.id, 'a');
  assert.equal(byDate.has('2026-12-20'), false);
});

test('formatRange labels the week', () => {
  assert.equal(formatRange(['2026-12-07', '2026-12-13']), 'Dec 7, 2026 – Dec 13, 2026');
});
