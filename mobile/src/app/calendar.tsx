import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react-native';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { ScreenShell } from '@/components/layout/screen-shell';
import { FireHeatmap } from '@/components/calendar/fire-heatmap';
import { useCompletions } from '@/hooks/use-completions';
import { buildDayCounts, bucketFor, fireTint } from '@/lib/heatmap';
import { Button, TextField } from '@/components/ui/controls';
import { Card } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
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
import { colors, radius, space } from '@/theme/tokens';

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

export default function CalendarScreen() {
  const router = useRouter();
  const { data: plans = [], isLoading } = useSchedulePlans();
  const { data: completions } = useCompletions();
  const updateEvent = useUpdateScheduleEvent();
  const createEvent = useCreateScheduleEvent();
  const editEvent = useEditScheduleEvent();
  const deleteEvent = useDeleteScheduleEvent();

  const [activeId, setActiveId] = useState<string | undefined>(undefined);
  const [month, setMonth] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState(() => formatDate(new Date()));
  const [dayOpen, setDayOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<ScheduleEvent | null>(null);
  const [form, setForm] = useState<FormState>(() => emptyForm(formatDate(new Date())));
  const [formError, setFormError] = useState('');

  const activePlan = plans.find((plan) => plan.scheduleId === activeId) ?? plans[0];
  const todayKey = formatDate(new Date());
  const pendingToggle = updateEvent.isPending ? updateEvent.variables : undefined;

  const eventsByDate = useMemo(() => {
    const map = new Map<string, ScheduleEvent[]>();
    for (const event of activePlan?.events ?? []) {
      const list = map.get(event.date) ?? [];
      list.push(pendingToggle?.scheduleId === activePlan?.scheduleId && pendingToggle?.eventId === event.id
        ? { ...event, completed: pendingToggle.completed }
        : event);
      map.set(event.date, list);
    }
    return map;
  }, [activePlan, pendingToggle]);

  const activityDates = useMemo(() => {
    const dates: string[] = [];
    for (const row of completions ?? []) if (row.completedAt) dates.push(row.completedAt);
    for (const events of eventsByDate.values()) {
      for (const event of events) if (event.completed) dates.push(event.date);
    }
    return dates;
  }, [completions, eventsByDate]);
  const { counts, maxCount } = useMemo(() => buildDayCounts(activityDates), [activityDates]);

  const selectedEvents = eventsByDate.get(selectedDate) ?? [];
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
    setDayOpen(false);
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
    setDayOpen(false);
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
      <View style={styles.topRow}>
        <Pressable
          onPress={() => router.back()}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Back"
          style={styles.backButton}
        >
          <ArrowLeft size={16} color={colors.text} />
        </Pressable>
        <AppText variant="title" accessibilityRole="header">
          {activePlan?.name ?? 'Calendar'}
        </AppText>
      </View>

      {plans.length > 1 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>
          {plans.map((plan, index) => (
            <Pressable
              key={plan.scheduleId}
              onPress={() => {
                setActiveId(plan.scheduleId);
                setSelectedDate(plan.startDate);
                const [y, m, d] = plan.startDate.split('-').map(Number);
                setMonth(new Date(y, m - 1, d));
              }}
              style={[
                styles.tab,
                plan.scheduleId === activePlan?.scheduleId && styles.tabActive,
              ]}
            >
              <AppText
                variant="label"
                tabular
                color={
                  plan.scheduleId === activePlan?.scheduleId
                    ? colors.onAccent
                    : colors.textSecondary
                }
              >
                Tab {index + 1}
              </AppText>
            </Pressable>
          ))}
        </ScrollView>
      ) : null}

      {isLoading ? (
        <View style={styles.loading}>
          <ActivityIndicator color={colors.accentText} />
        </View>
      ) : !activePlan ? (
        <Card>
          <AppText variant="body" color={colors.textSecondary} style={styles.emptyText}>
            No schedule yet. Import one from the web dashboard.
          </AppText>
        </Card>
      ) : (
        <>
          <Card style={styles.gridCard}>
            <FireHeatmap dates={activityDates} />
            <View style={styles.monthRow}>
              <Pressable
                accessibilityLabel="Previous month"
                hitSlop={8}
                onPress={() =>
                  setMonth((value) => new Date(value.getFullYear(), value.getMonth() - 1, 1))
                }
              >
                <ChevronLeft size={16} color={colors.textSecondary} />
              </Pressable>
              <AppText variant="label">{monthLabel(month)}</AppText>
              <Pressable
                accessibilityLabel="Next month"
                hitSlop={8}
                onPress={() =>
                  setMonth((value) => new Date(value.getFullYear(), value.getMonth() + 1, 1))
                }
              >
                <ChevronRight size={16} color={colors.textSecondary} />
              </Pressable>
            </View>

            <View style={styles.weekRow}>
              {WEEKDAYS.map((day) => (
                <AppText
                  key={day}
                  variant="overline"
                  color={colors.textTertiary}
                  style={styles.weekday}
                >
                  {day}
                </AppText>
              ))}
            </View>

            <View style={styles.grid}>
              {cells.map((date) => {
                const key = formatDate(date);
                const dayEvents = eventsByDate.get(key) ?? [];
                const done = dayEvents.filter((event) => event.completed).length;
                const inMonth = date.getMonth() === month.getMonth();
                return (
                  <Pressable
                    key={key}
                    onPress={() => {
                      setSelectedDate(key);
                      setDayOpen(true);
                    }}
                    accessibilityLabel={`${longDate(key)}${
                      dayEvents.length ? `, ${dayEvents.length} scheduled` : ', nothing scheduled'
                    }`}
                    style={[
                      styles.cell,
                      !inMonth && styles.cellDim,
                      key <= todayKey && fireTint(bucketFor(counts.get(key) ?? 0, maxCount)),
                      key === selectedDate && styles.cellSelected,
                    ]}
                  >
                    <View style={styles.cellTop}>
                      <AppText
                        variant="caption"
                        color={key === todayKey ? colors.text : colors.textTertiary}
                      >
                        {date.getDate()}
                      </AppText>
                      {dayEvents.length > 0 ? (
                        <AppText variant="overline" color={colors.textTertiary}>
                          {done}/{dayEvents.length}
                        </AppText>
                      ) : null}
                    </View>
                    {dayEvents.slice(0, 2).map((event) => (
                      <View
                        key={event.id}
                        style={[styles.chip, event.completed && styles.chipDone]}
                      >
                        <AppText
                          variant="overline"
                          color={event.completed ? colors.textTertiary : colors.text}
                          numberOfLines={1}
                          style={styles.chipText}
                        >
                          {event.startTime ? `${event.startTime} ` : ''}
                          {event.title}
                        </AppText>
                      </View>
                    ))}
                    {dayEvents.length > 2 ? (
                      <AppText variant="overline" color={colors.textTertiary}>
                        +{dayEvents.length - 2} more
                      </AppText>
                    ) : null}
                  </Pressable>
                );
              })}
            </View>
          </Card>

          <Button
            label="Add task"
            onPress={() => openAdd(selectedDate)}
            icon={<Plus size={16} color={colors.onAccent} />}
          />
        </>
      )}

      <Modal visible={dayOpen} transparent animationType="fade" onRequestClose={() => setDayOpen(false)}>
        <View style={styles.overlay}>
          <Card style={styles.dialog}>
            <View style={styles.dialogTitle}>
              <View style={styles.flex}>
                <AppText variant="heading">{longDate(selectedDate)}</AppText>
                <AppText variant="caption" color={colors.textSecondary}>
                  {selectedEvents.length
                    ? `${selectedEvents.length} scheduled`
                    : 'Nothing scheduled'}
                </AppText>
              </View>
              <Pressable onPress={() => setDayOpen(false)} hitSlop={8} accessibilityLabel="Close">
                <AppText variant="label" color={colors.textSecondary}>
                  Close
                </AppText>
              </Pressable>
            </View>

            <ScrollView style={styles.dayList} contentContainerStyle={styles.dayListContent}>
              {selectedEvents.map((event) => (
                <View key={event.id} style={styles.eventRow}>
                  <Pressable
                    onPress={() => toggle(event)}
                    disabled={updateEvent.isPending}
                    hitSlop={8}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: event.completed }}
                    accessibilityLabel={`Mark ${event.title} complete`}
                    style={[styles.eventBox, event.completed && styles.eventBoxChecked]}
                  >
                    {event.completed ? <Check size={12} color={colors.onAccent} /> : null}
                  </Pressable>
                  <View style={styles.flex}>
                    <AppText
                      variant="bodyStrong"
                      color={event.completed ? colors.textTertiary : colors.text}
                      style={event.completed ? styles.strike : undefined}
                      numberOfLines={2}
                    >
                      {event.title}
                    </AppText>
                    <AppText variant="caption" color={colors.textTertiary} numberOfLines={1}>
                      {event.category}
                      {event.startTime
                        ? ` · ${event.startTime}${event.endTime ? `–${event.endTime}` : ''}`
                        : ''}
                    </AppText>
                  </View>
                  <Pressable onPress={() => openEdit(event)} hitSlop={8} accessibilityLabel={`Edit ${event.title}`}>
                    <Pencil size={14} color={colors.textSecondary} />
                  </Pressable>
                  <Pressable onPress={() => confirmDelete(event)} hitSlop={8} accessibilityLabel={`Delete ${event.title}`}>
                    <Trash2 size={14} color={colors.textSecondary} />
                  </Pressable>
                </View>
              ))}
            </ScrollView>

            <Button
              label="Add task"
              variant="secondary"
              onPress={() => openAdd(selectedDate)}
              icon={<Plus size={16} color={colors.text} />}
            />
          </Card>
        </View>
      </Modal>

      <Modal visible={formOpen} transparent animationType="fade" onRequestClose={() => setFormOpen(false)}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.overlay}
        >
          <Card style={styles.dialog}>
            <View style={styles.dialogTitle}>
              <AppText variant="heading">{editing ? 'Edit task' : 'Add task'}</AppText>
            </View>
            <AppText variant="caption" color={colors.textSecondary}>
              {editing ? 'Changes are saved to this schedule.' : 'Adds a task to this schedule.'}
            </AppText>

            <TextField
              label="Task title"
              value={form.title}
              onChangeText={(title) => setForm({ ...form, title })}
              placeholder="Task title"
              autoFocus
            />
            <View style={styles.formRow}>
              <TextField
                label="Date"
                value={form.date}
                onChangeText={(date) => setForm({ ...form, date })}
                placeholder="YYYY-MM-DD"
                containerStyle={styles.flex}
              />
              <TextField
                label="Category"
                value={form.category}
                onChangeText={(category) => setForm({ ...form, category })}
                placeholder="General"
                containerStyle={styles.flex}
              />
            </View>
            <View style={styles.formRow}>
              <TextField
                label="Start"
                value={form.startTime}
                onChangeText={(startTime) => setForm({ ...form, startTime })}
                placeholder="09:00"
                containerStyle={styles.flex}
              />
              <TextField
                label="End"
                value={form.endTime}
                onChangeText={(endTime) => setForm({ ...form, endTime })}
                placeholder="10:00"
                containerStyle={styles.flex}
              />
            </View>

            {formError ? (
              <AppText variant="caption" color={colors.dangerText}>
                {formError}
              </AppText>
            ) : null}

            <View style={styles.dialogFooter}>
              <Button variant="secondary" label="Cancel" onPress={() => setFormOpen(false)} />
              <Button label="Save" onPress={save} />
            </View>
          </Card>
        </KeyboardAvoidingView>
      </Modal>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  backButton: {
    width: 34,
    height: 34,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabs: { gap: space.sm, paddingBottom: space.sm },
  tab: { paddingHorizontal: space.md, paddingVertical: space.sm, borderRadius: radius.sm },
  tabActive: { backgroundColor: colors.accent },
  loading: { paddingVertical: space.xxxl, alignItems: 'center' },
  emptyText: { textAlign: 'center' },

  gridCard: { gap: space.sm, padding: space.md },
  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space.sm,
    paddingBottom: space.xs,
  },
  weekRow: { flexDirection: 'row' },
  weekday: { width: `${100 / 7}%`, textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: {
    width: `${100 / 7}%`,
    minHeight: 62,
    padding: 3,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
  },
  cellDim: { opacity: 0.45 },
  cellSelected: { borderColor: colors.accent, borderWidth: 2 },
  cellTop: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  chip: {
    marginTop: 2,
    paddingHorizontal: 2,
    paddingVertical: 1,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.raised,
  },
  chipDone: { backgroundColor: colors.sunken, borderColor: colors.border },
  chipText: { fontSize: 8, lineHeight: 10, letterSpacing: 0 },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.xl,
  },
  dialog: { width: '100%', maxWidth: 420, gap: space.md, maxHeight: '85%' },
  dialogTitle: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  dialogFooter: { flexDirection: 'row', justifyContent: 'flex-end', gap: space.sm },
  dayList: { flexGrow: 0 },
  dayListContent: { gap: space.sm },
  eventRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.sm },
  eventBox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventBoxChecked: { backgroundColor: colors.accent, borderColor: colors.accent },
  strike: { textDecorationLine: 'line-through' },
  formRow: { flexDirection: 'row', gap: space.md },
});
