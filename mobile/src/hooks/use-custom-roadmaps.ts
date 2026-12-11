import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiGet, apiSend } from '@/api/client';
import { readJson, writeJson } from '@/lib/store';

const LOCAL_KEY = 'custom-roadmaps-cache';

export type CustomRoadmapQuestion = {
  id: number;
  title: string;
  difficulty: string;
  link: string;
};

export type CustomRoadmap = {
  slug: string;
  title: string;
  description: string;
  storageKey: string;
  questions: CustomRoadmapQuestion[];
  color: string;
  hours: number;
  difficulty: string;
};

type Response = { dbConnected: boolean; data?: CustomRoadmap[] };

export function useCustomRoadmaps() {
  return useQuery<CustomRoadmap[]>({
    queryKey: ['custom-roadmaps'],
    queryFn: async () => {
      try {
        const res = await apiGet<Response>('/api/db/custom-roadmaps');
        if (!res.dbConnected) return readJson<CustomRoadmap[]>(LOCAL_KEY, []);
        const list = res.data ?? [];
        await writeJson(LOCAL_KEY, list);
        return list;
      } catch {
        return readJson<CustomRoadmap[]>(LOCAL_KEY, []);
      }
    },
    staleTime: 2 * 60 * 1000,
    retry: 0,
  });
}

export function useAddCustomRoadmap() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: {
      title: string;
      description: string;
      questions: { title: string; difficulty: string; link: string }[];
    }) =>
      apiSend<{ success: boolean }>('/api/db/custom-roadmaps', 'POST', {
        ...input,
        color: '#8b5cf6',
        hours: 0,
        difficulty: 'Medium',
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['custom-roadmaps'] }),
  });
}

export function useDeleteCustomRoadmap() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (slug: string) =>
      apiSend(`/api/db/custom-roadmaps?slug=${encodeURIComponent(slug)}`, 'DELETE'),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['custom-roadmaps'] }),
  });
}
