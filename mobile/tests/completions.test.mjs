import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applyToggle,
  completionDates,
  mergeCompletions,
} from '../src/lib/completions.ts';

const row = (prefix, id, at) => ({ storagePrefix: prefix, itemId: id, completedAt: at });

test('merge unions local and server, server completedAt wins', () => {
  const merged = mergeCompletions(
    [row('a', '1', '2026-01-02T00:00:00Z'), row('a', '2', '2026-01-03T00:00:00Z')],
    [row('a', '1', '2026-01-01T00:00:00Z'), row('b', '1', '2026-01-04T00:00:00Z')],
  );
  const byKey = new Map(merged.map((r) => [`${r.storagePrefix}:${r.itemId}`, r]));
  assert.equal(merged.length, 3);
  assert.equal(byKey.get('a:1').completedAt, '2026-01-02T00:00:00Z');
  assert.equal(byKey.get('b:1').completedAt, '2026-01-04T00:00:00Z');
});

test('toggle adds and removes by storagePrefix and itemId', () => {
  const added = applyToggle([], { storagePrefix: 'a', itemId: '1', completedAt: '2026-01-01' });
  assert.equal(added.length, 1);
  const removed = applyToggle(added, { storagePrefix: 'a', itemId: '1' });
  assert.equal(removed.length, 0);
  const other = applyToggle(added, { storagePrefix: 'b', itemId: '2', completedAt: '2026-01-02' });
  assert.equal(other.length, 2);
});

test('completionDates only keeps rows with a date', () => {
  assert.deepEqual(
    completionDates([row('a', '1', '2026-01-01'), row('a', '2')]),
    ['2026-01-01'],
  );
});
