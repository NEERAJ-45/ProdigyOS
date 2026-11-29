import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { fetchSession, login, logout, type SessionUser } from '@/api/auth';

export function useSession() {
  return useQuery<SessionUser | null>({
    queryKey: ['session'],
    queryFn: async () => {
      try {
        return await fetchSession();
      } catch {
        return null;
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: 0,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      login(email, password),
    onSuccess: () => queryClient.invalidateQueries(),
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logout,
    onSuccess: () => queryClient.clear(),
  });
}
