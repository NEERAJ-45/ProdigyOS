import assert from 'node:assert/strict';
import test from 'node:test';
import { addConceptToRevisions } from '../src/lib/revision-scheduler.ts';

const TODAY = new Date('2026-12-10T12:00:00');

test('addConceptToRevisions adds a new due-today item', () => {
  const { items, item } = addConceptToRevisions([], '  Two Sum ', TODAY);
  assert.equal(items.length, 1);
  assert.equal(item.concept, 'Two Sum');
  assert.equal(item.dueDate, '2026-12-10');
  assert.equal(item.completed, false);
});

test('addConceptToRevisions ignores duplicates that are already scheduled', () => {
  const existing = {
    id: 'rev-1',
    concept: 'Two Sum',
    stage: 2,
    dueDate: '2026-12-15',
    completed: false,
  };
  const { items, item } = addConceptToRevisions([existing], 'two sum', TODAY);
  assert.equal(items.length, 1);
  assert.equal(item, existing);
});

test('addConceptToRevisions revives a completed concept', () => {
  const completed = {
    id: 'rev-1',
    concept: 'Two Sum',
    stage: 3,
    dueDate: '2027-02-01',
    completed: true,
    lastReviewedAt: '2026-12-01T10:00:00.000Z',
  };
  const { items, item } = addConceptToRevisions([completed], 'Two Sum', TODAY);
  assert.equal(items.length, 1);
  assert.equal(item.id, 'rev-1');
  assert.equal(item.stage, 0);
  assert.equal(item.completed, false);
  assert.equal(item.lastReviewedAt, null);
  assert.equal(item.dueDate, '2026-12-10');
});
