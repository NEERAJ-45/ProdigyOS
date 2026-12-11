import { useRouter } from 'expo-router';
import { useAudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import keyClick from '../../assets/key-click.wav';
import { Image } from 'expo-image';
import fireImage from '../../assets/images/liveemoji-fire.webp';
import { useReducedMotion } from 'react-native-reanimated';
import { Button } from 'heroui-native/button';
import { Card } from 'heroui-native/card';
import { Checkbox } from 'heroui-native/checkbox';
import { Input } from 'heroui-native/input';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Pencil,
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
  type TextInputProps,
  type ViewStyle,
  View,
} from 'react-native';

import { ScreenShell } from '@/components/layout/screen-shell';
import { useCompletions } from '@/hooks/use-completions';
import { buildDayCounts, bucketFor } from '@/lib/heatmap';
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

function TextField({ label, containerStyle, ...props }: TextInputProps & { label: string; containerStyle?: ViewStyle }) {
  return (
    <View className="gap-1.5" style={containerStyle}>
      <AppText variant="label" color={colors.textSecondary}>{label}</AppText>
      <Input accessibilityLabel={label} {...props} />
    </View>
  );
}

export default function CalendarScreen() {
  const router = useRouter();
  const click = useAudioPlayer(keyClick);
  const reduceMotion = useReducedMotion();
  const { data: plans = [], isLoading } = useSchedulePlans();
  const { data: completions } = useCompletions();
  const updateEvent = useUpdateScheduleEvent();
  const createEvent = useCreateScheduleEvent();
  const editEvent = useEditScheduleEvent();
  const deleteEvent = useDeleteScheduleEvent();

  const [activeId, setActiveId] = useState<string | undefined>(undefined);
  const [month, setMonth] = useState(() => new Date());
  const [cellWidth, setCellWidth] = useState(48);
  const [selectedDate, setSelectedDate] = useState(() => formatDate(new Date()));
  const [dayOpen, setDayOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<ScheduleEvent | null>(null);
  const [form, setForm] = useState<FormState>(() => emptyForm(formatDate(new Date())));
  const [formError, setFormError] = useState('');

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

  const toggle = (event: ScheduleEvent, completed: boolean) => {
    if (!activePlan) return;
    updateEvent.mutate({
      scheduleId: activePlan.scheduleId,
      eventId: event.id,
      completed,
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
        <AppText variant="display" accessibilityRole="header" style={styles.flex}>
          {monthLabel(month)}
        </AppText>
        {([-1, 1] as const).map(step => (
          <Pressable key={step} accessibilityRole="button" accessibilityLabel={step < 0 ? 'Previous month' : 'Next month'}
            style={styles.monthControl} onPress={() => setMonth(value => new Date(value.getFullYear(), value.getMonth() + step, 1))}>
            {step < 0 ? <ChevronLeft size={18} color={colors.text} /> : <ChevronRight size={18} color={colors.text} />}
          </Pressable>
        ))}
      </View>

      {plans.length > 1 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>
          {plans.map((plan) => (
            <Pressable
              key={plan.scheduleId}
              onPress={() => {
                 setActiveId(plan.scheduleId);
                 setDayOpen(false);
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
                {plan.name}
              </AppText>
            </Pressable>
          ))}
        </ScrollView>
      ) : activePlan ? <AppText variant="label" color={colors.textSecondary}>{activePlan.name}</AppText> : null}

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

            <ScrollView horizontal contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} onLayout={({ nativeEvent }) => setCellWidth(Math.max(48, Math.floor(nativeEvent.layout.width / 7)))}>
              <View style={{ width: cellWidth * 7 }}>
            <View style={styles.weekRow}>
              {WEEKDAYS.map((day) => (
                <AppText
                  key={day}
                  variant="label"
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
                const count = key <= todayKey ? counts.get(key) ?? 0 : 0;
                const heat = Number(bucketFor(count, maxCount));
                const inMonth = date.getMonth() === month.getMonth();
                return (
                  <Button variant="ghost"
                    key={key}
                    onPress={() => {
                      setSelectedDate(key);
                      setDayOpen(key !== selectedDate || !dayOpen);
                      void Haptics.selectionAsync().catch(() => {});
                      if (click.isLoaded) void click.seekTo(0).then(() => click.play()).catch(() => {});
                    }}
                    accessibilityState={{ selected: key === selectedDate, expanded: key === selectedDate && dayOpen }}
                    accessibilityLabel={`${longDate(key)}, ${count} completions${
                      dayEvents.length ? `, ${dayEvents.length} scheduled` : ', nothing scheduled'
                    }`}
                    style={[
                      styles.cell,
                      !inMonth && styles.cellDim,
                      { width: cellWidth },
                      key === selectedDate && styles.cellSelected,
                    ]}
                  >
                      <AppText
                        variant="bodyStrong"
                        tabular
                        style={key === todayKey ? styles.todayNumber : undefined}
                        color={key === todayKey ? colors.accentText : colors.text}
                      >
                        {date.getDate()}
                      </AppText>
                      <View style={styles.flameSlot}>
                        {heat > 0 && <Image source={fireImage} alt="" autoplay={!reduceMotion} transition={reduceMotion ? 0 : 150} accessible={false} style={{ width: 12 + heat * 3, height: 12 + heat * 3, opacity: 0.4 + heat * 0.15 }} />}
                      </View>
                  </Button>
                );
              })}
            </View>
              </View>
            </ScrollView>
        </>
      )}

      {activePlan && !isLoading && (
          <Card>
            <View style={styles.dialogTitle}>
              <View style={styles.flex}>
                <AppText variant="heading">{longDate(selectedDate)}</AppText>
                 {dayOpen && <AppText variant="caption" color={colors.textSecondary}>
                  {selectedEvents.length
                    ? `${selectedEvents.length} scheduled`
                    : 'Nothing scheduled'}
                 </AppText>}
              </View>
              <Button variant="secondary" accessibilityLabel="Add task" onPress={() => openAdd(selectedDate)}>
                <Button.Label className="text-center">Add +</Button.Label>
              </Button>
            </View>

              {dayOpen && selectedEvents.map((event) => (
                <View key={event.id} style={styles.eventRow}>
                  <Checkbox
                    isSelected={event.completed}
                    onSelectedChange={completed => toggle(event, completed)}
                    hitSlop={8}
                    accessibilityLabel={event.title}
                  />
                  <View style={styles.flex}>
                    {updateEvent.isError && updateEvent.variables?.eventId === event.id && updateEvent.variables.scheduleId === activePlan?.scheduleId && (
                      <AppText variant="caption" color={colors.dangerText} accessibilityLiveRegion="polite">Couldn’t save. Tap the checkbox to retry.</AppText>
                    )}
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
          </Card>
      )}

      <Modal visible={formOpen} transparent animationType="none" onRequestClose={() => setFormOpen(false)}>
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
              <Button variant="secondary" onPress={() => setFormOpen(false)}>Cancel</Button>
              <Button onPress={save}>Save</Button>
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

  monthControl: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  todayNumber: { textDecorationLine: 'underline' },
  weekRow: { flexDirection: 'row' },
  weekday: { width: `${100 / 7}%`, textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: {
    backgroundColor: colors.surface,
    borderBottomWidth: 2,
    borderBottomColor: colors.borderStrong,
    minWidth: 48,
    minHeight: 64,
    paddingHorizontal: 0,
    paddingVertical: 4,
    flexDirection: 'column',
    gap: 0,
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: 6,
  },
  cellDim: { opacity: 0.45 },
  cellSelected: { borderColor: colors.borderControl },
  flameSlot: { minHeight: 30, justifyContent: 'center' },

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
  eventRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.sm },
  strike: { textDecorationLine: 'line-through' },
  formRow: { flexDirection: 'row', gap: space.md },
});
