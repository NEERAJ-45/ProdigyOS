import { useQuery } from '@tanstack/react-query';

import { ApiError, apiGet } from '@/api/client';
import type { CommandCenterData, DataSource, DemoReason } from '@/api/types';
import { demoCommandCenter } from '@/data/demo-command-center';

export type CommandCenterResult = {
  data: CommandCenterData;
  source: DataSource;
  reason?: DemoReason;
};

export function useCommandCenter() {
  return useQuery<CommandCenterResult>({
    queryKey: ['command-center'],
    queryFn: async () => {
      try {
        const data = await apiGet<CommandCenterData>('/api/db/command-center');
        return { data, source: 'live' as const };
      } catch (error) {
        const reason: DemoReason =
          error instanceof ApiError && error.status === 401 ? 'unauthorized' : 'offline';
        return { data: demoCommandCenter, source: 'demo' as const, reason };
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: 0,
  });
}
