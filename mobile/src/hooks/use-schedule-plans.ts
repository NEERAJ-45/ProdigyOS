import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiGet, apiSend } from '@/api/client';

export type ScheduleEvent = {
  id: string;
  date: string;
  startTime?: string;
  endTime?: string;
  allDay: boolean;
  category: string;
  title: string;
  description?: string;
  status: string;
  completed: boolean;
  notes?: string;
};

export type SchedulePlan = {
  scheduleId: string;
  name: string;
  sourceFileName: string;
  startDate: string;
  endDate: string;
  events: ScheduleEvent[];
};

export function useSchedulePlans() {
  return useQuery<SchedulePlan[]>({
    queryKey: ['schedule-plans'],
    queryFn: async () =>
      (await apiGet<{ plans: SchedulePlan[] }>('/api/schedule-plans')).plans ?? [],
    staleTime: 60_000,
    retry: 0,
  });
}

export function useUpdateScheduleEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { scheduleId: string; eventId: string; completed: boolean }) =>
      apiSend<{ plan: SchedulePlan }>('/api/schedule-plans', 'PATCH', payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['schedule-plans'] }),
  });
}

export type ScheduleEventFields = {
  title: string;
  date: string;
  category: string;
  startTime: string | null;
  endTime: string | null;
  notes: string | null;
};

function invalidate(queryClient: ReturnType<typeof useQueryClient>) {
  queryClient.invalidateQueries({ queryKey: ['schedule-plans'] });
}

export function useCreateScheduleEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      scheduleId,
      event,
    }: {
      scheduleId: string;
      event: ScheduleEventFields & { id: string; completed: boolean };
    }) => apiSend<unknown>(`/api/schedule-plans/${scheduleId}/events`, 'POST', event),
    onSuccess: () => invalidate(queryClient),
  });
}

export function useEditScheduleEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      scheduleId,
      eventId,
      fields,
    }: {
      scheduleId: string;
      eventId: string;
      fields: ScheduleEventFields;
    }) =>
      apiSend<unknown>(`/api/schedule-plans/${scheduleId}/events/${eventId}`, 'PATCH', fields),
    onSuccess: () => invalidate(queryClient),
  });
}

export function useDeleteScheduleEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ scheduleId, eventId }: { scheduleId: string; eventId: string }) =>
      apiSend<unknown>(`/api/schedule-plans/${scheduleId}/events/${eventId}`, 'DELETE'),
    onSuccess: () => invalidate(queryClient),
  });
}
