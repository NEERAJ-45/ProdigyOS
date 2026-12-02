# Fire Heatmap (Stage 1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the fire streak heatmap (7-week grid + month-cell glow) to both the web and mobile calendars, using the same `buildHeatmap` logic as the analytics page.

**Architecture:** Stage 1 only. Web adds shared helpers to `src/lib/analytics-charts.ts`, a fire palette/tint helper, and wires the existing `ActivityHeatmap` into the calendar page. Mobile gets a copied `mobile/src/lib/heatmap.ts`, a small `FireHeatmap` component, and the same month-cell tint. HeroUI work is Stage 2 (web) and Stage 3 (mobile), planned separately.

**Tech Stack:** Next.js App Router, Tailwind v3.4.19, `@tanstack/charts`, Vitest; Expo SDK 58, React Native 0.88.1, TypeScript.

## Global Constraints

- Web Tailwind is v3.4.19; Stage 1 adds **no** web dependencies.
- Mobile is Expo SDK 58 / RN 0.88.1 / Reanimated 4.7.1 / Gesture Handler 3.3.0; Stage 1 adds **no** mobile dependencies.
- Fire palette (exact): `#1c1917`, `#451a03`, `#9a3412`, `#ea580c`, `#fbbf24`.
- No new API routes, DB fields, or server changes.
- `buildHeatmap` logic must stay identical on web and mobile (7 weeks, 5 buckets, local day keys).
- Dark theme only; keep existing text contrast.
- Do **not** commit unless the user explicitly approves; if approved, use the commit messages in each task.
- No code comments unless asked.

---

## File Structure

**Web**
- Modify `src/lib/analytics-charts.ts` — export `bucketFor`, add `buildDayCounts`, reuse counts in `buildHeatmap`.
- Create `src/lib/fire-heatmap.ts` — `FIRE_COLORS`, `fireTint`.
- Modify `src/components/charts/activity-heatmap.tsx` — optional `colors` prop.
- Modify `src/app/(dashboard)/plan/calendar/page.tsx` — data merge, heatmap card, month tint.
- Test `src/lib/__tests__/analytics-charts.test.ts` — `buildDayCounts` / `bucketFor`.
- Test `src/lib/__tests__/fire-heatmap.test.ts` — `fireTint` / `FIRE_COLORS`.

**Mobile**
- Create `mobile/src/lib/heatmap.ts` — copied logic + `FIRE_COLORS` + `fireTint`.
- Modify `mobile/src/hooks/use-completions.ts` — `completedAt` type + optimistic row.
- Create `mobile/src/components/calendar/fire-heatmap.tsx` — 7×7 grid + legend.
- Modify `mobile/src/app/calendar.tsx` — data merge, heatmap, month tint.

---

### Task 1: Web shared heatmap helpers

**Files:**
- Modify: `src/lib/analytics-charts.ts`
- Test: `src/lib/__tests__/analytics-charts.test.ts`

**Interfaces:**
- Produces: `bucketFor(count: number, maxCount: number): HeatmapBucket`
- Produces: `buildDayCounts(dates: string[]): { counts: Map<string, number>; maxCount: number }`

- [ ] **Step 1: Write the failing tests**

Extend the existing import in `src/lib/__tests__/analytics-charts.test.ts` to include the new helpers:

```ts
import { buildDayCounts, bucketFor, buildHeatmap, buildWeeklyActivity } from '@/lib/analytics-charts';
```

Append the new test blocks:

```ts
describe('buildDayCounts', () => {
  it('counts all dates and returns the global max', () => {
    const { counts, maxCount } = buildDayCounts([
      atNoon(2026, 10, 21),
      atNoon(2026, 10, 21),
      atNoon(2026, 9, 1),
      'not-a-date',
    ]);

    expect(counts.get('2026-10-21')).toBe(2);
    expect(counts.get('2026-09-01')).toBe(1);
    expect(counts.has('not-a-date')).toBe(false);
    expect(maxCount).toBe(2);
  });
});

describe('bucketFor', () => {
  it('maps counts to relative buckets', () => {
    expect(bucketFor(0, 10)).toBe('0');
    expect(bucketFor(1, 10)).toBe('1');
    expect(bucketFor(3, 10)).toBe('2');
    expect(bucketFor(6, 10)).toBe('3');
    expect(bucketFor(10, 10)).toBe('4');
  });
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test -- src/lib/__tests__/analytics-charts.test.ts`
Expected: FAIL — `buildDayCounts` / `bucketFor` are not exported.

