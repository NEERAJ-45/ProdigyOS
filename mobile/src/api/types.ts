export type CommandCenterMetrics = {
  streak: number;
  weeklyPct: number;
  monthlyPct: number;
  readiness: number;
  readinessLabel: string;
  weekCount: number;
  monthCount: number;
  dueCount: number;
  solvedTotal: number;
};

export type CommandCenterStat = {
  value: string | number;
  label: string;
  sub: string;
};

export type FocusItem = {
  label: string;
  value: string;
  badge: string;
};

export type ProjectItem = {
  name: string;
  status: string;
  progress: number;
};

export type ActivityItem = {
  text: string;
  createdAt: string;
};

export type CommandCenterData = {
  dbConnected: boolean;
  metrics: CommandCenterMetrics;
  activitySeries: { date: string; solved: number }[];
  stats: CommandCenterStat[];
  focusItems: FocusItem[];
  projects: ProjectItem[];
  activities: ActivityItem[];
};

export type DataSource = 'live' | 'demo';

export type DemoReason = 'unauthorized' | 'offline';
