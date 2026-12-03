import type { SchedulePlan } from '../hooks/use-schedule-plans';

export type ScheduleToggle = { scheduleId: string; eventId: string; completed: boolean };

export function withPendingToggles(plans: SchedulePlan[], pending: ScheduleToggle[]) {
  if (!pending.length) return plans;
  return plans.map(plan => ({ ...plan, events: plan.events.map(event => {
    for (let i = pending.length - 1; i >= 0; i--) {
      const tap = pending[i];
      if (tap.scheduleId === plan.scheduleId && tap.eventId === event.id) {
        return { ...event, completed: tap.completed, status: tap.completed ? 'Done' : 'Pending' };
      }
    }
    return event;
  }) }));
}