- [ ] **Step 3: Implement the helpers**

In `src/lib/analytics-charts.ts`, change `bucketFor` from `function` to `export function`, and add `buildDayCounts`:

```ts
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
  dates.forEach((value) => {
    const key = parseDayKey(value);
    if (key) counts.set(key, (counts.get(key) ?? 0) + 1);
  });
  let maxCount = 1;
  counts.forEach((count) => {
    maxCount = Math.max(maxCount, count);
  });
  return { counts, maxCount };
}
```

In `buildHeatmap`, replace the inline count-building block:

```ts
  const counts = new Map<string, number>();
  dates.forEach((value) => {
    const key = parseDayKey(value);
    if (key) counts.set(key, (counts.get(key) ?? 0) + 1);
  });
```

with:

```ts
  const { counts } = buildDayCounts(dates);
```

Leave the rest of `buildHeatmap` unchanged (it keeps its window-local `maxCount`).

- [ ] **Step 4: Run the tests to verify they pass**

Run: `npm test -- src/lib/__tests__/analytics-charts.test.ts`
Expected: PASS (all existing + new tests).

- [ ] **Step 5: Commit (only if approved)**

```bash
git add src/lib/analytics-charts.ts src/lib/__tests__/analytics-charts.test.ts
git commit -m "feat: add shared heatmap day-count helpers"
```

---

### Task 2: Web fire palette, tint helper, and heatmap color prop

**Files:**
- Create: `src/lib/fire-heatmap.ts`
- Test: `src/lib/__tests__/fire-heatmap.test.ts`
- Modify: `src/components/charts/activity-heatmap.tsx`

**Interfaces:**
- Consumes: `HeatmapBucket` from `@/lib/analytics-charts`.
- Produces: `FIRE_COLORS: string[]`
- Produces: `fireTint(bucket: HeatmapBucket): { backgroundColor?: string; borderColor?: string; boxShadow?: string }`
- Produces: `ActivityHeatmap({ dates, colors })` where `colors?: string[]`.

- [ ] **Step 1: Write the failing test**

Create `src/lib/__tests__/fire-heatmap.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { FIRE_COLORS, fireTint } from '@/lib/fire-heatmap';

describe('fireTint', () => {
  it('leaves the cold bucket untinted', () => {
    expect(fireTint('0')).toEqual({});
  });

  it('tints every active bucket and glows on the hottest', () => {
    for (const bucket of ['1', '2', '3'] as const) {
      expect(fireTint(bucket).backgroundColor).toBeTruthy();
    }
    expect(fireTint('4').boxShadow ?? '').toContain('251,191,36');
  });

  it('exposes five fire colors', () => {
    expect(FIRE_COLORS).toHaveLength(5);
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- src/lib/__tests__/fire-heatmap.test.ts`
Expected: FAIL — module `@/lib/fire-heatmap` does not exist.

- [ ] **Step 3: Implement the palette and tint helper**

Create `src/lib/fire-heatmap.ts`:

```ts
import type { HeatmapBucket } from '@/lib/analytics-charts';

export const FIRE_COLORS: string[] = ['#1c1917', '#451a03', '#9a3412', '#ea580c', '#fbbf24'];

export type FireTint = {
  backgroundColor?: string;
  borderColor?: string;
  boxShadow?: string;
};

export function fireTint(bucket: HeatmapBucket): FireTint {
  switch (bucket) {
    case '0':
      return {};
    case '1':
      return { backgroundColor: 'rgba(69,26,3,0.35)', borderColor: 'rgba(69,26,3,0.6)' };
    case '2':
      return { backgroundColor: 'rgba(154,52,18,0.28)', borderColor: 'rgba(154,52,18,0.6)' };
    case '3':
      return { backgroundColor: 'rgba(234,88,12,0.22)', borderColor: 'rgba(234,88,12,0.55)' };
    case '4':
      return {
        backgroundColor: 'rgba(251,191,36,0.20)',
        borderColor: 'rgba(251,191,36,0.65)',
        boxShadow: '0 0 12px rgba(251,191,36,0.35)',
      };
  }
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- src/lib/__tests__/fire-heatmap.test.ts`
Expected: PASS.

