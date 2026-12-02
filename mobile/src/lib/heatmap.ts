import type { ViewStyle } from 'react-native';

export type HeatmapBucket = '0' | '1' | '2' | '3' | '4';

export type HeatmapCell = {
  date: string;
  week: number;
  day: number;
  count: number;
  bucket: HeatmapBucket;
  future: boolean;
};

export type HeatmapData = {
  cells: HeatmapCell[];
  weekLabels: string[];
  dayLabels: string[];
  maxCount: number;
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const HEATMAP_WEEKS = 7;

export const FIRE_COLORS = ['#1c1917', '#451a03', '#9a3412', '#ea580c', '#fbbf24'];

export function fireTint(bucket: HeatmapBucket): ViewStyle {
  if (bucket === '0') return {};
  const color = FIRE_COLORS[Number(bucket)];
  return {
    backgroundColor: `${color}33`,
    borderColor: `${color}99`,
    ...(bucket === '4' && { shadowColor: color, shadowOpacity: 0.35, shadowRadius: 6, elevation: 4 }),
  };
}

function startOfWeek(date: Date): Date {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - start.getDay());
  return start;
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function localDayKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDayKey(value: string): string | null {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : localDayKey(parsed);
}

function formatShort(date: Date): string {
  return `${MONTHS[date.getMonth()]} ${date.getDate()}`;
}

export function bucketFor(count: number, maxCount: number): HeatmapBucket {
  if (count <= 0) return '0';
  const ratio = count / maxCount;
  if (ratio < 0.25) return '1';
  if (ratio < 0.5) return '2';
  if (ratio < 0.75) return '3';
  return '4';
}

export function buildDayCounts(dates: string[]): { counts: Map<string, number>; maxCount: number } {
  const counts = new Map<string, number>();
  let maxCount = 1;
  dates.forEach((value) => {
    const key = parseDayKey(value);
    if (!key) return;
    const count = (counts.get(key) ?? 0) + 1;
    counts.set(key, count);
    maxCount = Math.max(maxCount, count);
  });
  return { counts, maxCount };
}

export function buildHeatmap(dates: string[], today: Date): HeatmapData {
  const { counts } = buildDayCounts(dates);

  const endOfToday = new Date(today);
  endOfToday.setHours(23, 59, 59, 999);
  const start = addDays(startOfWeek(today), -(HEATMAP_WEEKS - 1) * 7);

  const weekLabels: string[] = [];
  const cells: HeatmapCell[] = [];
  let maxCount = 1;

  for (let week = 0; week < HEATMAP_WEEKS; week++) {
    const weekStart = addDays(start, week * 7);
    weekLabels.push(formatShort(weekStart));

    for (let day = 0; day < 7; day++) {
      const current = addDays(weekStart, day);
      const date = localDayKey(current);
      const future = current.getTime() > endOfToday.getTime();
      const count = future ? 0 : counts.get(date) ?? 0;
      maxCount = Math.max(maxCount, count);
      cells.push({ date, week, day, count, bucket: '0', future });
    }
  }

  return {
    cells: cells.map((cell) => ({ ...cell, bucket: bucketFor(cell.count, maxCount) })),
    weekLabels,
    dayLabels: DAY_LABELS,
    maxCount,
  };
}
