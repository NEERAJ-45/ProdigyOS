import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/text';
import { buildHeatmap, FIRE_COLORS } from '@/lib/heatmap';
import { colors, space } from '@/theme/tokens';

export function FireHeatmap({ dates }: { dates: string[] }) {
  const { cells, dayLabels, weekLabels } = useMemo(() => buildHeatmap(dates, new Date()), [dates]);
  return (
    <View style={styles.wrap}>
      <View style={styles.grid}>
        <View style={styles.column}>
          {dayLabels.map((day) => (
            <AppText key={day} variant="overline" color={colors.textTertiary} style={styles.label}>{day[0]}</AppText>
          ))}
        </View>
        {weekLabels.map((label, week) => (
          <View key={label} style={styles.column}>
            {cells.slice(week * 7, week * 7 + 7).map((cell) => (
              <View key={cell.date} accessible
                accessibilityLabel={`${cell.count} completion${cell.count === 1 ? '' : 's'} on ${cell.date}`}
                style={[styles.cell, { backgroundColor: FIRE_COLORS[Number(cell.bucket)] }]} />
            ))}
          </View>
        ))}
      </View>
      <View style={styles.legend}>
        <AppText variant="overline" color={colors.textTertiary}>Less</AppText>
        {FIRE_COLORS.map((backgroundColor) => <View key={backgroundColor} style={[styles.swatch, { backgroundColor }]} />)}
        <AppText variant="overline" color={colors.textTertiary}>More</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space.sm },
  grid: { flexDirection: 'row', gap: 3 },
  column: { gap: 3 },
  label: { width: 14, height: 14, lineHeight: 14, fontSize: 9, textAlign: 'center' },
  cell: { width: 14, height: 14, borderRadius: 3 },
  legend: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 4 },
  swatch: { width: 10, height: 10, borderRadius: 2 },
});