- [ ] **Step 5: Add the `colors` prop to `ActivityHeatmap`**

In `src/components/charts/activity-heatmap.tsx`, change the component signature and use the prop in both places:

```tsx
export function ActivityHeatmap({ dates, colors = HEATMAP_COLORS }: { dates: string[]; colors?: string[] }) {
```

Replace `range: HEATMAP_COLORS` with `range: colors`, and replace the legend `HEATMAP_COLORS.map(...)` with `colors.map(...)`.

- [ ] **Step 6: Typecheck**

Run: `npm run typecheck`
Expected: PASS.

- [ ] **Step 7: Commit (only if approved)**

```bash
git add src/lib/fire-heatmap.ts src/lib/__tests__/fire-heatmap.test.ts src/components/charts/activity-heatmap.tsx
git commit -m "feat: add fire palette and heatmap color prop"
```

---

### Task 3: Web calendar integration

**Files:**
- Modify: `src/app/(dashboard)/plan/calendar/page.tsx`

**Interfaces:**
- Consumes: `buildHeatmap`, `buildDayCounts`, `bucketFor` (Task 1).
- Consumes: `FIRE_COLORS`, `fireTint` (Task 2).
- Consumes: `ActivityHeatmap` with `colors` (Task 2).
- Consumes: `useAllCompletionsQuery` (existing), `ROADMAPS` (existing).

- [ ] **Step 1: Add imports**

At the top of `src/app/(dashboard)/plan/calendar/page.tsx`, add:

```ts
import { useAllCompletionsQuery } from '@/hooks/use-completions';
import { ROADMAPS } from '@/data/roadmaps';
import { buildDayCounts, bucketFor } from '@/lib/analytics-charts';
import { FIRE_COLORS, fireTint } from '@/lib/fire-heatmap';
import { ActivityHeatmap } from '@/components/charts/activity-heatmap';
```

- [ ] **Step 2: Add completions data and local dates**

After `const { data, isLoading, error } = useSchedulePlansQuery();` add:

```ts
const { data: completionsDb } = useAllCompletionsQuery();
```

After `const reduceMotion = useReducedMotion();` add:

```ts
const [localDates, setLocalDates] = useState<string[]>([]);

useEffect(() => {
  if (typeof window === 'undefined') return;
  const found: string[] = [];
  ROADMAPS.forEach((rm) => {
    const raw = localStorage.getItem(rm.storageKey);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as Record<string, string>;
      Object.values(parsed).forEach((date) => {
        if (date) found.push(date);
      });
    } catch {}
  });
  setLocalDates(found);
}, []);
```

- [ ] **Step 3: Compute activity dates and heatmap data**

After the `eventsByDate` `useMemo` block, add:

```ts
const activityDates = useMemo(() => {
  const dates = [...localDates];
  completionsDb?.data?.forEach((row) => {
    if (row.completedAt) dates.push(row.completedAt);
  });
  for (const event of activePlan?.events ?? []) {
    if (event.completed) dates.push(event.date);
  }
  return dates;
}, [localDates, completionsDb, activePlan]);

const dayCounts = useMemo(() => buildDayCounts(activityDates), [activityDates]);
```

- [ ] **Step 4: Render the heatmap card**

In the `activePlan` block, after the header `</div>` that closes the title/buttons row and before the month grid card `<div className="flex min-h-0 flex-1 flex-col rounded-xl border bg-card p-3 md:p-5">`, insert:

```tsx
<div className="rounded-xl border bg-card p-3 md:p-5">
  <div className="mb-3 flex items-center justify-between">
    <h2 className="text-sm font-medium">Streak</h2>
    <span className="text-xs text-muted-foreground">Last 7 weeks</span>
  </div>
  <ActivityHeatmap dates={activityDates} colors={FIRE_COLORS} />
</div>
```

- [ ] **Step 5: Tint the month cells**

Inside `cells.map((date) => { ... })`, after `const inMonth = ...;` add:

```ts
const count = dayCounts.counts.get(key) ?? 0;
const bucket = bucketFor(count, dayCounts.maxCount);
```

