import { useQuery } from '@tanstack/react-query';
import { useCallback, useEffect, useRef, useState } from 'react';

import { apiGet, apiSend } from '@/api/client';
import { readJson, writeJson } from '@/lib/store';
import { normalizeTask, type Task } from '@/lib/task-tree';

const LOCAL_KEY = 'samundar-tasks';

type TasksResponse = { dbConnected: boolean; data: Task[]; error?: string };

export function useTasksSync() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const pulled = useRef(false);
  const tasksRef = useRef(tasks);

  useEffect(() => {
    tasksRef.current = tasks;
  }, [tasks]);

  useEffect(() => {
    let active = true;
    (async () => {
      const stored = await readJson<Task[]>(LOCAL_KEY, []);
      if (!active) return;
      setTasks(stored.map((task) => normalizeTask(task)));
      setLoaded(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (loaded) writeJson(LOCAL_KEY, tasks);
  }, [tasks, loaded]);

  const query = useQuery({
    queryKey: ['tasks'],
    queryFn: () => apiGet<TasksResponse>('/api/db/tasks'),
    staleTime: 2 * 60_000,
    retry: 1,
  });

  const save = useCallback(async (snapshot: Task[]) => {
    setSyncing(true);
    try {
      await apiSend<TasksResponse>('/api/db/tasks', 'POST', {
        tasks: snapshot,
        updatedAt: new Date().toISOString(),
      });
      setDirty(false);
    } catch {
      // ponytail: stay dirty; the debounce retries on the next edit
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    if (!loaded || pulled.current || !query.isSuccess) return;
    pulled.current = true;
    const remote = query.data?.data ?? [];
    if (tasksRef.current.length === 0 && remote.length > 0) {
      setTasks(remote.map((task) => normalizeTask(task)));
    } else if (tasksRef.current.length > 0) {
      void save(tasksRef.current);
    }
  }, [loaded, query.isSuccess, query.data, save]);

  useEffect(() => {
    if (!dirty) return;
    const id = setTimeout(() => {
      void save(tasksRef.current);
    }, 2000);
    return () => clearTimeout(id);
  }, [dirty, tasks, save]);

  const updateTasks = useCallback((action: Task[] | ((prev: Task[]) => Task[])) => {
    setTasks((prev) => (typeof action === 'function' ? action(prev) : action));
    setDirty(true);
  }, []);

  return {
    tasks,
    updateTasks,
    loaded,
    syncing: syncing || (dirty && query.isFetching),
  };
}
