# Bug: `projects-data` exceeds localStorage quota on `/projects`

## Symptom

Visiting `https://prodigydevs.vercel.app/projects` throws:

```
Something went wrong
Failed to execute 'setItem' on 'Storage': Setting the value of 'projects-data' exceeded the quota.
```

The page is wrapped in an `ErrorBoundary`, so the whole Projects screen is replaced
by the fallback "Something went wrong" UI instead of rendering.

## Environment

- Page: `src/app/(dashboard)/projects/page.tsx`
- Storage key: `projects-data` (`STORAGE_KEYS.PROJECTS_DATA`)
- Browser `localStorage` quota: ~5 MB per origin (varies by browser; Chrome ~5 MB,
  Safari ~5 MB, Firefox ~10 MB shared)
- Persistence model: MongoDB is the source of truth; `localStorage` is a fallback
  cache used only when the DB query returns nothing.

## Root cause

The `Project` objects held in React state carry **base64-encoded binary blobs**:

- `architectureImage` — a data URL produced by `FileReader.readAsDataURL` when the
  user uploads an architecture diagram (`page.tsx:607-613`).
- `docs[].url` — data URLs produced the same way for every attached document
  (`page.tsx:632-641`).

Base64 inflates binary data by ~33%. A single 2 MB screenshot becomes a ~2.7 MB
string; a few uploads (or one PDF) exceed the entire 5 MB origin budget.

Two effects then serialize the **entire** projects array — blobs included — into
`localStorage`:

```ts
// page.tsx:305-318 — DB data arrives, cache it
React.useEffect(() => {
  if (!mounted) return;
  if (projectsData?.projects?.length) {
    setProjects(projectsData.projects as Project[]);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projectsData.projects)); // throws
    return;
  }
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try { setProjects(JSON.parse(saved)); } catch {}
  }
}, [mounted, projectsData, userEmail]);

// page.tsx:320-323 — any state change re-persists
React.useEffect(() => {
  if (!mounted) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects)); // throws
}, [projects, mounted]);
```

When the serialized string exceeds quota, `localStorage.setItem` throws a
`QuotaExceededError`. The call is **not** wrapped in `try/catch`, and it runs inside
a `useEffect`, so the exception propagates to the `ErrorBoundary` and blanks the page.

This page is the only place in the app that writes base64 binary data to
`localStorage`; every other storage key holds small JSON (progress maps, notes,
flags), which is why only `/projects` breaks.

## Data flow

```
User uploads image/PDF
        │
        ▼
FileReader.readAsDataURL(file)          (page.tsx:610, 635)
        │  → "data:image/jpeg;base64,<...multi-MB...>"
        ▼
formArchImage / formDocs state
        │
        ▼
saveProject() builds Project { architectureImage, docs:[{url}] }   (page.tsx:349-363)
        │
        ├─► setProjects(...)                 → React state
        ├─► createProject.mutate / updateProject.mutate → MongoDB (intended home)
        └─► useEffect serializes ALL projects → localStorage  ← quota blows up
```

The DB write is fine (MongoDB document limit is 16 MB and binary lives there by
design in this app). The failure is exclusively the `localStorage` mirror.

## Reproduction

1. Log in and open `/projects`.
2. Create or edit a project.
3. Upload an architecture diagram (a few MB) and/or attach a PDF document.
4. Save.
5. `localStorage.setItem('projects-data', ...)` throws → ErrorBoundary renders
   "Something went wrong".

Reproduces reliably once the combined base64 payload crosses the origin quota; it
persists across reloads because the DB keeps returning the large project, and the
cache write throws again on every mount.

## Impact

- `/projects` becomes unusable (full-screen error) for any account holding
  image/doc attachments.
- Because the write throws on mount, the user cannot even see or delete the
  offending project from the UI.
- Data itself is not lost — it still exists in MongoDB — but the screen is bricked.

## Fix

Stop mirroring binary blobs into `localStorage`. The cache should hold lightweight
metadata only; the DB remains authoritative for images and documents.

`saveProjectsCache(projects)`:

1. Try the full serialization first (preserves blobs when they happen to fit).
2. On failure, retry with `architectureImage` and `docs` stripped from every
   project, keeping all text/metadata fields.
3. If even the stripped write fails, swallow the error — a cache miss is
   acceptable, a crashed page is not.

Both write sites (`page.tsx:310` and `page.tsx:322`) route through the helper.
The read/fallback path is unchanged: `architectureImage` and `docs` are optional,
so a cached copy without them degrades gracefully (text and status still restore;
images/documents load from the DB when online).

### Why not just `try/catch` the write

A bare `try/catch` stops the crash but silently drops the **entire** cache, so the
offline fallback loses all projects. Stripping only the blobs keeps the useful text
data cached while still respecting the quota. It is the smallest change that both
fixes the crash and preserves intended behavior.

### Why not move blobs to object storage now

Uploading attachments to S3 (the repo already has `@aws-sdk/client-s3`) and storing
only URLs is the correct long-term design, but it is a larger change touching the
upload flow, API routes, and model. It is out of scope for this fix and should be a
follow-up.

## Verification

- Unit test: stripped output omits `architectureImage` and `docs`, retains
  `name`, `status`, `technologies`, `features`.
- Manual: attach a >5 MB image, save, confirm no error, confirm project persists
  via MongoDB, and confirm the text fields still restore from cache when the DB
  query is unavailable.
- `npm run typecheck` and `npm run lint` pass.

## Prevention

- Treat `localStorage` as small-JSON only; never persist base64 media there.
- Any future `localStorage.setItem` of user-controlled or file-derived data should
  be guarded or size-checked.
- Longer term, move project attachments to object storage and keep only URLs in
  the DB and cache.