On the `motion.button`, add a `style` prop after `className`:

```tsx
style={key === selectedDate ? undefined : fireTint(bucket)}
```

The `fireTint` style is skipped for the selected cell so the existing `ring-2 ring-ring` stays visible.

- [ ] **Step 6: Typecheck and lint**

Run: `npm run typecheck`
Expected: PASS.

Run: `npm run lint`
Expected: PASS (no new errors).

- [ ] **Step 7: Manual verification**

Run: `npm run dev`
Open `/plan/calendar`. Verify:
- The "Streak" card shows a 7-week fire heatmap.
- Today's count matches the analytics page for the same day.
- Month cells with completions are tinted; hot days glow; future days are untinted.
- Selecting a day still shows the ring; the day dialog and toggles still work.

- [ ] **Step 8: Commit (only if approved)**

```bash
git add "src/app/(dashboard)/plan/calendar/page.tsx"
git commit -m "feat: add fire streak heatmap to web calendar"
```

---

### Task 4: Mobile shared heatmap logic

**Files:**
- Create: `mobile/src/lib/heatmap.ts`

**Interfaces:**
- Produces: `HeatmapBucket`, `HeatmapCell`, `HeatmapData`.
- Produces: `FIRE_COLORS: string[]`.
- Produces: `fireTint(bucket: HeatmapBucket): ViewStyle`.
- Produces: `bucketFor(count, maxCount)`, `buildDayCounts(dates)`, `buildHeatmap(dates, today)`.

- [ ] **Step 1: Create the mobile heatmap module**

Create `mobile/src/lib/heatmap.ts`:

```ts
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

export const FIRE_COLORS: string[] = ['#1c1917', '#451a03', '#9a3412', '#ea580c', '#fbbf24'];

export function fireTint(bucket: HeatmapBucket): ViewStyle {
  switch (bucket) {
    case '0':
      return {};
    case '1':
      return { backgroundColor: 'rgba(69,26,3,0.35)', borderColor: 'rgba(69,26,3,0.6)' };
    case '2':
      return { backgroundColor: 'rgba(154,52,18,0.28)', borderColor: 'rgba(154,52,18,0.6)' };
    case '3':
      return { backgroundColor: 'rgba(234,88,12,0.22)', borderColor: 'rgba(234,88,12,0.55)' };
    case '4':
      return {
        backgroundColor: 'rgba(251,191,36,0.20)',
        borderColor: 'rgba(251,191,36,0.65)',
        shadowColor: '#fbbf24',
        shadowOpacity: 0.35,
        shadowRadius: 6,
        elevation: 4,
      };
  }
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
  dates.forEach((value) => {
    const key = parseDayKey(value);
    if (key) counts.set(key, (counts.get(key) ?? 0) + 1);
  });
  let maxCount = 1;
  counts.forEach((count) => {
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
```

- [ ] **Step 2: Run a one-off logic check**

Run:

```bash
node --experimental-strip-types --input-type=module -e "import { buildHeatmap, buildDayCounts, bucketFor } from './mobile/src/lib/heatmap.ts'; const today = new Date(2026, 9, 21, 12); const h = buildHeatmap([new Date(2026, 9, 21, 12).toISOString()], today); if (h.cells.length !== 49) throw new Error('cells'); if (h.cells.find((c) => c.date === '2026-10-21')?.count !== 1) throw new Error('count'); const d = buildDayCounts(['2026-10-21', '2026-10-21']); if (d.maxCount !== 2) throw new Error('max'); if (bucketFor(2, 2) !== '4') throw new Error('bucket'); console.log('OK');"
```

Expected: `OK`.

- [ ] **Step 3: Typecheck**

Run (workdir `mobile`): `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 4: Commit (only if approved)**

```bash
git add mobile/src/lib/heatmap.ts
git commit -m "feat(mobile): add shared heatmap logic"
```

---

### Task 5: Mobile completion type fix

**Files:**
- Modify: `mobile/src/hooks/use-completions.ts`

**Interfaces:**
- Produces: `CompletionRow` includes `completedAt?: string`.
- The optimistic cache row includes `completedAt` when present.

- [ ] **Step 1: Update the row type**

Change:

```ts
export type CompletionRow = { storagePrefix: string; itemId: string };
```

to:

```ts
export type CompletionRow = { storagePrefix: string; itemId: string; completedAt?: string };
```

- [ ] **Step 2: Keep `completedAt` in the optimistic update**

In `useToggleCompletion`, replace:

```ts
        return input.completedAt
          ? [...rest, { storagePrefix: input.storagePrefix, itemId: input.itemId }]
          : rest;
