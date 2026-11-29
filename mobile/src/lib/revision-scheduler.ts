export type Rating = 'again' | 'hard' | 'good' | 'easy';

export const INTERVALS = [1, 3, 7, 21, 60] as const;
export const MAX_STAGE = 4;

export function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getDaysDiff(dateStr: string, today: Date = new Date()): number {
  const t = new Date(today);
  t.setHours(0, 0, 0, 0);
  const due = new Date(`${dateStr}T00:00:00`);
  due.setHours(0, 0, 0, 0);
  return Math.floor((due.getTime() - t.getTime()) / 86_400_000);
}

export function isDue(item: { dueDate: string }, today: Date = new Date()): boolean {
  return getDaysDiff(item.dueDate, today) <= 0;
}

function clampStage(n: number): number {
  return Math.max(0, Math.min(n, MAX_STAGE));
}

export function applyRating(
  item: { stage: number; dueDate: string },
  rating: Rating,
  today: Date = new Date(),
): { stage: number; dueDate: string; lastReviewedAt: string } {
  const t = new Date(today);
  t.setHours(0, 0, 0, 0);
  const lastReviewedAt = new Date().toISOString();

  let stage: number;
  let days: number;

  switch (rating) {
    case 'again':
      stage = 0;
      days = 1;
      break;
    case 'hard': {
      stage = item.stage;
      const currentSpan = Math.max(1, getDaysDiff(item.dueDate, t));
      days = Math.min(currentSpan + 1, 7);
      break;
    }
    case 'good': {
      days = INTERVALS[Math.min(item.stage, INTERVALS.length - 1)];
      stage = clampStage(item.stage + 1);
      break;
    }
    case 'easy': {
      days = Math.ceil(INTERVALS[Math.min(item.stage, INTERVALS.length - 1)] * 1.5);
      stage = clampStage(item.stage + 2);
      break;
    }
  }

  const next = new Date(t);
  next.setDate(next.getDate() + days);

  return { stage, dueDate: formatDate(next), lastReviewedAt };
}
