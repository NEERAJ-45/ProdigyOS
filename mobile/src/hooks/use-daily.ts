import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiGet, apiSend } from '@/api/client';

export type DailyRecord = { completedTaskIds: string[]; note: string };

type DailyResponse = { dbConnected: boolean; record: DailyRecord | null };

export function useDaily(date: string) {
  return useQuery<DailyRecord | null>({
    queryKey: ['daily', date],
    queryFn: async () => {
      const res = await apiGet<DailyResponse>(`/api/db/daily?date=${encodeURIComponent(date)}`);
      return res.record;
    },
    staleTime: 60 * 1000,
    retry: 0,
  });
}

export function useSyncDaily() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { date: string; completedTaskIds: string[]; note: string }) =>
      apiSend<{ success: boolean }>('/api/db/daily', 'PUT', payload),
    onSuccess: (_data, variables) =>
      queryClient.invalidateQueries({ queryKey: ['daily', variables.date] }),
  });
}