```

with:

```ts
        return input.completedAt
          ? [
              ...rest,
              {
                storagePrefix: input.storagePrefix,
                itemId: input.itemId,
                completedAt: input.completedAt,
              },
            ]
          : rest;
```

- [ ] **Step 3: Typecheck**

Run (workdir `mobile`): `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 4: Commit (only if approved)**

```bash
git add mobile/src/hooks/use-completions.ts
git commit -m "fix(mobile): keep completedAt on completion rows"
```

---

### Task 6: Mobile `FireHeatmap` component

**Files:**
- Create: `mobile/src/components/calendar/fire-heatmap.tsx`

**Interfaces:**
- Consumes: `buildHeatmap`, `FIRE_COLORS` from `@/lib/heatmap`.
- Produces: `FireHeatmap({ dates }: { dates: string[] })`.

- [ ] **Step 1: Create the component**

Create `mobile/src/components/calendar/fire-heatmap.tsx`:

```tsx
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/text';
import { buildHeatmap, FIRE_COLORS } from '@/lib/heatmap';
import { colors, space } from '@/theme/tokens';

const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const CELL = 14;
const GAP = 3;

export function FireHeatmap({ dates }: { dates: string[] }) {
  const weeks = useMemo(() => {
    const heatmap = buildHeatmap(dates, new Date());
    return Array.from({ length: 7 }, (_, week) =>
      heatmap.cells.filter((cell) => cell.week === week),
    );
  }, [dates]);

  return (
    <View style={styles.wrap}>
      <View style={styles.grid}>
        <View style={styles.labels}>
          {WEEKDAY_LABELS.map((label, index) => (
            <AppText
              key={`${label}-${index}`}
              variant="overline"
              color={colors.textTertiary}
              style={styles.label}
            >
              {label}
            </AppText>
          ))}
        </View>
        {weeks.map((cells, week) => (
          <View key={week} style={styles.column}>
            {cells.map((cell) => (
              <View
                key={cell.date}
                accessible
                accessibilityLabel={`${cell.count} completion${cell.count === 1 ? '' : 's'} on ${cell.date}`}
                style={[styles.cell, { backgroundColor: FIRE_COLORS[Number(cell.bucket)] }]}
              />
            ))}
          </View>
        ))}
      </View>
      <View style={styles.legend}>
        <AppText variant="overline" color={colors.textTertiary}>
          Less
        </AppText>
        {FIRE_COLORS.map((color) => (
          <View key={color} style={[styles.swatch, { backgroundColor: color }]} />
        ))}
        <AppText variant="overline" color={colors.textTertiary}>
          More
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space.sm },
  grid: { flexDirection: 'row', gap: GAP },
  labels: { gap: GAP, marginRight: space.xs },
  label: { width: 10, height: CELL, lineHeight: CELL, fontSize: 9, textAlign: 'center' },
  column: { gap: GAP },
  cell: { width: CELL, height: CELL, borderRadius: 3 },
  legend: { flexDirection: 'row', alignItems: 'center', gap: 4, justifyContent: 'flex-end' },
  swatch: { width: 10, height: 10, borderRadius: 2 },
});
```

- [ ] **Step 2: Typecheck**

