import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Trash2,
} from 'lucide-react-native';
import { useEffect, useMemo, useState } from 'react';
import { Alert, ScrollView } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import { ScreenShell } from '@/components/layout/screen-shell';
import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField } from '@/components/ui/input';
import {
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from '@/components/ui/modal';
import { Pressable } from '@/components/ui/pressable';
import { Spinner } from '@/components/ui/spinner';
import { Text } from '@/components/ui/text/index';
import {
  useCreateScheduleEvent,
  useDeleteScheduleEvent,
  useEditScheduleEvent,
  useSchedulePlans,
  useUpdateScheduleEvent,
  type ScheduleEvent,
  type ScheduleEventFields,
} from '@/hooks/use-schedule-plans';
import { formatDate } from '@/lib/revision-scheduler';
import { colors } from '@/theme/tokens';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

type FormState = {
  title: string;
  date: string;
  category: string;
  startTime: string;
  endTime: string;
};

const emptyForm = (date: string): FormState => ({
  title: '',
  date,
  category: '',
  startTime: '',
  endTime: '',
});

function monthLabel(date: Date): string {
  return `${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

function longDate(key: string): string {
  const [y, m, d] = key.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return `${DAYS[date.getDay()]}, ${MON[date.getMonth()]} ${date.getDate()}`;
}

function monthCells(month: Date): Date[] {
  const start = new Date(month.getFullYear(), month.getMonth(), 1);
  const gridStart = new Date(start);
  gridStart.setDate(start.getDate() - start.getDay());
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    return date;
  });
}

function FireBadge({
  pending,
  total,
  pulse,
}: {
  pending: number;
  total: number;
  pulse: SharedValue<number>;
}) {
  const reduced = useReducedMotion();
  const active = pending > 0;
  const animated = useAnimatedStyle(() => {
    if (reduced || !active) return {};
    return {
      transform: [{ scale: 0.9 + pulse.value * 0.18 }],
      opacity: 0.78 + pulse.value * 0.22,
    };
  });

  if (total === 0) return null;

  return (
    <Animated.View
      style={[{ flexDirection: 'row', alignItems: 'center', gap: 1 }, !active && { opacity: 0.35 }, animated]}
    >
      <Text size="2xs" style={{ fontSize: 13, lineHeight: 16 }}>{'🔥'}</Text>
      {total > 1 ? (
        <Text size="2xs" className={active ? 'text-primary' : 'text-muted-foreground'}>
          {total}
        </Text>
      ) : null}
    </Animated.View>
  );
}

export default function CalendarScreen() {
  const router = useRouter();
  const { data: plans = [], isLoading } = useSchedulePlans();
  const updateEvent = useUpdateScheduleEvent();
  const createEvent = useCreateScheduleEvent();
  const editEvent = useEditScheduleEvent();
  const deleteEvent = useDeleteScheduleEvent();

  const [activeId, setActiveId] = useState<string | undefined>(undefined);
  const [month, setMonth] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState(() => formatDate(new Date()));
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<ScheduleEvent | null>(null);
  const [form, setForm] = useState<FormState>(() => emptyForm(formatDate(new Date())));
  const [formError, setFormError] = useState('');

  const pulse = useSharedValue(0);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    if (reducedMotion) return;
    // eslint-disable-next-line react-hooks/immutability -- reanimated shared values are mutable
    pulse.value = withRepeat(
      withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    );
  }, [pulse, reducedMotion]);

  const activePlan = plans.find((plan) => plan.scheduleId === activeId) ?? plans[0];
  const todayKey = formatDate(new Date());

  const eventsByDate = useMemo(() => {
    const map = new Map<string, ScheduleEvent[]>();
    for (const event of activePlan?.events ?? []) {
      const list = map.get(event.date) ?? [];
      list.push(event);
      map.set(event.date, list);
    }
    return map;
  }, [activePlan]);

  const selectedEvents = eventsByDate.get(selectedDate) ?? [];
  const selectedDone = selectedEvents.filter((event) => event.completed).length;
  const cells = monthCells(month);

  const toggle = (event: ScheduleEvent) => {
    if (!activePlan) return;
    updateEvent.mutate({
      scheduleId: activePlan.scheduleId,
      eventId: event.id,
      completed: !event.completed,
    });
  };

  const openAdd = (date: string) => {
    setEditing(null);
    setForm(emptyForm(date));
    setFormError('');
    setFormOpen(true);
  };

  const openEdit = (event: ScheduleEvent) => {
    setEditing(event);
    setForm({
      title: event.title,
      date: event.date,
      category: event.category ?? '',
      startTime: event.startTime ?? '',
      endTime: event.endTime ?? '',
    });
    setFormError('');
    setFormOpen(true);
  };

  const save = async () => {
    if (!activePlan) return;
    const title = form.title.trim();
    if (!title) {
      setFormError('Title is required');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date)) {
      setFormError('Date is required');
      return;
    }
    if (form.endTime && !form.startTime) {
      setFormError('Add a start time or clear the end time');
      return;
    }
    if (form.startTime && form.endTime && form.endTime <= form.startTime) {
      setFormError('End time must be after start time');
      return;
    }
    setFormError('');

    const fields: ScheduleEventFields = {
      title,
      date: form.date,
      category: form.category.trim() || 'General',
      startTime: form.startTime || null,
      endTime: form.endTime || null,
      notes: null,
    };

    try {
      if (editing) {
        await editEvent.mutateAsync({
          scheduleId: activePlan.scheduleId,
          eventId: editing.id,
          fields,
        });
      } else {
        await createEvent.mutateAsync({
          scheduleId: activePlan.scheduleId,
          event: { id: `evt-${Date.now()}`, completed: false, ...fields },
        });
      }
      setSelectedDate(form.date);
      const [y, m, d] = form.date.split('-').map(Number);
      setMonth(new Date(y, m - 1, d));
      setFormOpen(false);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Could not save');
    }
  };

  const confirmDelete = (event: ScheduleEvent) => {
    if (!activePlan) return;
    Alert.alert('Delete task', `Delete "${event.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () =>
          deleteEvent.mutate({ scheduleId: activePlan.scheduleId, eventId: event.id }),
      },
    ]);
  };

  return (
    <ScreenShell>
      <Box className="flex-row items-center gap-3">
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Back"
          className="h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary"
        >
          <ArrowLeft size={18} color={colors.text} />
        </Pressable>
        <Text size="xl" bold numberOfLines={1} className="flex-1">
          {activePlan?.name ?? 'Calendar'}
        </Text>
      </Box>

      {plans.length > 1 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingBottom: 8 }}
        >
          {plans.map((plan, index) => {
            const active = plan.scheduleId === activePlan?.scheduleId;
            return (
              <Pressable
                key={plan.scheduleId}
                onPress={() => {
                  setActiveId(plan.scheduleId);
                  setSelectedDate(plan.startDate);
                  const [y, m, d] = plan.startDate.split('-').map(Number);
                  setMonth(new Date(y, m - 1, d));
                }}
                className={`rounded-lg px-3 py-2 ${active ? 'bg-primary' : 'bg-secondary'}`}
              >
                <Text size="xs" className={active ? 'text-primary-foreground' : 'text-muted-foreground'}>
                  Tab {index + 1}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      ) : null}

      {isLoading ? (
        <Box className="items-center py-10">
          <Spinner />
        </Box>
      ) : !activePlan ? (
        <Box className="rounded-2xl border border-border bg-card p-4">
          <Text className="text-center text-muted-foreground">
            No schedule yet. Import one from the web dashboard.
          </Text>
        </Box>
      ) : (
        <>
          <Box className="gap-3 rounded-2xl border border-border bg-card p-3">
            <Box className="flex-row items-center justify-between">
              <Pressable
                accessibilityLabel="Previous month"
                onPress={() =>
                  setMonth((value) => new Date(value.getFullYear(), value.getMonth() - 1, 1))
                }
                className="h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary"
              >
                <ChevronLeft size={18} color={colors.textSecondary} />
              </Pressable>
              <Text size="lg" bold>{monthLabel(month)}</Text>
              <Pressable
                accessibilityLabel="Next month"
                onPress={() =>
                  setMonth((value) => new Date(value.getFullYear(), value.getMonth() + 1, 1))
                }
                className="h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary"
              >
                <ChevronRight size={18} color={colors.textSecondary} />
              </Pressable>
            </Box>

            <Box className="flex-row pt-1">
              {WEEKDAYS.map((day) => (
                <Text key={day} size="2xs" className="w-[14.2857%] text-center text-muted-foreground">
                  {day}
                </Text>
              ))}
            </Box>

            <Box className="flex-row flex-wrap">
              {cells.map((date) => {
                const key = formatDate(date);
                const dayEvents = eventsByDate.get(key) ?? [];
                const pending = dayEvents.filter((event) => !event.completed).length;
                const inMonth = date.getMonth() === month.getMonth();
                const isSelected = key === selectedDate;
                const isToday = key === todayKey;
                return (
                  <Pressable
                    key={key}
                    onPress={() => setSelectedDate(key)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    accessibilityLabel={`${longDate(key)}${
                      dayEvents.length ? `, ${dayEvents.length} scheduled` : ', nothing scheduled'
                    }`}
                    className={`w-[14.2857%] min-h-[52px] items-center gap-1 border pt-1.5 ${
                      isSelected
                        ? 'border-primary bg-secondary'
                        : isToday
                          ? 'border-primary'
                          : 'border-border'
                    } ${inMonth ? '' : 'opacity-40'}`}
                  >
                    <Text
                      size="2xs"
                      className={isSelected || isToday ? 'text-primary' : 'text-muted-foreground'}
                    >
                      {date.getDate()}
                    </Text>
                    {dayEvents.length > 0 ? (
                      <FireBadge pending={pending} total={dayEvents.length} pulse={pulse} />
                    ) : null}
                  </Pressable>
                );
              })}
            </Box>
          </Box>

          <Box className="gap-3 rounded-2xl border border-border bg-card p-4">
            <Box className="flex-row items-center gap-3">
              <Box className="flex-1">
                <Text size="lg" bold>{longDate(selectedDate)}</Text>
                <Text size="xs" className="text-muted-foreground">
                  {selectedEvents.length
                    ? `${selectedDone} of ${selectedEvents.length} done`
                    : 'Nothing scheduled'}
                </Text>
              </Box>
            </Box>

            {selectedEvents.length === 0 ? (
              <Text size="xs" className="text-muted-foreground">
                No tasks on this day yet.
              </Text>
            ) : (
              <Box className="gap-1">
                {selectedEvents.map((event) => (
                  <Box key={event.id} className="min-h-[44px] flex-row items-center gap-3 py-1">
                    <Pressable
                      onPress={() => toggle(event)}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: event.completed }}
                      accessibilityLabel={`Mark ${event.title} complete`}
                      className={`h-6 w-6 items-center justify-center rounded-md border-2 ${
                        event.completed ? 'border-primary bg-primary' : 'border-border'
                      }`}
                    >
                      {event.completed ? <Check size={13} color={colors.bg} /> : null}
                    </Pressable>
                    <Box className="flex-1">
                      <Text
                        size="sm"
                        bold
                        numberOfLines={2}
                        className={event.completed ? 'text-muted-foreground line-through' : 'text-foreground'}
                      >
                        {event.title}
                      </Text>
                      <Text size="2xs" numberOfLines={1} className="text-muted-foreground">
                        {event.category}
                        {event.startTime
                          ? ` · ${event.startTime}${event.endTime ? `–${event.endTime}` : ''}`
                          : ''}
                      </Text>
                    </Box>
                    <Pressable
                      onPress={() => openEdit(event)}
                      accessibilityLabel={`Edit ${event.title}`}
                      className="h-10 w-10 items-center justify-center rounded-lg"
                    >
                      <Pencil size={16} color={colors.textSecondary} />
                    </Pressable>
                    <Pressable
                      onPress={() => confirmDelete(event)}
                      accessibilityLabel={`Delete ${event.title}`}
                      className="h-10 w-10 items-center justify-center rounded-lg"
                    >
                      <Trash2 size={16} color={colors.textSecondary} />
                    </Pressable>
                  </Box>
                ))}
              </Box>
            )}
          </Box>

          <Button onPress={() => openAdd(selectedDate)} className="w-full">
            <ButtonText>Add task</ButtonText>
          </Button>
        </>
      )}

      <Modal isOpen={formOpen} onClose={() => setFormOpen(false)}>
        <ModalBackdrop />
        <ModalContent className="w-[92%] max-w-[420px]">
          <ModalHeader>
            <Text size="lg" bold>{editing ? 'Edit task' : 'Add task'}</Text>
          </ModalHeader>
          <ModalBody className="gap-3">
            <Text size="xs" className="text-muted-foreground">
              {editing ? 'Changes are saved to this schedule.' : 'Adds a task to this schedule.'}
            </Text>

            <Box className="gap-1">
              <Text size="2xs" className="text-muted-foreground">Task title</Text>
              <Input className="rounded-lg border-border bg-background">
                <InputField
                  value={form.title}
                  onChangeText={(title) => setForm({ ...form, title })}
                  placeholder="Task title"
                  autoFocus
                  className="text-foreground"
                />
              </Input>
            </Box>

            <Box className="flex-row gap-3">
              <Box className="flex-1 gap-1">
                <Text size="2xs" className="text-muted-foreground">Date</Text>
                <Input className="rounded-lg border-border bg-background">
                  <InputField
                    value={form.date}
                    onChangeText={(date) => setForm({ ...form, date })}
                    placeholder="YYYY-MM-DD"
                    className="text-foreground"
                  />
                </Input>
              </Box>
              <Box className="flex-1 gap-1">
                <Text size="2xs" className="text-muted-foreground">Category</Text>
                <Input className="rounded-lg border-border bg-background">
                  <InputField
                    value={form.category}
                    onChangeText={(category) => setForm({ ...form, category })}
                    placeholder="General"
                    className="text-foreground"
                  />
                </Input>
              </Box>
            </Box>

            <Box className="flex-row gap-3">
              <Box className="flex-1 gap-1">
                <Text size="2xs" className="text-muted-foreground">Start</Text>
                <Input className="rounded-lg border-border bg-background">
                  <InputField
                    value={form.startTime}
                    onChangeText={(startTime) => setForm({ ...form, startTime })}
                    placeholder="09:00"
                    className="text-foreground"
                  />
                </Input>
              </Box>
              <Box className="flex-1 gap-1">
                <Text size="2xs" className="text-muted-foreground">End</Text>
                <Input className="rounded-lg border-border bg-background">
                  <InputField
                    value={form.endTime}
                    onChangeText={(endTime) => setForm({ ...form, endTime })}
                    placeholder="10:00"
                    className="text-foreground"
                  />
                </Input>
              </Box>
            </Box>

            {formError ? (
              <Text size="xs" className="text-destructive">{formError}</Text>
            ) : null}
          </ModalBody>
          <ModalFooter className="justify-end gap-2">
            <Button variant="secondary" onPress={() => setFormOpen(false)}>
              <ButtonText>Cancel</ButtonText>
            </Button>
            <Button onPress={save}>
              <ButtonText>Save</ButtonText>
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </ScreenShell>
  );
}
