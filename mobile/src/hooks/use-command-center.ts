import { useQuery } from '@tanstack/react-query';

import { apiGet } from '@/api/client';
import type { CommandCenterData, DataSource } from '@/api/types';
import { demoCommandCenter } from '@/data/demo-command-center';

export type CommandCenterResult = {
  data: CommandCenterData;
  source: DataSource;
};

export function useCommandCenter() {
  return useQuery<CommandCenterResult>({
    queryKey: ['command-center'],
    queryFn: async () => {
      try {
        const data = await apiGet<CommandCenterData>('/api/db/command-center');
        return { data, source: 'live' as const };
      } catch {
        return { data: demoCommandCenter, source: 'demo' as const };
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: 0,
  });
}
