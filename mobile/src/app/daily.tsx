import { Plus, Trash2 } from 'lucide-react-native';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/layout/screen-shell';
import { FadeInSection } from '@/components/ui/fade-in';
import { ScreenHeader } from '@/components/ui/screen-header';
import { SectionHeader } from '@/components/ui/section';
import { StatTile } from '@/components/ui/stat-tile';
import { Card } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { Button, Checkbox, TextField } from '@/components/ui/controls';
import { useCommandCenter } from '@/hooks/use-command-center';
import { useDaily, useSyncDaily } from '@/hooks/use-daily';
import { useSession } from '@/hooks/use-session';
import { formatDate } from '@/lib/revision-scheduler';
import { readJson, writeJson } from '@/lib/store';
import { colors, radius, space } from '@/theme/tokens';

type DailyTask = { id: string; title: string; minutes: number };

const TASKS_KEY = 'daily-tasks';

export default function DailyScreen() {
  const today = formatDate(new Date());
  const [tasks, setTasks] = useState<DailyTask[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);
  const [title, setTitle] = useState('');
  const [minutes, setMinutes] = useState('');
  const [ready, setReady] = useState(false);

  const { data: session } = useSession();
  const { data: record } = useDaily(today);
  const syncDaily = useSyncDaily();
  const { data: commandCenter } = useCommandCenter();

  useEffect(() => {
    (async () => {
      setTasks(await readJson<DailyTask[]>(TASKS_KEY, []));
      setCompleted(await readJson<string[]>(`daily-completed-${today}`, []));
      setReady(true);
    })();
  }, [today]);

  useEffect(() => {
    if (record?.completedTaskIds?.length) setCompleted(record.completedTaskIds);
  }, [record]);

  const persist = useCallback(
    (nextCompleted: string[], nextTasks = tasks) => {
      setCompleted(nextCompleted);
      writeJson(`daily-completed-${today}`, nextCompleted);
      writeJson(TASKS_KEY, nextTasks);
      if (session) {
        syncDaily.mutate({
          date: today,
          completedTaskIds: nextCompleted,
          note: record?.note ?? '',
        });
      }
    },
    [today, tasks, session, syncDaily, record?.note],
  );

  const toggle = (id: string) => {
    persist(completed.includes(id) ? completed.filter((x) => x !== id) : [...completed, id]);
  };

  const addTask = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    const next = [
      ...tasks,
      { id: `${Date.now()}`, title: trimmed, minutes: Number.parseInt(minutes, 10) || 0 },
    ];
    setTasks(next);
    writeJson(TASKS_KEY, next);
    setTitle('');
    setMinutes('');
  };

  const removeTask = (id: string) => {
    const next = tasks.filter((task) => task.id !== id);
    setTasks(next);
    writeJson(TASKS_KEY, next);
    persist(
      completed.filter((x) => x !== id),
      next,
    );
  };

  const minutesDone = useMemo(
    () =>
      tasks
        .filter((task) => completed.includes(task.id))
        .reduce((sum, task) => sum + task.minutes, 0),
    [tasks, completed],
  );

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
      <FadeInSection index={0}>
        <ScreenHeader overline={today} title="Daily Execution" />
      </FadeInSection>

      <FadeInSection index={1}>
        <View style={styles.grid}>
          <StatTile value={streak} label="Streak" sub="days" />
          <StatTile value={`${completed.length}/${tasks.length}`} label="Tasks" sub="today" />
          <StatTile value={minutesDone} label="Focus" sub="minutes" />
        </View>
      </FadeInSection>

      <FadeInSection index={2}>
        <View style={styles.section}>
          <SectionHeader title="Add a task" />
          <Card style={styles.addCard}>
            <TextField
              placeholder="What will you finish today?"
              value={title}
              onChangeText={setTitle}
              onSubmitEditing={addTask}
              returnKeyType="done"
            />
            <View style={styles.addRow}>
              <TextField
                placeholder="Minutes"
                value={minutes}
                onChangeText={setMinutes}
                keyboardType="number-pad"
                containerStyle={styles.minutesInput}
              />
              <Button label="Add" onPress={addTask} icon={<Plus size={16} color={colors.onAccent} />} />
            </View>
          </Card>
        </View>
      </FadeInSection>

      <FadeInSection index={3}>
        <View style={styles.section}>
          <SectionHeader title="Today's tasks" />
          <Card style={styles.listCard}>
            {tasks.length === 0 ? (
              <AppText variant="caption" color={colors.textTertiary} style={styles.empty}>
                No tasks yet. Add your first one above.
              </AppText>
            ) : (
              tasks.map((task) => {
                const isDone = completed.includes(task.id);
                return (
                  <View key={task.id} style={styles.taskRow}>
                    <Checkbox
                      checked={isDone}
                      onPress={() => toggle(task.id)}
                      label={task.title}
                    />
                    <View style={styles.taskText}>
                      <AppText
                        variant="body"
                        color={isDone ? colors.textTertiary : colors.text}
                        style={isDone ? styles.done : undefined}
                        numberOfLines={2}
                      >
                        {task.title}
                      </AppText>
                      {task.minutes ? (
                        <AppText variant="caption" color={colors.textTertiary}>
                          {task.minutes} min
                        </AppText>
                      ) : null}
                    </View>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Delete ${task.title}`}
                      hitSlop={10}
                      onPress={() => removeTask(task.id)}
                    >
                      <Trash2 size={16} color={colors.textTertiary} strokeWidth={1.75} />
                    </Pressable>
                  </View>
                );
              })
            )}
          </Card>
          {!session ? (
            <AppText variant="caption" color={colors.textTertiary}>
              Signed out — tasks stay on this device only.
            </AppText>
          ) : null}
        </View>
      </FadeInSection>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md },
  section: { gap: space.md },
  addCard: { gap: space.md },
  addRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  minutesInput: { width: 96, flexGrow: 0, flexShrink: 0 },
  listCard: { paddingVertical: space.sm, gap: space.xs },
  empty: { paddingVertical: space.md },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    minHeight: 44,
    paddingVertical: space.xs,
  },
  taskText: { flex: 1, gap: 2 },
  done: { textDecorationLine: 'line-through' },
  card: { borderRadius: radius.lg },
});
