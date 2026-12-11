'use client';

import * as React from 'react';
import Link from 'next/link';
import { format } from 'date-fns';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSchedulePlansQuery, useUpdateScheduleEvent } from '@/hooks/use-schedule-plans';
import { parseDateKey } from '@/lib/schedule-plans/date-mapping';
import { cn } from '@/lib/utils';

function weekKeys(): string[] {
  const base = new Date();
  const monday = new Date(base);
  monday.setDate(base.getDate() - ((base.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return format(d, 'yyyy-MM-dd');
  });
}

export default function WeeklyPage() {
  const dates = React.useMemo(() => weekKeys(), []);
  const { data, isLoading, isError, refetch } = useSchedulePlansQuery();
  const update = useUpdateScheduleEvent();
  const todayKey = format(new Date(), 'yyyy-MM-dd');

  const byDate = React.useMemo(() => {
    const map = new Map<string, { scheduleId: string; planName: string; event: NonNullable<typeof data>['plans'][number]['events'][number] }[]>();
    for (const plan of data?.plans ?? []) {
      for (const event of plan.events) {
        if (!dates.includes(event.date)) continue;
        const list = map.get(event.date) ?? [];
        list.push({ scheduleId: plan.scheduleId, planName: plan.name, event });
        map.set(event.date, list);
      }
    }
    for (const list of map.values()) {
      list.sort((a, b) => (a.event.startTime ?? '').localeCompare(b.event.startTime ?? ''));
    }
    return map;
  }, [data, dates]);

  const range = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' })
    .formatRange(parseDateKey(dates[0]), parseDateKey(dates[6]));

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 lg:py-12">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-foreground pb-6">
          <div>
            <p className="mb-2 text-sm font-medium text-muted-foreground">Weekly plans</p>
            <h1 className="font-serif text-3xl leading-tight tracking-tight sm:text-5xl">{range}</h1>
          </div>
          {byDate.size > 0 && (
            <Button asChild variant="link" className="min-h-11 gap-2 px-0">
              <Link href="/plan/calendar">Edit in calendar <ArrowUpRight aria-hidden="true" size={16} /></Link>
            </Button>
          )}
        </header>
        {isLoading ? <p role="status" className="py-8 text-muted-foreground">Loading weekly plans…</p>
          : isError && !data ? <p role="alert" className="py-8">Couldn’t load weekly plans. <Button variant="link" className="px-1" onClick={() => refetch()}>Try again</Button></p>
          : byDate.size === 0 ? (
            <section className="border-b py-12 sm:py-16">
              <h2 className="mb-3 font-serif text-2xl">No sessions planned this week</h2>
              <Button asChild variant="link" className="min-h-11 gap-2 px-0">
                <Link href="/plan/calendar">Add a session in Calendar <ArrowUpRight aria-hidden="true" size={16} /></Link>
              </Button>
            </section>
          ) : (
            <div className="border-x border-b">
              {dates.map(date => {
                const events = byDate.get(date) ?? [];
                const day = parseDateKey(date);
                const today = date === todayKey;
                return (
                  <section key={date} aria-labelledby={`day-${date}`} className="grid grid-cols-[5rem_minmax(0,1fr)] border-b last:border-b-0 sm:grid-cols-[11rem_minmax(0,1fr)]">
                    <h2 id={`day-${date}`} className="relative border-e py-4 pe-2 sm:pe-4">
                      <time dateTime={date} aria-current={today ? 'date' : undefined} className="flex flex-wrap items-baseline gap-x-2">
                        <span className="font-serif text-xl tabular-nums sm:text-2xl">{format(day, 'dd')}</span>
                      </time>
                      {today && <span className="flex items-center gap-2 text-xs font-medium text-primary"><span aria-hidden="true" className="h-0.5 w-4 bg-current" />Today</span>}
                    </h2>
                    {events.length ? <ul className="min-w-0 divide-y ps-3 sm:ps-6">
                      {events.map(({ scheduleId, event }) => (
                        <li key={`${scheduleId}:${event.id}`}>
                          <label className="flex min-h-11 cursor-pointer items-baseline gap-3 py-4">
                            <input type="checkbox" checked={!!event.completed} aria-label={event.title}
                              onChange={e => update.mutate({ scheduleId, eventId: event.id, completed: e.target.checked })}
                              className="size-4 shrink-0 self-start mt-1 accent-primary" />
                            <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                              <span className={cn('block text-base leading-normal', event.completed && 'text-muted-foreground line-through')}>{event.title}</span>
                              <span className="mt-1 flex flex-wrap gap-x-3 text-sm text-muted-foreground">
                                {event.startTime && <span className="font-mono tabular-nums">{event.startTime}</span>}
                              </span>
                            </span>
                          </label>
                        </li>
                      ))}
                    </ul> : <p className="self-center ps-3 text-sm text-muted-foreground sm:ps-6">Open day</p>}
                  </section>
                );
              })}
            </div>
          )}
        {update.isError && <p role="alert" className="py-4 text-sm">Couldn’t save the change. Select the session again to retry.</p>}
      </div>
    </div>
  );
}
