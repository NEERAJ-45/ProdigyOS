import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiGet, apiSend } from '@/api/client';
import {
  applyToggle,
  completionDates,
  mergeCompletions,
  type CompletionRow,
} from '@/lib/completions';
import { readJson, writeJson } from '@/lib/store';

const LOCAL_KEY = 'completion-local';

async function readLocal(): Promise<CompletionRow[]> {
  return readJson<CompletionRow[]>(LOCAL_KEY, []);
}

type CompletionsResponse = { dbConnected: boolean; data?: CompletionRow[] };

export function useCompletions() {
  return useQuery<CompletionRow[]>({
    queryKey: ['completions'],
    queryFn: async () => {
      const local = await readLocal();
      try {
        const res = await apiGet<CompletionsResponse>('/api/db/completions');
        const server = res.dbConnected ? (res.data ?? []) : [];
        return mergeCompletions(server, local);
      } catch {
        return local;
      }
    },
    staleTime: 2 * 60 * 1000,
    retry: 0,
  });
}

export function useCompletionDates() {
  const query = useCompletions();
  return { ...query, dates: completionDates(query.data ?? []) };
}

export type ToggleCompletionInput = {
  storagePrefix: string;
  itemId: string;
  completedAt?: string;
  title?: string;
};

export function useToggleCompletion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: ToggleCompletionInput) => {
      try {
        return await apiSend<{ success: boolean }>('/api/db/completions', 'POST', input);
      } catch {
        return { success: false };
      }
    },
    onMutate: async (input) => {
      await queryClient.cancelQueries({ queryKey: ['completions'] });
      const previous = queryClient.getQueryData<CompletionRow[]>(['completions']) ?? [];
      queryClient.setQueryData<CompletionRow[]>(['completions'], applyToggle(previous, input));

      const local = await readLocal();
      await writeJson(LOCAL_KEY, applyToggle(local, input));
      return { previous };
    },
    onError: (_error, _input, context) => {
      if (context?.previous) {
        queryClient.setQueryData(['completions'], context.previous);
      }
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['completions'] }),
  });
}
