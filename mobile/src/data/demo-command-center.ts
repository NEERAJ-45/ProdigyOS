import type { CommandCenterData } from '@/api/types';

const daysAgo = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
};

export const demoCommandCenter: CommandCenterData = {
  dbConnected: false,
  metrics: {
    streak: 14,
    weeklyPct: 62,
    monthlyPct: 48,
    readiness: 71,
    readinessLabel: 'Interview ready',
    weekCount: 18,
    monthCount: 63,
    dueCount: 6,
    solvedTotal: 248,
  },
  activitySeries: [
    { date: daysAgo(13), solved: 2 },
    { date: daysAgo(12), solved: 4 },
    { date: daysAgo(11), solved: 3 },
    { date: daysAgo(10), solved: 6 },
    { date: daysAgo(9), solved: 5 },
    { date: daysAgo(8), solved: 0 },
    { date: daysAgo(7), solved: 4 },
    { date: daysAgo(6), solved: 7 },
    { date: daysAgo(5), solved: 3 },
    { date: daysAgo(4), solved: 5 },
    { date: daysAgo(3), solved: 2 },
    { date: daysAgo(2), solved: 6 },
    { date: daysAgo(1), solved: 4 },
    { date: daysAgo(0), solved: 3 },
  ],
  stats: [
    { value: 248, label: 'SOLVED', sub: 'DSA problems' },
    { value: 6, label: 'DUE TODAY', sub: 'Revision queue' },
    { value: 18, label: 'THIS WEEK', sub: '+4 vs last week' },
    { value: '71%', label: 'READINESS', sub: 'Interview ready' },
  ],
  focusItems: [
    { label: 'Arrays & Hashing', value: '3 of 5 done', badge: 'In progress' },
    { label: 'Spaced revision', value: '6 concepts due', badge: 'Due today' },
    { label: 'System design', value: 'Load balancing', badge: 'Next up' },
  ],
  projects: [
    { name: 'Foundation OS', status: 'On track', progress: '72%' },
    { name: 'DSA Sheet 250', status: 'Behind', progress: '41%' },
    { name: 'System Design', status: 'On track', progress: '58%' },
  ],
  activities: [
    { text: 'Solved “Longest Consecutive Sequence”', createdAt: daysAgo(0) },
    { text: 'Reviewed 3 revision concepts', createdAt: daysAgo(0) },
    { text: 'Completed Day 14 of Foundation OS', createdAt: daysAgo(1) },
  ],
};
