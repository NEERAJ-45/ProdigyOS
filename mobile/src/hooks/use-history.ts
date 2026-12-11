import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiGet, apiSend } from '@/api/client';
import type { ActivityItem } from '@/lib/history';

export function useHistory() {
  return useQuery<ActivityItem[]>({
    queryKey: ['activity'],
    queryFn: async () => {
      try {
        const res = await apiGet<{ activities: ActivityItem[] }>('/api/db/activity');
        return res.activities ?? [];
      } catch {
        return [];
      }
    },
    staleTime: 30_000,
    retry: 0,
  });
}

export function useClearHistory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => apiSend<{ success: boolean }>('/api/db/activity', 'DELETE'),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['activity'] }),
  });
}

export function useLogActivity() {
  return useMutation({
    mutationFn: (text: string) =>
      apiSend<{ success: boolean }>('/api/db/activity', 'POST', { text }).catch(() => ({
        success: false,
      })),
  });
}
