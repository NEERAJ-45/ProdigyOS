import * as Haptics from 'expo-haptics';
import * as Notifications from 'expo-notifications';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

import { readJson, writeJson } from '@/lib/store';

export type TimerMode = 'focus' | 'short' | 'long';

export type FocusSettings = {
  focus: number;
  short: number;
  long: number;
  autoStart: boolean;
};

const SETTINGS_KEY = 'focus-settings';
const ROUNDS_KEY = 'focus-rounds';

const DEFAULT_SETTINGS: FocusSettings = { focus: 25, short: 5, long: 15, autoStart: true };

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

function minutesFor(mode: TimerMode, settings: FocusSettings): number {
  if (mode === 'focus') return settings.focus;
  if (mode === 'short') return settings.short;
  return settings.long;
}

function clampDuration(mode: TimerMode, minutes: number): number {
  const max = mode === 'focus' ? 60 : 30;
  return Math.max(1, Math.min(max, Math.round(minutes) || 1));
}

async function requestNotificationPermission() {
  try {
    const { status } = await Notifications.getPermissionsAsync();
    if (status !== 'granted') await Notifications.requestPermissionsAsync();
  } catch {
    // ponytail: notifications are a nicety; timer still works without them
  }
}

async function notifySessionComplete(mode: TimerMode) {
  try {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('focus', {
        name: 'Focus timer',
        importance: Notifications.AndroidImportance.DEFAULT,
      });
    }
    await Notifications.scheduleNotificationAsync({
      content: {
        title: mode === 'focus' ? 'Focus session complete' : 'Break over',
        body:
          mode === 'focus'
            ? 'Nice work. Take a short break.'
            : 'Ready for the next focus session?',
      },
      trigger: null,
    });
  } catch {
    // ponytail: notification failures never block the timer
  }
}

export function usePomodoro(initialWorkMinutes = 25, initialBreakMinutes = 5) {
  const [settings, setSettings] = useState<FocusSettings>(() => ({
    ...DEFAULT_SETTINGS,
    focus: initialWorkMinutes,
    short: initialBreakMinutes,
  }));
  const [rounds, setRounds] = useState(0);
  const [mode, setMode] = useState<TimerMode>('focus');
  const [seconds, setSeconds] = useState(initialWorkMinutes * 60);
  const [running, setRunning] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const [editingTimer, setEditingTimer] = useState(false);
  const [editTimerValue, setEditTimerValue] = useState('');
  const settingsRef = useRef(settings);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    let active = true;
    (async () => {
      const stored = await readJson<FocusSettings>(SETTINGS_KEY, DEFAULT_SETTINGS);
      const storedRounds = await readJson<number>(ROUNDS_KEY, 0);
      if (!active) return;
      const next = { ...DEFAULT_SETTINGS, ...stored };
      setSettings(next);
      setRounds(Number.isFinite(storedRounds) ? storedRounds : 0);
      setSeconds(minutesFor('focus', next) * 60);
      setLoaded(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (loaded) writeJson(SETTINGS_KEY, settings);
  }, [settings, loaded]);

  useEffect(() => {
    if (loaded) writeJson(ROUNDS_KEY, rounds);
  }, [rounds, loaded]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!running || seconds > 0) return;

    setRunning(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    notifySessionComplete(mode);

    const nextRounds = mode === 'focus' ? rounds + 1 : rounds;
    if (mode === 'focus') setRounds(nextRounds);
    const nextMode: TimerMode =
      mode === 'focus' ? (nextRounds % 4 === 0 ? 'long' : 'short') : 'focus';
    const current = settingsRef.current;
    setMode(nextMode);
    setSeconds(minutesFor(nextMode, current) * 60);
    if (current.autoStart) setRunning(true);
  }, [running, seconds, mode, rounds]);

  const startTimer = useCallback(() => {
    void requestNotificationPermission();
    setRunning(true);
  }, []);

  const pauseTimer = useCallback(() => setRunning(false), []);

  const resetTimer = useCallback(() => {
    setRunning(false);
    setSeconds(minutesFor(mode, settingsRef.current) * 60);
  }, [mode]);

  const selectMode = useCallback((next: TimerMode) => {
    setRunning(false);
    setMode(next);
    setSeconds(minutesFor(next, settingsRef.current) * 60);
  }, []);

  const switchTimerMode = useCallback(() => {
    selectMode(mode === 'focus' ? 'short' : 'focus');
  }, [mode, selectMode]);

  const setDuration = useCallback(
    (target: TimerMode, minutes: number) => {
      const value = clampDuration(target, minutes);
      setSettings((prev) => ({ ...prev, [target]: value }));
      if (mode === target) {
        setRunning(false);
        setSeconds(value * 60);
      }
    },
    [mode],
  );

  const setAutoStart = useCallback((autoStart: boolean) => {
    setSettings((prev) => ({ ...prev, autoStart }));
  }, []);

  const total = minutesFor(mode, settings) * 60;
  const timerProgress = total > 0 ? ((total - seconds) / total) * 100 : 0;

  const startEditingTimer = useCallback(() => {
    setEditTimerValue(String(minutesFor(mode, settingsRef.current)));
    setEditingTimer(true);
    Haptics.selectionAsync().catch(() => {});
  }, [mode]);

  const handleEditTimerChange = useCallback((val: string) => {
    setEditTimerValue(val.replace(/\D/g, ''));
  }, []);

  const commitEditTimer = useCallback(() => {
    setEditingTimer(false);
    setDuration(mode, Number.parseInt(editTimerValue, 10) || 1);
    setEditTimerValue('');
  }, [editTimerValue, mode, setDuration]);

  return {
    mode,
    settings,
    rounds,
    running,
    seconds,
    minutes: Math.floor(seconds / 60),
    secs: seconds % 60,
    progress: timerProgress,
    startTimer,
    pauseTimer,
    resetTimer,
    selectMode,
    switchTimerMode,
    setDuration,
    setAutoStart,
    editingTimer,
    editTimerValue,
    startEditingTimer,
    handleEditTimerChange,
    commitEditTimer,

    timerMode: mode === 'focus' ? ('work' as const) : ('break' as const),
    timerRunning: running,
    timerMinutes: Math.floor(seconds / 60),
    timerSecs: seconds % 60,
    timerProgress,
  };
}
