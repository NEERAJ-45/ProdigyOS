import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiGet, apiSend } from '@/api/client';

export type CompletionRow = { storagePrefix: string; itemId: string; completedAt?: string };

type CompletionsResponse = { dbConnected: boolean; data?: CompletionRow[] };

export function useCompletions() {
  return useQuery<CompletionRow[]>({
    queryKey: ['completions'],
    queryFn: async () => {
      const res = await apiGet<CompletionsResponse>('/api/db/completions');
      return res.dbConnected ? (res.data ?? []) : [];
    },
    staleTime: 2 * 60 * 1000,
    retry: 0,
  });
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
    mutationFn: (input: ToggleCompletionInput) =>
      apiSend<{ success: boolean }>('/api/db/completions', 'POST', input),
    onMutate: async (input) => {
      await queryClient.cancelQueries({ queryKey: ['completions'] });
      const previous = queryClient.getQueryData<CompletionRow[]>(['completions']);
      queryClient.setQueryData<CompletionRow[]>(['completions'], (rows = []) => {
        const rest = rows.filter(
          (row) =>
            !(row.storagePrefix === input.storagePrefix && row.itemId === input.itemId),
        );
        return input.completedAt
          ? [...rest, { storagePrefix: input.storagePrefix, itemId: input.itemId, completedAt: input.completedAt }]
          : rest;
      });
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
