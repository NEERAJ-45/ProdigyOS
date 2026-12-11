import { useQuery } from '@tanstack/react-query';
import { useCallback, useEffect, useRef, useState } from 'react';

import { apiGet, apiSend } from '@/api/client';
import { readJson, writeJson } from '@/lib/store';

const LOCAL_KEY = 'projects-cache';

export type ProjectStatus = 'IDEA' | 'IN_PROGRESS' | 'COMPLETED' | 'MAINTAINING' | 'ARCHIVED';

export type ProjectFeature = { name: string; done: boolean };

export type ProjectDoc = { name: string; url: string };

export type Project = {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  technologies: string[];
  features: ProjectFeature[];
  linkedConcepts: number;
  vision: string;
  architecture: string;
  architectureImage?: string;
  docs?: ProjectDoc[];
  lessons: string;
  progress?: number;
};

type ProjectsResponse = { projects: Project[] };

export const PROJECT_STATUSES: readonly ProjectStatus[] = [
  'IDEA',
  'IN_PROGRESS',
  'COMPLETED',
  'MAINTAINING',
  'ARCHIVED',
];

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  IDEA: 'Idea',
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed',
  MAINTAINING: 'Maintaining',
  ARCHIVED: 'Archived',
};

export const PROJECT_STATUS_TONE = {
  IDEA: 'neutral',
  IN_PROGRESS: 'info',
  COMPLETED: 'success',
  MAINTAINING: 'warning',
  ARCHIVED: 'neutral',
} as const;

export function projectProgress(project: Project): number {
  if (!project.features.length) return 0;
  const done = project.features.filter((feature) => feature.done).length;
  return Math.round((done / project.features.length) * 100);
}

export function useProjectsSync() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loaded, setLoaded] = useState(false);
  const pulled = useRef(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const stored = await readJson<Project[]>(LOCAL_KEY, []);
      if (!active) return;
      setProjects(stored);
      setLoaded(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (loaded) writeJson(LOCAL_KEY, projects);
  }, [projects, loaded]);

  const query = useQuery({
    queryKey: ['projects'],
    queryFn: () => apiGet<ProjectsResponse>('/api/db/projects'),
    staleTime: 2 * 60_000,
    retry: 1,
  });

  useEffect(() => {
    if (!loaded || pulled.current || !query.isSuccess) return;
    pulled.current = true;
    const remote = query.data?.projects ?? [];
    if (remote.length > 0) setProjects(remote);
  }, [loaded, query.isSuccess, query.data]);

  const createProject = useCallback(async (project: Project) => {
    setProjects((prev) => [...prev, project]);
    try {
      await apiSend('/api/db/projects', 'POST', project);
    } catch {
      // ponytail: local cache stays authoritative; server retries on next edit
    }
  }, []);

  const updateProject = useCallback(async (project: Project) => {
    setProjects((prev) => prev.map((item) => (item.id === project.id ? project : item)));
    try {
      await apiSend(`/api/db/projects?id=${encodeURIComponent(project.id)}`, 'PUT', project);
    } catch {
      // best-effort
    }
  }, []);

  const deleteProject = useCallback(async (id: string) => {
    setProjects((prev) => prev.filter((item) => item.id !== id));
    try {
      await apiSend(`/api/db/projects?id=${encodeURIComponent(id)}`, 'DELETE');
    } catch {
      // best-effort
    }
  }, []);

  return { projects, loaded, loading: !loaded || (projects.length === 0 && query.isPending), createProject, updateProject, deleteProject };
}
