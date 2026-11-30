import * as Haptics from 'expo-haptics';
import { useCallback, useEffect, useRef, useState } from 'react';

export function usePomodoro(initialWorkMinutes = 25, initialBreakMinutes = 5) {
  const [timerMode, setTimerMode] = useState<'work' | 'break'>('work');
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(initialWorkMinutes * 60);
  const [workMinutes, setWorkMinutes] = useState(initialWorkMinutes);
  const [breakMinutes, setBreakMinutes] = useState(initialBreakMinutes);
  const [editingTimer, setEditingTimer] = useState(false);
  const [editTimerValue, setEditTimerValue] = useState('');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const WORK_TIME = workMinutes * 60;
  const BREAK_TIME = breakMinutes * 60;

  const timerMinutes = Math.floor(timerSeconds / 60);
  const timerSecs = timerSeconds % 60;
  const timerProgress =
    timerMode === 'work'
      ? ((WORK_TIME - timerSeconds) / WORK_TIME) * 100
      : ((BREAK_TIME - timerSeconds) / BREAK_TIME) * 100;

  const pauseTimer = useCallback(() => {
    setTimerRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => setTimerRunning(true), []);

  const resetTimer = useCallback(() => {
    pauseTimer();
    setTimerSeconds(timerMode === 'work' ? WORK_TIME : BREAK_TIME);
  }, [pauseTimer, timerMode, WORK_TIME, BREAK_TIME]);

  const switchTimerMode = useCallback(() => {
    pauseTimer();
    setTimerMode((prev) => {
      const next = prev === 'work' ? 'break' : 'work';
      setTimerSeconds(next === 'work' ? workMinutes * 60 : breakMinutes * 60);
      return next;
    });
  }, [pauseTimer, workMinutes, breakMinutes]);

  useEffect(() => {
    if (!timerRunning) return;
    intervalRef.current = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          intervalRef.current = null;
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [timerRunning]);

  useEffect(() => {
    if (timerRunning || timerSeconds !== 0) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  }, [timerRunning, timerSeconds]);

  const startEditingTimer = useCallback(() => {
    setEditTimerValue(String(timerMinutes));
    setEditingTimer(true);
    Haptics.selectionAsync().catch(() => {});
  }, [timerMinutes]);

  const handleEditTimerChange = useCallback((val: string) => {
    setEditTimerValue(val.replace(/\D/g, ''));
  }, []);

  const commitEditTimer = useCallback(() => {
    setEditingTimer(false);
    const minutes = Math.max(1, Number.parseInt(editTimerValue, 10) || 1);
    if (timerMode === 'work') setWorkMinutes(minutes);
    else setBreakMinutes(minutes);
    setTimerSeconds(minutes * 60);
    setEditTimerValue('');
  }, [editTimerValue, timerMode]);

  return {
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
  };
}
