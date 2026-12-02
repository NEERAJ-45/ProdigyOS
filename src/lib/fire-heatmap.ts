import type { HeatmapBucket } from '@/lib/analytics-charts';

export const FIRE_COLORS = ['#1c1917', '#451a03', '#9a3412', '#ea580c', '#fbbf24'];

export function fireTint(bucket: HeatmapBucket): { backgroundColor?: string; borderColor?: string; boxShadow?: string } {
  if (bucket === '0') return {};
  const color = FIRE_COLORS[Number(bucket)];
  return {
    backgroundColor: `${color}33`,
    borderColor: `${color}99`,
    ...(bucket === '4' && { boxShadow: '0 0 12px rgba(251,191,36,0.35)' }),
  };
}
