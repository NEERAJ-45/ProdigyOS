# Fire Heatmap + HeroUI Calendar Wiring — Design

- **Status:** Approved
- **Date:** 2026-12-02
- **Surfaces:** Web dashboard calendar (`/plan/calendar`) and mobile calendar screen
- **Approach:** Staged — heatmap first on both apps, then HeroUI web, then HeroUI Native

## Goal

Give both calendars the user's "fire" idea: a streak heatmap where each day glows like an ember and gets brighter as more items are completed that day. The heatmap and month-cell glow must use the **same logic** as the existing web analytics heatmap.

## Non-goals

- Do not rebuild the calendar grids with HeroUI's `Calendar` in Stage 1.
- Do not migrate mobile to HeroUI Native's paid `Calendar` (Pro package).
- Do not change the analytics page's heatmap palette in Stage 1.
- No new database fields or API routes.

## Decisions (confirmed with user)

| Question | Decision |
| --- | --- |
| What is "fire"? | Streak heatmap: each day glows like an ember; brighter = hotter (more completions) |
| Which apps? | Both mobile and web calendars |
| Data source? | Calendar completed events **+** roadmap topic completions |
| Placement? | **Both** — 7-week heatmap above the month grid **and** tint the month cells |
| Approach? | Staged (heatmap first, then HeroUI) |

## Shared logic

### Heatmap algorithm

Reuse the existing `buildHeatmap(dates, today)` in `src/lib/analytics-charts.ts`:

- 7 weeks × 7 days, columns = weeks, rows = Sun–Sat.
- Buckets `0–4` computed by `bucketFor(count, maxCount)` using ratios `<0.25 / <0.5 / <0.75 / else`.
- Future days are forced to count `0`.
- `dates` accepts `YYYY-MM-DD` or any parseable date string; it is normalized to a local day key.

Add two small pure helpers to the same file so the month cells use identical thresholds:

```ts
export function bucketFor(count: number, maxCount: number): HeatmapBucket
export function buildDayCounts(dates: string[]): { counts: Map<string, number>; maxCount: number }
```

- `bucketFor` is the existing private function, exported.
- `buildDayCounts` counts all activity dates (not limited to the 7-week window) and returns the global max, so month cells outside the heatmap window bucket correctly.
- `buildHeatmap` reuses the `counts` map from `buildDayCounts` but keeps its own window-local `maxCount` (behavior unchanged).
- Heatmap buckets therefore normalize against the 7-week window; month cells normalize against the global max. Both use the same `bucketFor` thresholds.

### Mobile copy

The mobile app is a separate package, so copy the same code to `mobile/src/lib/heatmap.ts`:

- `HeatmapBucket`, `HeatmapCell`, `HeatmapData` types.
- `bucketFor`, `buildDayCounts`, `buildHeatmap`.
- Same constants (`HEATMAP_WEEKS = 7`, `DAY_LABELS`, `MONTHS`).

The copy must stay byte-for-byte equivalent in logic to the web version.

### Fire palette

Single constant used by the heatmap and the month tint:

```ts
export const FIRE_COLORS = [
  '#1c1917', // 0 — cold ash
  '#451a03', // 1 — ember
  '#9a3412', // 2 — burnt orange
  '#ea580c', // 3 — orange
  '#fbbf24', // 4 — hot amber
] as const;
```

- Heatmap cells use the full color.
- Month cells use the same color at low alpha (e.g. `22`–`33` hex alpha) plus a border; bucket `4` adds a subtle glow.
- The legend reads "Less → More" with the five swatches.

### Activity dates (data collection)

`activityDates` is a flat list of date strings:

1. **Roadmap completions** — `completedAt` from the completions API.
2. **Calendar events** — `event.date` for every event with `completed: true`.

**Web** (`src/app/(dashboard)/plan/calendar/page.tsx`):

- `useAllCompletionsQuery()` → `data[].completedAt`.
- localStorage roadmap completions — mirror the analytics page: iterate `ROADMAPS`, read `rm.storageKey`, parse `Record<string, string>`, collect values.
- `useSchedulePlansQuery()` → completed events' `date`.
- Combine and pass to `buildHeatmap` / `buildDayCounts`.

