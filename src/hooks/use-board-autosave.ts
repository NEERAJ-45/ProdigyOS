import { useCallback, useEffect, useRef, useState } from 'react';
import { useDeleteWhiteboard, useSaveWhiteboard } from './use-whiteboard';

type Draft = { scene?: string; status: 'saving' | 'saved' | 'offline' | 'deleting' };

export function useBoardAutosave() {
  const { mutateAsync: save } = useSaveWhiteboard();
  const { mutateAsync: remove } = useDeleteWhiteboard();
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const latest = useRef(new Map<string, Draft>());
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const tails = useRef(new Map<string, Promise<void>>());

  const publish = useCallback((id: string, draft: Draft) => {
    latest.current.set(id, draft);
    setDrafts(prev => ({ ...prev, [id]: draft }));
  }, []);

  // The API upserts: a deletion must run after every earlier write to this ID.
  const enqueue = useCallback((id: string, write: () => Promise<void>) => {
    const previous = tails.current.get(id);
    const next = previous ? previous.then(write, write) : write();
    tails.current.set(id, next);
    return next.finally(() => {
      if (tails.current.get(id) === next) tails.current.delete(id);
    });
  }, []);

  const flush = useCallback((id: string) => {
    const draft = latest.current.get(id);
    if (!draft || draft.scene === undefined || draft.status === 'deleting') return;
    if (!timers.current.has(id) && draft.status !== 'offline') return;
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    const pending: Draft = { scene: draft.scene, status: 'saving' };
    publish(id, pending);
    void enqueue(id, async () => {
      if (latest.current.get(id) !== pending) return;
      try {
        await save({ boardId: id, scene: pending.scene });
        if (latest.current.get(id) === pending) publish(id, { status: 'saved' });
      } catch {
        if (latest.current.get(id) === pending) publish(id, { ...pending, status: 'offline' });
      }
    });
  }, [enqueue, publish, save]);

  const change = useCallback((id: string, scene: string) => {
    if (latest.current.get(id)?.status === 'deleting') return;
    publish(id, { scene, status: 'saving' });
    clearTimeout(timers.current.get(id));
    timers.current.set(id, setTimeout(() => flush(id), 1000));
  }, [flush, publish]);

  useEffect(() => {
    const flushAll = () => latest.current.forEach((_, id) => flush(id));
    window.addEventListener('beforeunload', flushAll);
    return () => {
      window.removeEventListener('beforeunload', flushAll);
      flushAll();
    };
  }, [flush]);

  const deleteBoard = async (id: string) => {
    const draft = latest.current.get(id);
    if (draft?.status === 'deleting') return;
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    publish(id, { status: 'deleting' });
    try {
      await enqueue(id, async () => { await remove({ boardId: id }); });
    } catch (error) {
      publish(id, draft?.scene !== undefined ? { ...draft, status: 'offline' } : { status: 'saved' });
      throw error;
    }
  };

  const saveName = (id: string, name: string) => enqueue(id, async () => {
    if (latest.current.get(id)?.status !== 'deleting') await save({ boardId: id, name });
  });

  return { drafts, change, flush, deleteBoard, saveName };
}
