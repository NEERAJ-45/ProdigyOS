import { useQuery } from '@tanstack/react-query';

import { apiGet } from '@/api/client';
import type { CommandCenterData } from '@/api/types';

export function useCommandCenter() {
  return useQuery<CommandCenterData>({
    queryKey: ['command-center'],
    queryFn: () => apiGet<CommandCenterData>('/api/db/command-center'),
    staleTime: 5 * 60 * 1000,
    retry: 0,
  });
}