**Mobile** (`mobile/src/app/calendar.tsx`):

- `useCompletions()` → `data[].completedAt` (requires the type fix below).
- `useSchedulePlans()` → completed events' `date`.
- Combine and pass to the mobile copy of `buildHeatmap` / `buildDayCounts`.

### Completion type fix (mobile)

`mobile/src/hooks/use-completions.ts`:

- `CompletionRow` gains `completedAt?: string`.
- The optimistic update in `useToggleCompletion` must include `completedAt: input.completedAt` when adding a row, so the heatmap updates immediately after a toggle.
- The API already returns `completedAt`; no server change.

## UX specification

### 7-week heatmap (both apps)

- Positioned above the month grid inside the calendar card.
- 7 columns (weeks) × 7 rows (weekdays), same as the web analytics heatmap.
- Web: reuse the existing chart labels (week labels under columns, weekday labels on the left). Mobile: weekday initials only; omit week labels to save horizontal space.
- Cell size: web inherits `ActivityHeatmap` (height 168, responsive width); mobile ~14–16 px with 3 px gaps.
- Tooltip / accessibility: each cell exposes `"<count> completions on <date>"` (web chart tooltip; mobile `accessibilityLabel`).
- Empty state: an all-cold grid is still shown; no extra empty-state copy.
- Legend: "Less [5 swatches] More".

### Month-cell glow

- For each day cell, look up `counts.get(dayKey) ?? 0` and `bucketFor(count, maxCount)`.
- Bucket `0`: unchanged (`bg-card`).
- Buckets `1–4`: set an inline background tint from `FIRE_COLORS[bucket]` at low alpha (web `rgba(...,0.12–0.22)`, mobile hex alpha `22`–`33`) and a border in the same color at higher alpha.
- Bucket `4`: add a soft glow — web `boxShadow: '0 0 12px rgba(251,191,36,0.35)'`; mobile `shadowColor`/`shadowOpacity` (iOS) and `elevation` (Android) or a subtle border.
- Future days: no tint.
- Text contrast: keep the tint at low alpha so the existing day number and event chips stay readable. The existing `done/total` text stays event-only (it is not the heatmap count).

## Web implementation

Files:

- `src/lib/analytics-charts.ts` — export `bucketFor`; add `buildDayCounts`; refactor `buildHeatmap` to use it.
- `src/components/charts/activity-heatmap.tsx` — add optional `colors?: readonly string[]` (default current palette) used by the chart color range and legend. Keep the existing analytics usage unchanged.
- `src/components/charts/fire-heatmap.tsx` (new, tiny) — wrapper that renders `ActivityHeatmap` with `FIRE_COLORS`; or pass `colors` directly at the call site. Prefer the call-site prop to avoid a new file.
- `src/app/(dashboard)/plan/calendar/page.tsx`:
  - Add `useAllCompletionsQuery`, `ROADMAPS`, and the local-completions effect.
  - Build `activityDates` with `useMemo`.
  - Build `heatmap` and `dayCounts` with `useMemo`.
  - Render the heatmap card above the month grid (only when `activePlan` exists, same as the grid).
  - Apply the bucket tint/border/glow to the month `motion.button` via inline `style`; keep the existing classes and `ring` selected state.

Data note: the calendar page already uses `useSchedulePlansQuery`; `plans` contains the events. Use the same `eventsByDate` source.

## Mobile implementation

Files:

- `mobile/src/lib/heatmap.ts` (new) — shared-logic copy + `FIRE_COLORS`.
- `mobile/src/hooks/use-completions.ts` — add `completedAt` to `CompletionRow` and the optimistic row.
- `mobile/src/components/calendar/fire-heatmap.tsx` (new) — 7×7 `View` grid, `FIRE_COLORS`, legend, `accessibilityLabel`.
- `mobile/src/app/calendar.tsx`:
  - Add `useCompletions`.
  - Build `activityDates`, `heatmap`, and `dayCounts` with `useMemo`.
  - Render `<FireHeatmap />` above the month grid inside the calendar card.
  - Apply the bucket tint/border/glow to each day cell's style (merge with existing `styles.cell`).
  - Keep the existing event chips, `done/total`, selected state, and gestures unchanged.

