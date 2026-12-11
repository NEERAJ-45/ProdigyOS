# Mobile "Coming Next" Screens — Design

**Date:** 2026-12-08
**Status:** Approved
**Surface:** `mobile/` Expo app (SDK 58, Expo Router, RN 0.88.1)
**Source of truth:** web dashboard pages in `src/app/(dashboard)/*`

## Goal

Complete the seven screens listed under "Coming next" in `mobile/src/app/more.tsx` at web parity:

1. Analytics
2. Patterns
3. Projects
4. Tasks
5. Focus timer
6. Weekly review
7. History

## Decisions

| Question | Decision |
|---|---|
| Scope | Finish the seven "Coming next" screens (not all web features) |
| Fidelity | Full web parity per screen, including import/export, file uploads, document viewing, notes/bookmarks, date handling |
| Navigation | Follow the existing structure: Expo Router `Stack`, custom `Dock`, `ScreenShell`, More as the entry hub |
| Data | Local-first + server sync (mirror web), matching Daily/Revision patterns |

## Non-goals

- Porting web features not in the seven screens (Chat, Docs, Books, Interviews, Mastery, Career, AI, Sticky Notes, Study Plan canvas, etc.).
- A navigation rewrite (tabs/nested navigators).
- Bundling the large ambient audio files (58–188 MB each).

## Architecture

### Navigation

Keep the current custom navigation:

- `mobile/src/app/_layout.tsx` stays a `Stack` with `headerShown: false`.
- Top-level pushed screens (`/analytics`, `/patterns`, `/projects`, `/tasks`, `/focus`, `/weekly`, `/history`) render `ScreenShell` (which includes the `Dock`) plus a back button and `ScreenHeader`, mirroring `mobile/src/app/calendar.tsx`.
- Detail routes (`/patterns/[pattern]`, `/patterns/striver/[day]`, `/patterns/company/[slug]`, `/patterns/custom/[slug]`) use `SafeAreaView` + `FlatList` + back button, mirroring `mobile/src/app/roadmaps/[slug].tsx`.
- `mobile/src/app/more.tsx` becomes a grouped hub. Rows call `router.push`. Keep the account card. Remove the "Coming next" placeholders.
- Typed routes are enabled (`app.json` → `experiments.typedRoutes`), so every `Href` must resolve.

### Shared foundation

**HTTP/auth:** reuse `mobile/src/api/client.ts` (`apiGet`/`apiSend`, cookie session). No new auth. Requests that mirror web may include `userEmail`/`x-user-email`, but server ownership comes from the session.

**Local store:** reuse `mobile/src/lib/store.ts` (`readJson`/`writeJson`, expo-sqlite kv-store). Keys mirror web:

- `completion-local` — merged local completion rows (new)
- `projects-data` — projects cache, blobs stripped
- `samundar-tasks` — tasks array
- `revision-scheduler-items` — existing
- `completed-<storagePrefix>`, `notes-<storagePrefix>`, `<storagePrefix>-bookmarks`, `<storagePrefix>-custom-problems` — pattern progress
- `focus-settings`, `focus-tasks` — focus screen state

**Ported pure logic** (DOM-free, copy into `mobile/src/lib/`):

- `analytics-charts.ts` → `buildHeatmap`, `buildWeeklyActivity`, bucket helpers
- `tasks/task-tree.ts` → `mobile/src/lib/task-tree.ts`
- `tasks/task-import.ts` → `mobile/src/lib/task-import.ts`
- `bulk-import.ts` → `mobile/src/lib/bulk-import.ts` (uses `xlsx`)

**Static data copies** (so Patterns works offline):

- `samundar-data/leetcode-by-pattern.json` → `mobile/src/data/leetcode-by-pattern.json`
- `src/data/striver-sheet.ts` → `mobile/src/data/striver-sheet.ts`
- `src/data/company-dsa.ts` → `mobile/src/data/company-dsa.ts`

**Dependencies** (add with `npx expo install` unless noted):

- `expo-document-picker`, `expo-file-system`, `expo-sharing`, `expo-clipboard`, `expo-image-picker`, `expo-notifications`
- `xlsx` via `npm i xlsx` (pure JS; already used on web)
- `react-native-webview` for problem descriptions if supported by the running build; otherwise fall back to sanitized plain text

**Completion local-first change:** extend `mobile/src/hooks/use-completions.ts`:

- Read server rows plus `completion-local`.
- Toggle writes to `completion-local` immediately, then POSTs when signed in.
- Merge policy: union by `storagePrefix:itemId`; server `completedAt` wins when present.
- This also makes `roadmaps` progress work signed-out.

### Shared UI

Reuse `ScreenShell`, `ScreenHeader`, `FadeInSection`, `SectionHeader`, `ListRow`, `Card`, `Badge`, `ProgressBar`, `IconButton`, `TextField`, `Chip`, `Checkbox`, `Button`, `AppText`, and `theme/tokens.ts`. Add only:

- `SegmentedControl` / tab row (for Patterns and Tasks filters)
- `BottomSheet`-style modal wrapper if the existing `Modal` usage repeats
- A neutral activity heatmap that reuses `buildHeatmap` (the calendar's fire heatmap is visually specific)
- A simple bar chart built from `View`s

## Screen specs

### 1. Analytics — `/analytics`

Read-only. Data: `useCompletions()` (now local-first), `useSchedulePlans()`, static roadmap totals from `mobile/src/data/roadmaps.ts`.

Layout top to bottom:

1. Header + `"{done} of {total} topics completed ({pct}%)"`.
2. Six KPI cards in a 2-column grid: Topics Done, Current Streak, Active Days, Completion Rate, Calendar Done, Overdue Plans. Tapping opens a modal with explanation and a CTA navigation.
3. Activity calendar: 7-week heatmap from `buildHeatmap(completionDates)`. `completionDates` = local completion dates + server `completedAt` + completed schedule-event dates.
4. Weekly Activity bars (last 8 weeks) and Category Progress (per-roadmap horizontal bars), stacked.
5. Calendar Plan Progress: per-plan done/total progress bars.
6. Needs Attention (bottom 5) and Strongest Areas (top 5).
7. All Roadmaps: expandable grouped list with done/total per roadmap.

States: spinner while either query loads; empty copy for no plans and no completions; retry on error.

### 2. Patterns — `/patterns` and sub-routes

Tabs: Patterns, Striver, Custom, Companies. Search is debounced 300ms; lists use local pagination or infinite scroll.

Patterns tab:

- Bundled `leetcode-by-pattern.json` (35 patterns). Card rows: name, description, easy/medium/hard counts, total. Tap → `/patterns/[pattern]`.
- Detail: problems list grouped by difficulty. Each row: checkbox (solve), bookmark, note, completion date, external link, description button. Progress `solved/total`. Bookmarked-only filter.
- Problem description: `GET /api/leetcode?slug=<slug>` → sanitized HTML rendered in a WebView modal; fallback to plain text. External link opens via `Linking`.

Striver tab:

- Bundled `striver-sheet.ts` (27 days, 191 problems). Search over topic/day. Tap → `/patterns/striver/[day]` problems list with the same row actions.

Companies tab:

- Bundled `company-dsa.ts` (35 companies, shared 50 questions). Search over name/tricks. Tap → `/patterns/company/[slug]` showing tricks + questions. Header button opens the company DSA drive link.

Custom tab:

- `GET/POST/DELETE /api/db/custom-roadmaps` (session-backed). List custom roadmaps; add via pasted JSON or import (CSV/TSV/TXT/XLSX); delete with `Alert.alert` confirm. Tap → `/patterns/custom/[slug]` questions list.

Progress and content:

- Local-first maps under the exact web keys, synced to `/api/db/completions`, `/api/db/notes`, `/api/db/problem-bookmarks`, `/api/db/custom-topics`.
- Completion date picker: use the existing `YYYY-MM-DD` `TextField` pattern (calendar/revision) to avoid a native date module; store full ISO.
- Exports: CSV/text written with `expo-file-system`, shared via `expo-sharing`; copy via `expo-clipboard`. Import reads files with `expo-document-picker` + `expo-file-system`; Excel parsed with `xlsx`.

States: loading spinner, "No patterns match your search", error + retry, signed-out prompt for Custom tab.

### 3. Projects — `/projects`

Data: `GET/POST/PUT/DELETE /api/db/projects`. Local cache `projects-data` (fallback when API returns empty/offline). Optimistic local updates, then mutate when signed in.

Layout:

1. Header + Add Project.
2. Four stat cards: Total, In Progress, Completed, Concepts.
3. Search + status chips: All, Idea, In Progress, Completed, Maintaining, Archived.
4. Project cards: name, description, status badge, tech chips, first 3 features (expand), feature progress `done/total`, linked concepts, Details. Tap toggles expansion; Details opens a modal.
5. Detail modal sections: Vision, Architecture (+ image), Documents, Lessons, Technologies.
6. Edit modal: name, status, description, technologies, features (checkbox + name + delete + add), vision, architecture, architecture image, documents, lessons, linked concepts. Image via `expo-image-picker`; documents via `expo-document-picker`; store base64 data URLs.
7. Delete confirm via `Alert.alert`.

Cache safety: strip `architectureImage` and `docs` before writing cache (SQLite size). Document rows open by writing the base64 to a cache file and sharing it with `expo-sharing`; images render inline via `expo-image`.

States: mount spinner, empty "No projects yet", filter-empty, signed-out prompt; mutation errors surfaced inline.

### 4. Tasks — `/tasks`

Data: whole-array `GET/POST /api/db/tasks`; local key `samundar-tasks`. Sync model matches web:

- Render local immediately.
- On first pull, push local if dirty; otherwise pull non-empty remote.
- While dirty and signed in, POST debounced 2s. Retry on AppState foreground / reconnect.
- No rollback; edits stay local if the push fails.

Layout:

1. Header + Import + New Task.
2. Three stat cards: Todo, In Progress, Done.
3. Add form: title, description, priority, category (General, DSA, System Design, Core CS, Project, Revision, Interview Prep), due date (text `YYYY-MM-DD`), Add/Cancel.
4. Import modal: TEXT / CSV / JSON, paste area and file picker.
5. Filters: search, status, priority, `filtered/total`.
6. Recursive task list: status toggle cycle `todo → in-progress → done → todo`; title/description; badges; dates; edit (title/description); delete; subtask rows with expand/collapse, checkbox, inline rename, duplicate, delete, done/total progress, nested add.

Port `task-tree.ts` and `task-import.ts` unchanged. Activity logging: `POST /api/db/activity` on create/delete/status change with `{ text }`.

States: mount spinner, empty list, filter-empty, import parse errors via inline text, signed-out notice.

### 5. Focus — `/focus`

Dedicated screen. Upgrade `mobile/src/hooks/use-pomodoro.ts`:

- Modes: focus, short break, long break.
- Durations default 25/5/15 with settings (focus 1–60, breaks 1–30).
- `autoStart` default true; after focus, advance to long every 4th round, otherwise short; after break, return to focus.
- Round counter and four cycle dots.
- Task list: add, select active, toggle done, `pomodoros/estimate`, adjust estimate 1–12, delete. Persist `focus-tasks` and `focus-settings`.
- Session completion: haptic (existing) + `expo-notifications` local notification.
- Progress ring with `react-native-svg` (already installed).
- Start/pause/reset.

Ambient audio + music:

- Stream from `${API_BASE}/audio/ambient/{rain,jazz,lofi}.m4a` via `expo-audio`; never bundle.
- Ambient toggles for rain/ocean/wind/fire with per-sound volume; ocean/wind/fire map to available files or are disabled with a clear label.
- Docked mini player: play/pause/next/scrub, non-draggable.
- All audio failures degrade to disabled controls with a short inline message.

Daily keeps a compact timer card that shares the upgraded hook (mode + rounds changes propagate).

States: no async loading; empty "No tasks yet"; audio error copy; no auth required.

### 6. Weekly — `/weekly`

Data: `useSchedulePlans()` + `useUpdateScheduleEvent()` with `withPendingToggles` for optimistic checkboxes.

Layout:

1. Header: `"Weekly plans"` + range `MMM d, yyyy – MMM d, yyyy`.
2. Seven Mon–Sun sections. Each: date, "Today" marker, event rows (checkbox, title with strikethrough when completed, start time). Empty day → "Open day".
3. Link to Calendar.
4. Inline save error + retry hint.

No local store; the schedule API is the source. States: loading, error + retry, "No sessions planned this week".

### 7. History — `/history`

Data: `GET /api/db/activity` (server caps 200, newest first); `DELETE /api/db/activity` clears all.

Layout:

1. Header "Activity".
2. Clear Activity History button, visible only when entries exist; `Alert.alert` confirm.
3. `SectionList` grouped by calendar day, emerald dot + text + relative time.
4. Pull to refresh.
5. Empty state: "No activity yet" + explanatory copy.

States: loading spinner, empty, error + retry; mutation error surfaced inline.

### 8. More hub — `/more`

Replace the flat "Coming next" list with grouped rows:

- Insights: Analytics, History
- Plan: Weekly, Focus
- Work: Projects, Tasks
- Practice: Patterns

Each row navigates; keep the account/sign-in card. The dock stays five items.

## Phasing

1. **Foundation:** dependencies, ported libs, static data, local completions, More hub links, shared components, test script.
2. **Read screens:** Weekly, History, Analytics.
3. **Work screens:** Focus, Tasks.
4. **Projects.**
5. **Patterns:** list + drill-down first, then notes/bookmarks/dates, then custom + import/export, then descriptions.

Each phase ends with typecheck, lint, tests, and a commit.

## Testing and verification

- Add `"test": "node --experimental-strip-types --test tests/*.test.mjs"` to `mobile/package.json`.
- New unit tests:
  - `analytics-charts` (heatmap 49 cells, buckets, weekly points)
  - `task-tree` (normalize, toggle cascade, counts)
  - `task-import` (text/CSV/JSON parsing)
  - `bulk-import` (CSV/text detection and parse; xlsx smoke)
  - completion merge (local + server union, toggle rollback)
  - weekly grouping (Mon-start, today, sort by time)
- Commands per phase:
  - `cd mobile && npx tsc --noEmit`
  - `cd mobile && npx expo lint`
  - `cd mobile && npm test`
- Manual: `npx expo start`, walk each screen signed in and signed out.
- Build check: `cd mobile && npx expo export --platform android`.
- Final: root `npm run typecheck && npm run lint && npm test` to prove web is untouched.

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| Session cookie not accepted on device for new endpoints | Verify each endpoint with the existing login on a device early in Phase 2; fall back to local cache and a clear sign-in prompt |
| Expo SDK 58 FileSystem API changes | Read the SDK 58 docs before coding; use the current `File`/`Directory` API or `expo-file-system/legacy` |
| `xlsx` bundle/compatibility | Lazy-load only in import paths; CSV/TXT remain functional without it |
| WebView unavailable in current build | Sanitize + render plain text fallback; require a dev build if rich HTML is essential |
| Large base64 docs in SQLite | Strip blobs from cache; write to files only when opening |
| Audio host unreachable | Disable audio controls with inline copy; timer unaffected |
| React Compiler constraints | Keep components pure; no prop mutation; follow existing screen patterns |
| Typed routes | Build routes before referencing them; use literal `Href` strings |

## File map (expected)

New:

- `mobile/src/app/analytics.tsx`
- `mobile/src/app/patterns.tsx`
- `mobile/src/app/patterns/[pattern].tsx`
- `mobile/src/app/patterns/striver/[day].tsx`
- `mobile/src/app/patterns/company/[slug].tsx`
- `mobile/src/app/patterns/custom/[slug].tsx`
- `mobile/src/app/projects.tsx`
- `mobile/src/app/tasks.tsx`
- `mobile/src/app/focus.tsx`
- `mobile/src/app/weekly.tsx`
- `mobile/src/app/history.tsx`
- `mobile/src/hooks/use-projects.ts`
- `mobile/src/hooks/use-tasks.ts`
- `mobile/src/hooks/use-history.ts`
- `mobile/src/hooks/use-custom-roadmaps.ts`
- `mobile/src/hooks/use-pattern-progress.ts`
- `mobile/src/lib/analytics-charts.ts`
- `mobile/src/lib/task-tree.ts`
- `mobile/src/lib/task-import.ts`
- `mobile/src/lib/bulk-import.ts`
- `mobile/src/data/leetcode-by-pattern.json`
- `mobile/src/data/striver-sheet.ts`
- `mobile/src/data/company-dsa.ts`
- `mobile/src/components/charts/activity-heatmap.tsx`
- `mobile/src/components/charts/weekly-bars.tsx`
- `mobile/src/components/ui/segmented-control.tsx`
- `mobile/tests/*.test.mjs` (new pure-logic tests)

Modified:

- `mobile/src/app/more.tsx` — grouped hub
- `mobile/src/hooks/use-completions.ts` — local-first merge
- `mobile/src/hooks/use-pomodoro.ts` — three modes, rounds, settings, persistence, notifications
- `mobile/src/app/daily.tsx` — adapt to upgraded timer hook
- `mobile/package.json` — deps + test script
- `mobile/app.json` — plugin entries if required by added Expo modules
