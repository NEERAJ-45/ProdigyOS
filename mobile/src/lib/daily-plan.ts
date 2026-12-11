export type CarriableEvent = {
  date: string;
  completed: boolean;
  startTime?: string | null;
};

type EventPlan = { events: CarriableEvent[] };

export function carriedRows<P extends EventPlan>(
  plans: P[],
  todayKey: string,
): { plan: P; event: P['events'][number] }[] {
  const rows = plans.flatMap((plan) =>
    plan.events
      .filter((event) => event.date < todayKey && !event.completed)
      .map((event) => ({ plan, event })),
  );
  rows.sort(
    (a, b) =>
      a.event.date.localeCompare(b.event.date) ||
      (a.event.startTime ?? '99:99').localeCompare(b.event.startTime ?? '99:99'),
  );
  return rows;
}
