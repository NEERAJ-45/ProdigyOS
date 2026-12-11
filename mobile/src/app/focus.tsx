import { Minus, Pause, Play, Plus, Trash2 } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { ScreenShell } from '@/components/layout/screen-shell';
import { BackHeader } from '@/components/ui/back-header';
import { Button, Checkbox, TextField } from '@/components/ui/controls';
import { FadeInSection } from '@/components/ui/fade-in';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { SectionHeader } from '@/components/ui/section';
import { Card } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { usePomodoro, type TimerMode } from '@/hooks/use-pomodoro';
import { readJson, writeJson } from '@/lib/store';
import { colors, radius, space } from '@/theme/tokens';

type FocusTask = {
  id: string;
  title: string;
  done: boolean;
  pomodoros: number;
  estimate: number;
};

const TASKS_KEY = 'focus-tasks';

const MODES: { value: TimerMode; label: string }[] = [
  { value: 'focus', label: 'Focus' },
  { value: 'short', label: 'Short break' },
  { value: 'long', label: 'Long break' },
];

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export default function FocusScreen() {
  const timer = usePomodoro();
  const [tasks, setTasks] = useState<FocusTask[]>([]);
  const [tasksLoaded, setTasksLoaded] = useState(false);
  const [activeId, setActiveId] = useState<string | undefined>();
  const [draft, setDraft] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      const stored = await readJson<FocusTask[]>(TASKS_KEY, []);
      if (active) {
        setTasks(stored);
        setTasksLoaded(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (tasksLoaded) writeJson(TASKS_KEY, tasks);
  }, [tasks, tasksLoaded]);

  const addTask = () => {
    const title = draft.trim();
    if (!title) return;
    const task: FocusTask = {
      id: `ft-${Date.now().toString(36)}`,
      title,
      done: false,
      pomodoros: 0,
      estimate: 1,
    };
    setTasks((prev) => [...prev, task]);
    setActiveId(task.id);
    setDraft('');
  };

  const updateTask = (id: string, patch: Partial<FocusTask>) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...patch } : task)));
  };

  const total = timer.settings[timer.mode] * 60;
  const circumference = 2 * Math.PI * 96;
  const completedInCycle = timer.rounds > 0 && timer.rounds % 4 === 0 ? 4 : timer.rounds % 4;

  return (
    <ScreenShell>
      <FadeInSection index={0}>
        <BackHeader overline="Stay in flow" title="Focus" />
      </FadeInSection>

      <FadeInSection index={1}>
        <Card style={styles.timerCard}>
          <SegmentedControl options={MODES} value={timer.mode} onChange={timer.selectMode} />

          <View style={styles.ring}>
            <Svg width={216} height={216} viewBox="0 0 216 216" style={styles.svg}>
              <Circle cx={108} cy={108} r={96} stroke={colors.raised} strokeWidth={10} fill="none" />
              <Circle
                cx={108}
                cy={108}
                r={96}
                stroke={timer.mode === 'focus' ? colors.accent : colors.success}
                strokeWidth={10}
                fill="none"
                strokeDasharray={`${circumference}`}
                strokeDashoffset={circumference * (1 - timer.progress / 100)}
                strokeLinecap="round"
              />
            </Svg>
            <View style={styles.ringText}>
              <AppText variant="display" tabular>
                {pad(timer.minutes)}:{pad(timer.secs)}
              </AppText>
              <AppText variant="caption" color={colors.textTertiary}>
                {timer.mode === 'focus' ? `Round ${timer.rounds + 1}` : 'Break'}
              </AppText>
            </View>
          </View>

          <View style={styles.dots}>
            {[0, 1, 2, 3].map((index) => (
              <View
                key={index}
                style={[styles.dot, index < completedInCycle && styles.dotFilled]}
              />
            ))}
          </View>

          <View style={styles.actions}>
            <Button
              label={timer.running ? 'Pause' : timer.seconds < total ? 'Resume' : 'Start'}
              icon={
                timer.running ? (
                  <Pause size={16} color={colors.onAccent} />
                ) : (
                  <Play size={16} color={colors.onAccent} />
                )
              }
              onPress={timer.running ? timer.pauseTimer : timer.startTimer}
            />
            <Button label="Reset" variant="secondary" onPress={timer.resetTimer} />
          </View>
        </Card>
      </FadeInSection>

      <FadeInSection index={2}>
        <View style={styles.section}>
          <SectionHeader title="Settings" />
          <Card style={styles.sectionBody}>
            {(['focus', 'short', 'long'] as TimerMode[]).map((mode) => (
              <View key={mode} style={styles.stepperRow}>
                <AppText variant="body" style={styles.flex}>
                  {mode === 'focus' ? 'Focus' : mode === 'short' ? 'Short break' : 'Long break'}
                </AppText>
                <Stepper
                  value={timer.settings[mode]}
                  onChange={(value) => timer.setDuration(mode, value)}
                  max={mode === 'focus' ? 60 : 30}
                  unit="min"
                />
              </View>
            ))}
            <Pressable
              accessibilityRole="switch"
              accessibilityState={{ checked: timer.settings.autoStart }}
              accessibilityLabel="Auto-start next session"
              onPress={() => timer.setAutoStart(!timer.settings.autoStart)}
              style={styles.switchRow}
            >
              <AppText variant="body" style={styles.flex}>
                Auto-start next session
              </AppText>
              <View style={[styles.switch, timer.settings.autoStart && styles.switchOn]}>
                <View style={[styles.knob, timer.settings.autoStart && styles.knobOn]} />
              </View>
            </Pressable>
          </Card>
        </View>
      </FadeInSection>

      <FadeInSection index={3}>
        <View style={styles.section}>
          <SectionHeader title="Tasks" />
          <Card style={styles.sectionBody}>
            <View style={styles.addRow}>
              <TextField
                value={draft}
                onChangeText={setDraft}
                placeholder="What are you focusing on?"
                returnKeyType="done"
                onSubmitEditing={addTask}
                containerStyle={styles.flex}
              />
              <Button label="Add" onPress={addTask} disabled={!draft.trim()} />
            </View>

            {tasks.length === 0 ? (
              <AppText variant="caption" color={colors.textTertiary}>
                No tasks yet. Add one to track pomodoros against it.
              </AppText>
            ) : (
              tasks.map((task) => (
                <Pressable
                  key={task.id}
                  onPress={() => setActiveId(task.id)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: activeId === task.id }}
                  style={[styles.task, activeId === task.id && styles.taskActive]}
                >
                  <Checkbox
                    checked={task.done}
                    label={task.title}
                    onPress={() => updateTask(task.id, { done: !task.done })}
                  />
                  <View style={styles.flex}>
                    <AppText
                      variant="body"
                      color={task.done ? colors.textTertiary : colors.text}
                      style={task.done ? styles.strike : undefined}
                      numberOfLines={2}
                    >
                      {task.title}
                    </AppText>
                    <AppText variant="caption" color={colors.textTertiary}>
                      {task.pomodoros} done · estimate {task.estimate}
                    </AppText>
                  </View>
                  <Stepper
                    value={task.estimate}
                    min={1}
                    max={12}
                    onChange={(estimate) => updateTask(task.id, { estimate })}
                  />
                  <Pressable
                    hitSlop={8}
                    accessibilityLabel={`Delete ${task.title}`}
                    onPress={() => setTasks((prev) => prev.filter((item) => item.id !== task.id))}
                  >
                    <Trash2 size={15} color={colors.textTertiary} />
                  </Pressable>
                </Pressable>
              ))
            )}
          </Card>
        </View>
      </FadeInSection>

    </ScreenShell>
  );
}

