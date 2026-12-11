import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/text';
import type { WeeklyActivityPoint } from '@/lib/analytics-charts';
import { colors, radius, space } from '@/theme/tokens';

export function WeeklyBars({ points }: { points: WeeklyActivityPoint[] }) {
  const max = Math.max(1, ...points.map((point) => point.value));

  return (
    <View style={styles.row} accessibilityRole="image" accessibilityLabel="Weekly activity">
      {points.map((point, index) => (
        <View key={`${point.label}-${index}`} style={styles.column}>
          <View style={styles.track}>
            <View
              style={[
                styles.bar,
                { height: `${Math.max(4, (point.value / max) * 100)}%` },
                point.value === 0 && styles.empty,
              ]}
            />
          </View>
          <AppText variant="caption" color={colors.textTertiary} numberOfLines={1}>
            {point.label.split(' ')[1]}
          </AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: space.xs },
  column: { flex: 1, alignItems: 'center', gap: 4 },
  track: {
    width: '100%',
    height: 72,
    justifyContent: 'flex-end',
    backgroundColor: colors.sunken,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  bar: { width: '100%', backgroundColor: colors.accent, borderRadius: radius.sm },
  empty: { backgroundColor: colors.raised },
});
