import assert from 'node:assert/strict';
import test from 'node:test';
import { withPendingToggles } from '../src/lib/schedule-toggles.ts';

test('latest tap wins over an earlier save; a failed tap reveals the confirmed state', () => {
  const event = { id: 'task', completed: true, status: 'Done' };
  const plans = ['first', 'second'].map(scheduleId => ({ scheduleId, events: [event] }));
  const tap = { scheduleId: 'first', eventId: 'task', completed: true };
  const undo = { ...tap, completed: false };
  for (const pending of [[tap, undo], [undo]]) {
    const visible = withPendingToggles(plans, pending);
    assert.equal(visible[0].events[0].completed, false);
    assert.equal(visible[1].events[0].completed, true);
  }
  assert.equal(withPendingToggles(plans, [])[0].events[0].completed, true);
});