function Stepper({
  value,
  onChange,
  min = 1,
  max = 60,
  unit,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  unit?: string;
}) {
  return (
    <View style={styles.stepper}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Decrease"
        hitSlop={6}
        onPress={() => onChange(Math.max(min, value - 1))}
      >
        <Minus size={14} color={colors.textSecondary} />
      </Pressable>
      <AppText variant="label" tabular style={styles.stepperValue}>
        {value}
        {unit ? ` ${unit}` : ''}
      </AppText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Increase"
        hitSlop={6}
        onPress={() => onChange(Math.min(max, value + 1))}
      >
        <Plus size={14} color={colors.textSecondary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  timerCard: { gap: space.lg, alignItems: 'stretch' },
  ring: { alignSelf: 'center', width: 216, height: 216, alignItems: 'center', justifyContent: 'center' },
  svg: { position: 'absolute', transform: [{ rotate: '-90deg' }] },
  ringText: { alignItems: 'center', gap: 2 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: space.sm },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.raised,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  dotFilled: { backgroundColor: colors.accent, borderColor: colors.accent },
  actions: { flexDirection: 'row', gap: space.sm, justifyContent: 'center' },
  section: { gap: space.md },
  sectionBody: { gap: space.md },
  stepperRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.raised,
    borderRadius: radius.sm,
    paddingHorizontal: space.sm,
    minHeight: 32,
  },
  stepperValue: { minWidth: 44, textAlign: 'center' },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, minHeight: 40 },
  switch: {
    width: 44,
    height: 26,
    borderRadius: radius.full,
    backgroundColor: colors.raised,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    padding: 2,
    justifyContent: 'center',
  },
  switchOn: { backgroundColor: colors.accent, borderColor: colors.accent },
  knob: { width: 20, height: 20, borderRadius: radius.full, backgroundColor: colors.textSecondary },
  knobOn: { backgroundColor: colors.onAccent, alignSelf: 'flex-end' },
  addRow: { flexDirection: 'row', alignItems: 'flex-end', gap: space.sm },
  task: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingVertical: space.sm,
    paddingHorizontal: space.sm,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  taskActive: { borderColor: colors.borderStrong, backgroundColor: colors.raised },
  strike: { textDecorationLine: 'line-through' },
});