Run (workdir `mobile`): `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 3: Commit (only if approved)**

```bash
git add mobile/src/components/calendar/fire-heatmap.tsx
git commit -m "feat(mobile): add fire heatmap component"
```

---

### Task 7: Mobile calendar integration

**Files:**
- Modify: `mobile/src/app/calendar.tsx`

**Interfaces:**
- Consumes: `useCompletions` (Task 5).
- Consumes: `buildDayCounts`, `bucketFor`, `fireTint` (Task 4).
- Consumes: `FireHeatmap` (Task 6).

- [ ] **Step 1: Add imports**

At the top of `mobile/src/app/calendar.tsx`, add:

```ts
import { useCompletions } from '@/hooks/use-completions';
import { FireHeatmap } from '@/components/calendar/fire-heatmap';
import { buildDayCounts, bucketFor, fireTint } from '@/lib/heatmap';
```

- [ ] **Step 2: Add completions data**

After `const { data: plans = [], isLoading } = useSchedulePlans();` add:

```ts
const { data: completions = [] } = useCompletions();
```

- [ ] **Step 3: Compute activity dates and day counts**

After the `eventsByDate` `useMemo` block, add:

```ts
const activityDates = useMemo(() => {
  const dates: string[] = [];
  completions.forEach((row) => {
    if (row.completedAt) dates.push(row.completedAt);
  });
  for (const event of activePlan?.events ?? []) {
    if (event.completed) dates.push(event.date);
  }
  return dates;
}, [completions, activePlan]);

const dayCounts = useMemo(() => buildDayCounts(activityDates), [activityDates]);
```

- [ ] **Step 4: Render the heatmap**

Inside the grid `Card` (`<Card style={styles.gridCard}>`), before `<View style={styles.monthRow}>`, insert:

```tsx
<FireHeatmap dates={activityDates} />
```

- [ ] **Step 5: Tint the month cells**

Inside `cells.map((date) => { ... })`, after `const inMonth = ...;` add:

```ts
const count = dayCounts.counts.get(key) ?? 0;
const bucket = bucketFor(count, dayCounts.maxCount);
```

In the cell `Pressable` style array, add `fireTint(bucket)` before the selected style:

```tsx
style={[
  styles.cell,
  !inMonth && styles.cellDim,
  fireTint(bucket),
  key === selectedDate && styles.cellSelected,
]}
```

- [ ] **Step 6: Typecheck, lint, and bundle**

Run (workdir `mobile`): `npx tsc --noEmit`
Expected: PASS.

Run (workdir `mobile`): `npx expo lint`
Expected: PASS (0 errors; existing warnings are acceptable).

Run (workdir `mobile`): `npx expo export --platform android`
Expected: bundle succeeds.

- [ ] **Step 7: Manual verification**

Start the app (workdir `mobile`): `npx expo start`
Open the Calendar screen. Verify:
- The fire heatmap renders above the month grid.
- Toggling an event updates the heatmap and month tint immediately (optimistic + invalidation).
- Month navigation keeps tints aligned to the correct dates.
- Future days are untinted; the selected cell keeps its accent border.

- [ ] **Step 8: Commit (only if approved)**

```bash
git add mobile/src/app/calendar.tsx
git commit -m "feat(mobile): show fire heatmap on calendar"
```

---

### Task 8: Final verification

- [ ] **Step 1: Web checks**

Run: `npm run typecheck`
Expected: PASS.

Run: `npm run lint`
Expected: PASS.

Run: `npm test`
Expected: PASS (including the new `buildDayCounts`, `bucketFor`, and `fireTint` tests).

- [ ] **Step 2: Mobile checks**

Run (workdir `mobile`): `npx tsc --noEmit`
Expected: PASS.

Run (workdir `mobile`): `npx expo lint`
Expected: PASS.

Run (workdir `mobile`): `npx expo export --platform android`
Expected: bundle succeeds.

- [ ] **Step 3: Report**

Summarize:
- Files changed.
- Exact commands run and their results.
- Manual checks performed.
- Note that Stage 2 (HeroUI web) and Stage 3 (HeroUI Native) are separate plans.

---

## Self-Review

**Spec coverage (Stage 1):**
- Shared `buildHeatmap` logic — Task 1 + Task 4.
- Fire palette — Task 2 + Task 4.
- Web heatmap + month tint — Task 3.
- Mobile heatmap + month tint — Task 6 + Task 7.
- Data merge (calendar events + roadmap completions) — Task 3 + Task 7.
- Mobile `completedAt` typing — Task 5.
- Verification — Task 8.

**Placeholder scan:** no TBD/TODO; every code step includes the actual code.

**Type consistency:** `HeatmapBucket` is shared by `bucketFor`, `fireTint`, and `buildHeatmap`; `CompletionRow.completedAt` is used by Task 7; `FIRE_COLORS` is `string[]` in both `fire-heatmap.ts` and the `ActivityHeatmap` `colors` prop.
