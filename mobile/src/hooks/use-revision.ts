import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiGet, apiSend } from '@/api/client';
import { useSession } from '@/hooks/use-session';
import { addConceptToRevisions } from '@/lib/revision-scheduler';
import { readJson, writeJson } from '@/lib/store';

export const REVISION_LOCAL_KEY = 'revision-scheduler-items';

export type RevisionRecord = {
  id: string;
  concept: string;
  stage: number;
  dueDate: string;
  completed: boolean;
  lastReviewedAt?: string | null;
};

type RevisionResponse = { dbConnected: boolean; data?: RevisionRecord[] };

export function useRevisions() {
  return useQuery<RevisionRecord[]>({
    queryKey: ['revisions'],
    queryFn: async () => {
      const res = await apiGet<RevisionResponse>('/api/db/revision');
      return res.data ?? [];
    },
    staleTime: 2 * 60 * 1000,
    retry: 0,
  });
}

export function useSaveRevision() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (item: RevisionRecord) =>
      apiSend<{ success: boolean }>('/api/db/revision', 'POST', item),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['revisions'] }),
  });
}

export function useAddProblemRevision() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (concept: string) => {
      const stored = await readJson<RevisionRecord[]>(REVISION_LOCAL_KEY, []);
      const { items, item } = addConceptToRevisions(stored, concept);
      await writeJson(REVISION_LOCAL_KEY, items);

      if (session) await apiSend<{ success: boolean }>('/api/db/revision', 'POST', item);
      return item;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['revisions'] }),
  });
}

export function useDeleteRevision() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      apiSend<{ success: boolean }>(`/api/db/revision?id=${encodeURIComponent(id)}`, 'DELETE'),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['revisions'] }),
  });
}
