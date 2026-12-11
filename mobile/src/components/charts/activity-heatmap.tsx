import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/text';
import { buildHeatmap, type HeatmapBucket } from '@/lib/analytics-charts';
import { colors, radius, space } from '@/theme/tokens';

const BUCKET_COLORS: Record<HeatmapBucket, string> = {
  '0': colors.raised,
  '1': '#243048',
  '2': '#37456a',
  '3': '#4b5a88',
  '4': colors.accent,
};

export function ActivityHeatmap({ dates, today = new Date() }: { dates: string[]; today?: Date }) {
  const heatmap = buildHeatmap(dates, today);

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <View style={styles.labelColumn} />
        <View style={styles.weeks}>
          {heatmap.weekLabels.map((label, index) => (
            <AppText
              key={`${label}-${index}`}
              variant="caption"
              color={colors.textTertiary}
              style={styles.weekLabel}
              numberOfLines={1}
            >
              {index % 2 === 0 ? label.split(' ')[1] : ''}
            </AppText>
          ))}
        </View>
      </View>

      {heatmap.dayLabels.map((day, dayIndex) => (
        <View key={day} style={styles.row}>
          <View style={styles.labelColumn}>
            <AppText variant="caption" color={colors.textTertiary}>
              {dayIndex % 2 === 1 ? day.charAt(0) : ''}
            </AppText>
          </View>
          <View style={styles.weeks}>
            {heatmap.cells
              .filter((cell) => cell.day === dayIndex)
              .map((cell) => (
                <View
                  key={cell.date}
                  accessibilityLabel={`${cell.date}: ${cell.count} completed`}
                  style={[
                    styles.cell,
                    { backgroundColor: BUCKET_COLORS[cell.bucket] },
                    cell.future && styles.future,
                  ]}
                />
              ))}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  labelColumn: { width: 22 },
  weeks: { flex: 1, flexDirection: 'row', justifyContent: 'space-between' },
  weekLabel: { flex: 1, textAlign: 'center' },
  cell: {
    flex: 1,
    aspectRatio: 1,
    maxWidth: 34,
    marginHorizontal: 2,
    borderRadius: radius.sm,
  },
  future: { opacity: 0.25 },
});