## Staged rollout

### Stage 1 — Fire heatmap (both apps)

1. Web: shared helpers + `ActivityHeatmap` `colors` prop + calendar data merge + heatmap card + month tint.
2. Mobile: heatmap lib + completion type fix + `FireHeatmap` + calendar data merge + month tint.
3. Verify both.

### Stage 2 — HeroUI on web

- Install `@heroui/react` (framer-motion is already installed).
- Add `HeroUIProvider` in a client provider component and wrap the app in `src/app/layout.tsx` (inside `QueryProvider`, around `ProfileProvider`/children).
- Update `tailwind.config.ts`: add `heroui()` plugin and the `./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}` content path.
- Restyle the calendar's new surfaces: heatmap card, header buttons, plan tabs (`Card`, `Button`, `Chip`). Keep the custom month grid and existing dialogs.
- Do **not** replace the month grid with HeroUI `Calendar` in this stage.

### Stage 3 — HeroUI Native on mobile

- Install `heroui-native@1.1.1` (supports Expo SDK 58 / RN 0.88.1 / Reanimated 4.7.1 / Gesture Handler 3.3.0, which match the app) + Uniwind + Tailwind v4:
  - `npx expo install heroui-native`, `npm i tailwindcss uniwind tailwind-variants tailwind-merge` — pin to the versions required by `heroui-native`'s peer deps.
  - Create `mobile/src/global.css` with `@import 'tailwindcss'; @import 'uniwind';`.
  - Import `../global.css` in `mobile/src/app/_layout.tsx` (not the entry `index.js`).
  - Create `mobile/metro.config.js` with `withUniwindConfig(config, { cssEntryFile: './src/global.css', dtsFile: './src/uniwind-types.d.ts' })` as the outermost wrapper.
  - Wrap the root layout with `HeroUINativeProvider`.
- Restyle the calendar's new surfaces (`Card`, `Button`, `Checkbox`, `Input`). Keep the custom month grid and existing gestures.
- Run `npx expo start --clear` once to generate Uniwind typings; then typecheck/lint/export.
- Rollback point: the Uniwind migration is isolated to config + provider + the calendar's new surfaces. If it destabilizes the app, revert Stage 3 without touching Stage 1.

## Verification

Web:

- `npm run typecheck`
- `npm run lint`
- `npx vitest run src/lib/__tests__/analytics-charts.test.ts` (extend with `buildDayCounts`/`bucketFor` cases)
- Manual: `/plan/calendar` shows the fire heatmap; today's count matches the analytics page; month cells tint; selecting a day still works.

Mobile:

- `npx tsc --noEmit`
- `npx expo lint`
- `npx expo export --platform android`
- Manual: calendar shows the fire heatmap; toggling an event updates the heatmap/cell immediately (optimistic + invalidation); month navigation keeps tints correct.

## Risks

- **Uniwind / Tailwind v4 migration (Stage 3):** the previous gluestack/NativeWind attempt was reverted. Staging keeps the feature shippable without it; Stage 3 is isolated and revertible.
- **Tailwind config conflict (Stage 2):** HeroUI's plugin/content path can conflict with the existing theme. Keep the change additive and verify the dashboard visually.
- **Month-cell readability:** low-alpha tint + border only; do not tint text. Verify both light/dark (the app is dark-first).
- **Timezone:** `completedAt` is UTC ISO; `buildHeatmap` normalizes to local day keys, matching analytics. No change.
- **Data duplication:** web mirrors the analytics merge logic rather than refactoring analytics. Acceptable for Stage 1; a shared hook can be extracted later if a third consumer appears.

## Out of scope

- Analytics page palette change (the fire palette is calendar-only).
- HeroUI `Calendar` / `Agenda` (Pro on mobile; not needed for the heatmap).
- Server-side aggregation or new API endpoints.
- Streak count text / badges beyond the existing streak UI.
