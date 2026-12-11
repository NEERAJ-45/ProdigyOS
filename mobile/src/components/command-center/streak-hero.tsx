import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { ActivityBars } from '@/components/command-center/activity-bars';
import { AnimatedFlame } from '@/components/ui/animated-flame';
import { AppText } from '@/components/ui/text';
import { colors, radius, space } from '@/theme/tokens';

export function StreakHero({
  streak,
  weekCount,
  dueCount,
  series,
}: {
  streak: number;
  weekCount: number;
  dueCount: number;
  series: { date: string; solved: number }[];
}) {
  return (
    <LinearGradient
      colors={[colors.purpleSubtle, colors.surface] as const}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.hero}
    >
      <View style={styles.top}>
        <View style={styles.titles}>
          <AppText variant="overline" color={colors.purpleText} uppercase>
            Current streak
          </AppText>
          <View style={styles.valueRow}>
            <AppText variant="display" tabular>
              {streak}
            </AppText>
            <AppText variant="body" color={colors.textSecondary} style={styles.unit}>
              days
            </AppText>
          </View>
        </View>
        <View style={styles.flame}>
          <AnimatedFlame />
        </View>
      </View> 

      <ActivityBars series={series} />

      <View style={styles.footer}>
        <AppText variant="label" color={colors.textSecondary}>
          {weekCount} solved this week
        </AppText>
        <View style={styles.dot} />
        <AppText variant="label" color={colors.textSecondary}>
          {dueCount} due today
        </AppText>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: space.lg,
    padding: space.lg,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
  },
  top: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  titles: { gap: 2 },
  valueRow: { flexDirection: 'row', alignItems: 'baseline', gap: space.sm },
  unit: { paddingBottom: 2 },
  flame: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.purpleSubtle,
  },
  footer: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  dot: { width: 3, height: 3, borderRadius: 2, backgroundColor: colors.textTertiary },
});
