import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/text';
import { weekdayLetter } from '@/lib/time';
import { colors, radius, space } from '@/theme/tokens';

const MAX_BAR = 34;

export function ActivityBars({
  series,
}: {
  series: { date: string; solved: number }[];
}) {
  const days = series.slice(-7);
  const max = Math.max(1, ...days.map((d) => d.solved));

  return (
    <View style={styles.wrap} accessibilityLabel="Solved problems over the last seven days">
      {days.map((day, i) => {
        const isToday = i === days.length - 1;
        const height = day.solved === 0 ? 4 : Math.round(6 + (day.solved / max) * MAX_BAR);
        return (
          <View key={day.date} style={styles.column}>
            <View
              style={[
                styles.bar,
                {
                  height,
                  backgroundColor: day.solved === 0 ? colors.raised : colors.accent,
                  opacity: isToday ? 1 : 0.55,
                },
              ]}
            />
            <AppText variant="overline" color={isToday ? colors.accentText : colors.textTertiary}>
              {weekdayLetter(day.date)}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: space.sm,
    minHeight: 56,
  },
  column: { flex: 1, alignItems: 'center', gap: 6 },
  bar: { width: '100%', borderRadius: radius.sm / 2 },
});
