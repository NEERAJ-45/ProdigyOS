import { useCallback, useEffect, useRef, useState } from 'react';

import { apiGet, apiSend } from '@/api/client';
import type { ProblemItem, ProblemListSpec } from '@/lib/patterns';
import { readJson, writeJson } from '@/lib/store';

const LOCAL_KEY = 'problem-sync';

type Extra = {
  notes: Record<string, string>;
  bookmarks: Record<string, boolean>;
  custom: ProblemItem[];
};

type Store = Record<string, Extra>;

type NotesResponse = {
  dbConnected: boolean;
  data?: { storagePrefix: string; itemId: string; note?: string }[];
};

type BookmarksResponse = {
  dbConnected: boolean;
  data?: { storagePrefix: string; itemId: string }[];
};

type CustomResponse = {
  dbConnected: boolean;
  data?: {
    storagePrefix: string;
    id: number;
    title: string;
    difficulty?: string;
    link?: string;
  }[];
};

const EMPTY: Extra = { notes: {}, bookmarks: {}, custom: [] };

export function useProblemSync(spec: ProblemListSpec) {
  const [extra, setExtra] = useState<Extra>(EMPTY);
  const [ready, setReady] = useState(false);
  const storeRef = useRef<Store>({});
  const extraRef = useRef<Extra>(EMPTY);

  const persist = useCallback(
    async (next: Extra) => {
      storeRef.current = { ...storeRef.current, [spec.base]: next };
      await writeJson(LOCAL_KEY, storeRef.current);
    },
    [spec.base],
  );

  const commit = useCallback(
    (next: Extra) => {
      extraRef.current = next;
      setExtra(next);
      void persist(next);
    },
    [persist],
  );

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    extraRef.current = EMPTY;
    setExtra(EMPTY);

    (async () => {
      const store = await readJson<Store>(LOCAL_KEY, {});
      if (cancelled) return;
      storeRef.current = store;
      const local = store[spec.base] ?? EMPTY;
      const next: Extra = {
        notes: { ...local.notes },
        bookmarks: { ...local.bookmarks },
        custom: [...local.custom],
      };

      extraRef.current = next;
      setExtra(next);
      setReady(true);

      try {
        const [notes, bookmarks, customs] = await Promise.all([
          apiGet<NotesResponse>('/api/db/notes'),
          apiGet<BookmarksResponse>('/api/db/problem-bookmarks'),
          apiGet<CustomResponse>('/api/db/custom-topics'),
        ]);

        if (notes.dbConnected) {
          for (const row of notes.data ?? []) {
            if (row.storagePrefix === spec.notes) next.notes[row.itemId] = row.note ?? '';
          }
        }
        if (bookmarks.dbConnected) {
          for (const row of bookmarks.data ?? []) {
            if (row.storagePrefix === spec.bookmarks) next.bookmarks[row.itemId] = true;
          }
        }
        if (customs.dbConnected) {
          for (const row of customs.data ?? []) {
            if (row.storagePrefix !== spec.custom) continue;
            if (next.custom.some((item) => item.id === row.id)) continue;
            next.custom.push({
              id: row.id,
              title: row.title,
              difficulty: row.difficulty ?? 'MEDIUM',
              link: row.link ?? '',
            });
          }
        }
      } catch {
        // Offline: keep the local copy.
      }

      if (cancelled) return;
      extraRef.current = next;
      setExtra(next);
      void persist(next);
    })();

    return () => {
      cancelled = true;
    };
  }, [spec.base, spec.notes, spec.bookmarks, spec.custom, persist]);

  const setNote = useCallback(
    (id: number, note: string, title?: string) => {
      const notes = { ...extraRef.current.notes };
      if (note) notes[String(id)] = note;
      else delete notes[String(id)];
      commit({ ...extraRef.current, notes });
      void apiSend('/api/db/notes', 'POST', {
        storagePrefix: spec.notes,
        itemId: String(id),
        note: note || undefined,
        itemTitle: title,
      }).catch(() => {});
    },
    [commit, spec.notes],
  );

  const toggleBookmark = useCallback(
    (id: number) => {
      const key = String(id);
      const bookmarks = { ...extraRef.current.bookmarks };
      const next = !bookmarks[key];
      if (next) bookmarks[key] = true;
      else delete bookmarks[key];
      commit({ ...extraRef.current, bookmarks });
      void apiSend('/api/db/problem-bookmarks', 'POST', {
        storagePrefix: spec.bookmarks,
        itemId: key,
        bookmarked: next,
      }).catch(() => {});
    },
    [commit, spec.bookmarks],
  );

  const addCustom = useCallback(
    (title: string, difficulty: string, link: string) => {
      const item: ProblemItem = { id: Date.now(), title, difficulty, link };
      commit({ ...extraRef.current, custom: [...extraRef.current.custom, item] });
      void apiSend('/api/db/custom-topics', 'POST', {
        storagePrefix: spec.custom,
        id: item.id,
        title,
        difficulty,
        link,
      }).catch(() => {});
    },
    [commit, spec.custom],
  );

  const deleteCustom = useCallback(
    (id: number) => {
      const notes = { ...extraRef.current.notes };
      const bookmarks = { ...extraRef.current.bookmarks };
      delete notes[String(id)];
      delete bookmarks[String(id)];
      commit({
        notes,
        bookmarks,
        custom: extraRef.current.custom.filter((item) => item.id !== id),
      });

      void apiSend(
        `/api/db/custom-topics?storagePrefix=${encodeURIComponent(spec.custom)}&id=${id}`,
        'DELETE',
      ).catch(() => {});
      void apiSend('/api/db/notes', 'POST', {
        storagePrefix: spec.notes,
        itemId: String(id),
      }).catch(() => {});
      void apiSend('/api/db/problem-bookmarks', 'POST', {
        storagePrefix: spec.bookmarks,
        itemId: String(id),
        bookmarked: false,
      }).catch(() => {});
    },
    [commit, spec.custom, spec.notes, spec.bookmarks],
  );

  return { ...extra, ready, setNote, toggleBookmark, addCustom, deleteCustom };
}
