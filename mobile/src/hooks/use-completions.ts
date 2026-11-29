import { useQuery } from '@tanstack/react-query';

import { apiGet } from '@/api/client';

export type CompletionRow = { storagePrefix: string; itemId: string };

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
