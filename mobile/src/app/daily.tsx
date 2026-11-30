import { useRouter } from 'expo-router';
import {
  AlertTriangle,
  BarChart3,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  Flame,
  Pause,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  Target,
  Timer,
  Trash2,
  X,
} from 'lucide-react-native';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Circle as SvgCircle, Svg } from 'react-native-svg';

import { ScreenShell } from '@/components/layout/screen-shell';
import { Button, TextField } from '@/components/ui/controls';
import { Badge, Card, IconButton } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { useCommandCenter } from '@/hooks/use-command-center';
import { useDaily, useSyncDaily } from '@/hooks/use-daily';
import { usePomodoro } from '@/hooks/use-pomodoro';
import {
  useSchedulePlans,
  useUpdateScheduleEvent,
  type ScheduleEvent,
  type SchedulePlan,
} from '@/hooks/use-schedule-plans';
import { useSession } from '@/hooks/use-session';
import { formatDate } from '@/lib/revision-scheduler';
import { readJson, writeJson } from '@/lib/store';
import { colors, fonts, radius, space } from '@/theme/tokens';

type Priority = 'must' | 'should' | 'nice';

type Task = {
  id: string;
  title: string;
  time: string;
  difficulty: string;
  priority: Priority;
};

type SyncState = 'idle' | 'saving' | 'saved' | 'error';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function shortDate(key: string): string {
  const [y, m, d] = key.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return `${DOW[date.getDay()]}, ${MON[date.getMonth()]} ${date.getDate()}`;
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function DailyScreen() {
  const router = useRouter();
  const todayKey = formatDate(new Date());
  const now = new Date();
  const dateStr = `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;

  const [tasks, setTasks] = useState<Task[]>([]);
  const [completions, setCompletions] = useState<Record<string, string[]>>({});
  const [note, setNote] = useState('');
  const [ready, setReady] = useState(false);
  const [syncState, setSyncState] = useState<SyncState>('idle');

  const { data: session } = useSession();
  const { data: record } = useDaily(todayKey);
  const syncDaily = useSyncDaily();
  const { data: commandCenter } = useCommandCenter();
  const { data: plans = [] } = useSchedulePlans();
  const updateEvent = useUpdateScheduleEvent();

  useEffect(() => {
    (async () => {
      setTasks(await readJson<Task[]>('daily-custom-tasks', []));
      setCompletions(await readJson<Record<string, string[]>>('daily-completions', {}));
      setReady(true);
    })();
  }, []);

  useEffect(() => {
    if (!record) return;
    if (record.completedTaskIds?.length) {
      setCompletions((prev) => ({ ...prev, [todayKey]: record.completedTaskIds }));
    }
    if (record.note) setNote(record.note);
  }, [record, todayKey]);

  const completed = useMemo(() => new Set(completions[todayKey] ?? []), [completions, todayKey]);

  const persist = (nextTasks: Task[], nextCompleted: string[]) => {
    setTasks(nextTasks);
    const map = { ...completions, [todayKey]: nextCompleted };
    setCompletions(map);
    writeJson('daily-custom-tasks', nextTasks);
    writeJson('daily-completions', map);
    if (!session) return;
    setSyncState('saving');
    syncDaily.mutate(
      { date: todayKey, completedTaskIds: nextCompleted, note },
      { onSettled: (_data, error) => setSyncState(error ? 'error' : 'saved') },
    );
  };

  const toggleTask = (id: string) => {
    const next = completed.has(id)
      ? Array.from(completed).filter((x) => x !== id)
      : [...Array.from(completed), id];
    persist(tasks, next);
  };

  const minutesDone = tasks
    .filter((task) => completed.has(task.id))
    .reduce((sum, task) => sum + (Number.parseInt(task.time, 10) || 0), 0);

  const todayEvents = useMemo(
    () => plans.flatMap((plan) => plan.events.filter((event) => event.date === todayKey)),
    [plans, todayKey],
  );
  const eventsDone = todayEvents.filter((event) => event.completed).length;
  const streak = commandCenter?.data.metrics.streak ?? 0;

  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.accentText} />
      </View>
    );
  }

  return (
    <ScreenShell>
      <View style={styles.headerRow}>
        <View style={styles.headerTitles}>
          <View style={styles.titleRow}>
            <AppText variant="title" accessibilityRole="header">
              Daily Execution
            </AppText>
            <SyncStatus state={syncState} />
          </View>
          <AppText variant="caption" color={colors.textSecondary}>
            {dateStr}
          </AppText>
        </View>
        <Pressable
          onPress={() => router.push('/calendar')}
          accessibilityRole="button"
          style={styles.calendarLink}
        >
          <CalendarDays size={14} color={colors.textSecondary} />
          <AppText variant="caption" color={colors.textSecondary}>
            Edit in calendar
          </AppText>
        </Pressable>
      </View>

      <DailyStats
        dailyStreak={streak}
        minutesDone={minutesDone}
        completedCount={completed.size}
        totalTasks={tasks.length}
        todaySlotsDone={eventsDone}
        totalSlotsToday={todayEvents.length}
      />

      <View style={styles.stack}>
        <MissedSlots
          plans={plans}
          todayKey={todayKey}
          onToggle={(plan, event) =>
            updateEvent.mutate({ scheduleId: plan.scheduleId, eventId: event.id, completed: true })
          }
        />
        <PlanEvents
          plans={plans}
          date={todayKey}
          onToggle={(plan, event) =>
            updateEvent.mutate({
              scheduleId: plan.scheduleId,
              eventId: event.id,
              completed: !event.completed,
            })
          }
        />
        <AdditionalTasks
          tasks={tasks}
          completed={completed}
          onToggle={toggleTask}
          onAdd={(task) => persist([...tasks, task], Array.from(completed))}
          onDelete={(id) =>
            persist(
              tasks.filter((task) => task.id !== id),
              Array.from(completed).filter((x) => x !== id),
            )
          }
          onEdit={(id, updated) =>
            persist(
              tasks.map((task) => (task.id === id ? { ...task, ...updated } : task)),
              Array.from(completed),
            )
          }
        />
      </View>

      <FocusTimer />
    </ScreenShell>
  );
}

function SyncStatus({ state }: { state: SyncState }) {
  if (state === 'idle') return null;
  const copy = {
    saving: { label: 'Saving…', color: colors.textSecondary },
    saved: { label: 'Saved', color: colors.successText },
    error: { label: 'Sync failed', color: colors.dangerText },
  }[state];
  return (
    <View style={styles.syncRow}>
      {state === 'saving' ? (
        <View style={[styles.syncDot, { backgroundColor: copy.color }]} />
      ) : null}
      <AppText variant="caption" color={copy.color}>
        {copy.label}
      </AppText>
    </View>
  );
}

function DailyStats({
  dailyStreak,
  minutesDone,
  completedCount,
  totalTasks,
  todaySlotsDone,
  totalSlotsToday,
}: {
  dailyStreak: number;
  minutesDone: number;
  completedCount: number;
  totalTasks: number;
  todaySlotsDone: number;
  totalSlotsToday: number;
}) {
  const items = [
    {
      label: 'Day Streak',
      value: String(dailyStreak),
      icon: <Flame size={16} color={colors.warningText} />,
      bg: colors.warningSubtle,
    },
    {
      label: 'Min Done',
      value: String(minutesDone),
      icon: <Clock size={16} color={colors.infoText} />,
      bg: colors.infoSubtle,
    },
    {
      label: 'Tasks Done',
      value: `${completedCount}/${totalTasks}`,
      icon: <Target size={16} color={colors.successText} />,
      bg: colors.successSubtle,
    },
    {
      label: 'Slots Done',
      value: `${todaySlotsDone}/${totalSlotsToday}`,
      icon: <BarChart3 size={16} color={colors.purpleText} />,
      bg: colors.purpleSubtle,
    },
  ];

  return (
    <View style={styles.statsGrid}>
      {items.map((item) => (
        <Card key={item.label} style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: item.bg }]}>{item.icon}</View>
          <View>
            <AppText variant="title">{item.value}</AppText>
            <AppText variant="caption" color={colors.textTertiary}>
              {item.label}
            </AppText>
          </View>
        </Card>
      ))}
    </View>
  );
}

function MissedSlots({
  plans,
  todayKey,
  onToggle,
}: {
  plans: SchedulePlan[];
  todayKey: string;
  onToggle: (plan: SchedulePlan, event: ScheduleEvent) => void;
}) {
  const [open, setOpen] = useState(true);

  const rows = useMemo(
    () =>
      plans
        .flatMap((plan) =>
          plan.events
            .filter((event) => event.date < todayKey && !event.completed)
            .map((event) => ({ plan, event })),
        )
        .sort(
          (a, b) =>
            b.event.date.localeCompare(a.event.date) ||
            (a.event.startTime ?? '99:99').localeCompare(b.event.startTime ?? '99:99'),
        ),
    [plans, todayKey],
  );

  if (!rows.length) return null;

  return (
    <Card style={styles.sectionCard}>
      <Pressable
        accessibilityRole="button"
        onPress={() => setOpen((value) => !value)}
        style={styles.sectionHead}
      >
        <View style={styles.rowCenter}>
          <AlertTriangle size={16} color={colors.warningText} />
          <AppText variant="label">
            Catch-up ({rows.length} missed slot{rows.length === 1 ? '' : 's'})
          </AppText>
        </View>
        {open ? (
          <ChevronDown size={16} color={colors.textTertiary} />
        ) : (
          <ChevronRight size={16} color={colors.textTertiary} />
        )}
      </Pressable>

      {open
        ? rows.map(({ plan, event }) => (
            <View key={`${plan.scheduleId}:${event.id}`} style={styles.slotRow}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Mark done"
                hitSlop={8}
                onPress={() => onToggle(plan, event)}
                style={styles.slotBox}
              >
                <Check size={12} color={colors.textTertiary} />
              </Pressable>
              <View style={styles.flex}>
                <AppText variant="body" numberOfLines={1}>
                  {event.title}
                </AppText>
                <AppText variant="caption" color={colors.textTertiary} numberOfLines={1}>
                  {shortDate(event.date)}
                  {event.startTime ? ` · ${event.startTime}${event.endTime ? `–${event.endTime}` : ''}` : ''}
                  {` · ${plan.name}`}
                </AppText>
              </View>
            </View>
          ))
        : null}
    </Card>
  );
}

function PlanEvents({
  plans,
  date,
  onToggle,
}: {
  plans: SchedulePlan[];
  date: string;
  onToggle: (plan: SchedulePlan, event: ScheduleEvent) => void;
}) {
  const rows = plans.flatMap((plan) =>
    plan.events.filter((event) => event.date === date).map((event) => ({ plan, event })),
  );

  if (!rows.length) return null;

  return (
    <Card style={styles.sectionCard}>
      <View style={styles.sectionHead}>
        <AppText variant="label">Calendar plans</AppText>
      </View>
      {rows.map(({ plan, event }) => (
        <View key={`${plan.scheduleId}:${event.id}`} style={styles.slotRow}>
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: event.completed }}
            hitSlop={8}
            onPress={() => onToggle(plan, event)}
            style={[styles.slotBox, event.completed && styles.slotBoxChecked]}
          >
            {event.completed ? <Check size={12} color={colors.onAccent} /> : null}
          </Pressable>
          <View style={styles.flex}>
            <AppText
              variant="body"
              numberOfLines={1}
              color={event.completed ? colors.textTertiary : colors.text}
              style={event.completed ? styles.strike : undefined}
            >
              {event.title}
            </AppText>
            <AppText variant="caption" color={colors.textTertiary} numberOfLines={1}>
              {event.startTime ? `${event.startTime}${event.endTime ? `–${event.endTime}` : ''} · ` : ''}
              {plan.name}
            </AppText>
          </View>
        </View>
      ))}
    </Card>
  );
}

function AdditionalTasks({
  tasks,
  completed,
  onToggle,
  onAdd,
  onDelete,
  onEdit,
}: {
  tasks: Task[];
  completed: Set<string>;
  onToggle: (id: string) => void;
  onAdd: (task: Task) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, task: Task) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editTime, setEditTime] = useState('');
  const [editDifficulty, setEditDifficulty] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditTime(task.time);
    setEditDifficulty(task.difficulty);
  };

  const saveEdit = () => {
    if (!editTitle.trim() || !editingId) return;
    onEdit(editingId, {
      id: editingId,
      title: editTitle.trim(),
      time: editTime,
      difficulty: editDifficulty,
      priority: 'should',
    });
    setEditingId(null);
  };

  const add = () => {
    const title = newTitle.trim();
    if (!title) return;
    onAdd({
      id: `custom-${Date.now()}`,
      title,
      time: '30 min',
      difficulty: 'Custom',
      priority: 'should',
    });
    setNewTitle('');
  };

  return (
    <Card style={styles.sectionCard}>
      <AppText variant="label" style={styles.cardTitle}>
        Additional Tasks
      </AppText>

      {tasks.length === 0 ? (
        <AppText variant="caption" color={colors.textTertiary} style={styles.emptyText}>
          No additional tasks yet.
        </AppText>
      ) : null}

      {tasks.map((task) => {
        const isDone = completed.has(task.id);

        if (editingId === task.id) {
          return (
            <View key={task.id} style={styles.editRow}>
              <TextField
                value={editTitle}
                onChangeText={setEditTitle}
                onSubmitEditing={saveEdit}
                autoFocus
                style={styles.editInput}
                containerStyle={styles.flex}
              />
              <TextField
                value={editTime}
                onChangeText={setEditTime}
                style={[styles.editInput, styles.editTime]}
                containerStyle={styles.editTimeWrap}
              />
              <View style={styles.diffRow}>
                {['Easy', 'Medium', 'Hard'].map((level) => (
                  <Pressable
                    key={level}
                    onPress={() => setEditDifficulty(level)}
                    style={[
                      styles.diffChip,
                      editDifficulty === level && styles.diffChipActive,
                    ]}
                  >
                    <AppText
                      variant="overline"
                      color={
                        editDifficulty === level ? colors.accentText : colors.textTertiary
                      }
                    >
                      {level.slice(0, 1)}
                    </AppText>
                  </Pressable>
                ))}
              </View>
              <Pressable onPress={saveEdit} hitSlop={8} accessibilityLabel="Save task">
                <Check size={14} color={colors.successText} />
              </Pressable>
              <Pressable
                onPress={() => setEditingId(null)}
                hitSlop={8}
                accessibilityLabel="Cancel edit"
              >
                <X size={14} color={colors.dangerText} />
              </Pressable>
            </View>
          );
        }

        return (
          <View key={task.id} style={[styles.taskRow, isDone && styles.taskRowDone]}>
            <Pressable
              onPress={() => onToggle(task.id)}
              hitSlop={8}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: isDone }}
              accessibilityLabel={task.title}
            >
              {isDone ? (
                <CheckCircle2 size={16} color={colors.successText} />
              ) : (
                <Circle size={16} color={colors.textTertiary} />
              )}
            </Pressable>
            <AppText
              variant="body"
              numberOfLines={1}
              color={isDone ? colors.textTertiary : colors.text}
              style={[styles.flex, isDone && styles.strike]}
            >
              {task.title}
            </AppText>
            <AppText variant="caption" color={colors.textTertiary}>
              {task.time}
            </AppText>
            <Pressable onPress={() => startEdit(task)} hitSlop={8} accessibilityLabel="Edit task">
              <Pencil size={12} color={colors.textTertiary} />
            </Pressable>
            <Pressable
              onPress={() => onDelete(task.id)}
              hitSlop={8}
              accessibilityLabel={`Delete ${task.title}`}
            >
              <Trash2 size={12} color={colors.textTertiary} />
            </Pressable>
          </View>
        );
      })}

      <View style={styles.addRow}>
        {showAdd ? (
          <>
            <TextField
              placeholder="Add a custom task..."
              value={newTitle}
              onChangeText={setNewTitle}
              onSubmitEditing={() => {
                add();
                setShowAdd(false);
              }}
              autoFocus
              containerStyle={styles.flex}
            />
            <Pressable
              onPress={() => {
                add();
                setShowAdd(false);
              }}
              disabled={!newTitle.trim()}
              hitSlop={8}
              accessibilityLabel="Confirm add task"
              style={styles.addConfirm}
            >
              <Check size={16} color={colors.text} />
            </Pressable>
            <Pressable
              onPress={() => setShowAdd(false)}
              hitSlop={8}
              accessibilityLabel="Cancel add task"
            >
              <X size={16} color={colors.textSecondary} />
            </Pressable>
          </>
        ) : (
          <Pressable
            onPress={() => {
              setNewTitle('');
              setShowAdd(true);
            }}
            accessibilityRole="button"
            accessibilityLabel="Add a task"
            style={styles.addCircle}
          >
            <Plus size={16} color={colors.textSecondary} />
          </Pressable>
        )}
      </View>
    </Card>
  );
}

function FocusTimer() {
  const {
    timerMode,
    timerRunning,
    timerMinutes,
    timerSecs,
    timerProgress,
    editingTimer,
    editTimerValue,
    startTimer,
    pauseTimer,
    resetTimer,
    switchTimerMode,
    startEditingTimer,
    handleEditTimerChange,
    commitEditTimer,
  } = usePomodoro();

  const circumference = 2 * Math.PI * 70;

  return (
    <Card style={styles.sectionCard}>
      <View style={styles.sectionHead}>
        <View style={styles.rowCenter}>
          <Timer size={16} color={colors.dangerText} />
          <AppText variant="label">Focus Timer</AppText>
        </View>
        <Pressable onPress={switchTimerMode} accessibilityRole="button">
          <Badge label={timerMode === 'work' ? 'Focus' : 'Break'} tone={timerMode === 'work' ? 'danger' : 'success'} />
        </Pressable>
      </View>

      <View style={styles.timerBody}>
        <View style={styles.timerCircle}>
          <Svg width={144} height={144} viewBox="0 0 160 160" style={styles.timerSvg}>
            <SvgCircle cx={80} cy={80} r={70} fill="none" stroke={colors.borderStrong} strokeWidth={8} />
            <SvgCircle
              cx={80}
              cy={80}
              r={70}
              fill="none"
              stroke={timerMode === 'work' ? colors.danger : colors.success}
              strokeWidth={8}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - timerProgress / 100)}
            />
          </Svg>

          {editingTimer ? (
            <TextField
              value={editTimerValue}
              onChangeText={handleEditTimerChange}
              onBlur={commitEditTimer}
              onSubmitEditing={commitEditTimer}
              keyboardType="number-pad"
              autoFocus
              containerStyle={styles.timerEditWrap}
              style={styles.timerEditInput}
            />
          ) : (
            <Pressable
              onPress={() => !timerRunning && startEditingTimer()}
              hitSlop={8}
              accessibilityLabel="Edit timer"
            >
              <AppText variant="title" tabular>
                {pad(timerMinutes)}:{pad(timerSecs)}
              </AppText>
            </Pressable>
          )}
        </View>

        <View style={styles.timerButtons}>
          {!timerRunning ? (
            <Button
              variant="secondary"
              label="Start"
              icon={<Play size={14} color={colors.text} />}
              onPress={startTimer}
              disabled={timerMinutes === 0 && timerSecs === 0}
            />
          ) : (
            <Button
              variant="secondary"
              label="Pause"
              icon={<Pause size={14} color={colors.text} />}
              onPress={pauseTimer}
            />
          )}
          <IconButton label="Reset focus timer" onPress={resetTimer}>
            <RotateCcw size={14} color={colors.text} />
          </IconButton>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  flex: { flex: 1 },
  stack: { gap: space.md },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  headerTitles: { gap: 2, flexShrink: 1 },
  calendarLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  syncRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  syncDot: { width: 6, height: 6, borderRadius: 3 },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md },
  statCard: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.lg,
  },
  statIcon: { width: 36, height: 36, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },

  sectionCard: { gap: space.sm, padding: space.lg },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  cardTitle: { color: colors.text },

  slotRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.md,
    paddingVertical: space.sm,
  },
  slotBox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 3,
  },
  slotBoxChecked: { backgroundColor: colors.accent, borderColor: colors.accent },

  emptyText: { textAlign: 'center', paddingVertical: space.sm },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.sunken,
    borderRadius: radius.sm,
    padding: 10,
  },
  taskRowDone: { borderColor: colors.success, backgroundColor: colors.successSubtle },
  strike: { textDecorationLine: 'line-through' },

  editRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.sunken,
    borderRadius: radius.sm,
    padding: 10,
  },
  editInput: { minHeight: 30, paddingHorizontal: space.sm, fontSize: 12 },
  editTimeWrap: { width: 64, flexGrow: 0, flexShrink: 0 },
  editTime: { minHeight: 30, paddingHorizontal: 6, fontSize: 12 },
  diffRow: { flexDirection: 'row', gap: 4 },
  diffChip: {
    width: 22,
    height: 26,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diffChipActive: { borderColor: colors.accent, backgroundColor: colors.accentSubtle },

  addRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingTop: space.xs },
  addCircle: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addConfirm: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.raised,
    alignItems: 'center',
    justifyContent: 'center',
  },

  timerBody: { alignItems: 'center', gap: space.lg, paddingTop: space.sm },
  timerCircle: { width: 144, height: 144, alignItems: 'center', justifyContent: 'center' },
  timerSvg: { position: 'absolute', transform: [{ rotate: '-90deg' }] },
  timerEditWrap: { width: 80 },
  timerEditInput: {
    minHeight: 40,
    textAlign: 'center',
    fontSize: 24,
    fontFamily: fonts.bold,
    paddingHorizontal: 0,
  },
  timerButtons: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
});
