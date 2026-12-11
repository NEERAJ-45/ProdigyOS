import type { RoadmapCategory } from '@/data/roadmaps';
import type { CompletionRow } from '@/lib/completions';

export function dayKey(value: string | Date): string | null {
  const date = value instanceof Date ? new Date(value) : new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function uniqueDays(dates: string[]): Set<string> {
  const set = new Set<string>();
  for (const value of dates) {
    const key = dayKey(value);
    if (key) set.add(key);
  }
  return set;
}

export function currentStreak(dates: string[], today: Date = new Date()): number {
  const days = uniqueDays(dates);
  const cursor = new Date(today);
  cursor.setHours(0, 0, 0, 0);
  if (!days.has(dayKey(cursor) ?? '')) cursor.setDate(cursor.getDate() - 1);

  let streak = 0;
  while (days.has(dayKey(cursor) ?? '')) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export type RoadmapStat = {
  slug: string;
  title: string;
  done: number;
  total: number;
  pct: number;
};

export function roadmapStats(
  categories: Pick<RoadmapCategory, 'slug' | 'title' | 'storageKeys' | 'total'>[],
  rows: Pick<CompletionRow, 'storagePrefix'>[],
): RoadmapStat[] {
  return categories.map((category) => {
    const keys = new Set(category.storageKeys);
    const done = rows.filter((row) => keys.has(row.storagePrefix)).length;
    const total = Math.max(category.total, 1);
    return {
      slug: category.slug,
      title: category.title,
      done,
      total: category.total,
      pct: Math.min(100, Math.round((done / total) * 100)),
    };
  });
}
