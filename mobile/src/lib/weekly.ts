import type { ScheduleEvent, SchedulePlan } from '@/hooks/use-schedule-plans';

export type WeeklyEvent = {
  scheduleId: string;
  planName: string;
  event: ScheduleEvent;
};

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function weekDates(now: Date): string[] {
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    return formatDate(date);
  });
}

export function buildWeek(
  plans: SchedulePlan[],
  now: Date = new Date(),
): { dates: string[]; byDate: Map<string, WeeklyEvent[]> } {
  const dates = weekDates(now);
  const byDate = new Map<string, WeeklyEvent[]>();

  for (const plan of plans) {
    for (const event of plan.events) {
      if (!dates.includes(event.date)) continue;
      const list = byDate.get(event.date) ?? [];
      list.push({ scheduleId: plan.scheduleId, planName: plan.name, event });
      byDate.set(event.date, list);
    }
  }

  for (const list of byDate.values()) {
    list.sort((a, b) => (a.event.startTime ?? '').localeCompare(b.event.startTime ?? ''));
  }

  return { dates, byDate };
}

export function formatRange(dates: string[]): string {
  const start = parseKey(dates[0]);
  const end = parseKey(dates[dates.length - 1]);
  if (!start || !end) return '';
  const fmt = (date: Date) =>
    date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  return `${fmt(start)} – ${fmt(end)}`;
}

function parseKey(key: string | undefined): Date | null {
  if (!key) return null;
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}
