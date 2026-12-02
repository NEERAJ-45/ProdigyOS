import { router } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { useMemo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/layout/screen-shell';
import { FadeInSection } from '@/components/ui/fade-in';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Badge, Card, ProgressBar } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { Chip } from '@/components/ui/controls';
import { ROADMAP_CATEGORIES } from '@/data/roadmaps';
import { useCompletions } from '@/hooks/use-completions';
import { useSession } from '@/hooks/use-session';
import { colors, space, type ToneName } from '@/theme/tokens';

const DIFFICULTY_TONE: Record<string, ToneName> = {
  Easy: 'success',
  'Easy-Medium': 'info',
  Medium: 'warning',
  'Medium-Hard': 'warning',
  Hard: 'danger',
};

export default function RoadmapsScreen() {
  const { data: session } = useSession();
  const { data: rows, isLoading } = useCompletions();

  const progress = useMemo(() => {
    const doneByKey = new Map<string, Set<string>>();
    for (const row of rows ?? []) {
      const set = doneByKey.get(row.storagePrefix) ?? new Set<string>();
      set.add(row.itemId);
      doneByKey.set(row.storagePrefix, set);
    }

    const result: Record<string, number> = {};
    for (const category of ROADMAP_CATEGORIES) {
      const done = category.storageKeys.reduce(
        (sum, key) => sum + (doneByKey.get(key)?.size ?? 0),
        0,
      );
      result[category.slug] =
        category.total > 0 ? Math.min(100, Math.round((done / category.total) * 100)) : 0;
    }
    return result;
  }, [rows]);

  return (
    <ScreenShell>
      <FadeInSection index={0}>
        <ScreenHeader overline="Structured paths" title="Roadmaps" />
        <AppText variant="caption" color={colors.textTertiary} style={styles.sub}>
          {session
            ? 'Progress synced from your account.'
            : 'Signed out — progress appears once you sign in.'}
        </AppText>
      </FadeInSection>

      {isLoading ? (
        <ActivityIndicator color={colors.accentText} style={styles.spinner} />
      ) : (
        ROADMAP_CATEGORIES.map((category, index) => {
          const pct = progress[category.slug] ?? 0;
          return (
            <FadeInSection key={category.slug} index={index + 1}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Open ${category.title}`}
                onPress={() =>
                  router.push({
                    pathname: '/roadmaps/[slug]',
                    params: { slug: category.slug },
                  })
                }
                style={({ pressed }) => pressed && styles.pressed}
              >
                <Card style={styles.card}>
                  <View style={styles.top}>
                    <AppText variant="heading" style={styles.title}>
                      {category.title}
                    </AppText>
                    <Badge
                      label={category.difficulty}
                      tone={DIFFICULTY_TONE[category.difficulty] ?? 'neutral'}
                    />
                  </View>

                  <AppText variant="caption" color={colors.textSecondary} numberOfLines={3}>
                    {category.description}
                  </AppText>

                  <View style={styles.chips}>
                    {category.topics.slice(0, 2).map((topic) => (
                      <Chip key={topic} label={topic} />
                    ))}
                    {category.topics.length > 2 ? (
                      <Chip label={`+${category.topics.length - 2}`} />
                    ) : null}
                  </View>

                  <View style={styles.progressRow}>
                    <AppText variant="caption" color={colors.textTertiary}>
                      {category.hours}h total
                    </AppText>
                    <View style={styles.progressRight}>
                      <AppText variant="caption" color={colors.textTertiary}>
                        {pct}%
                      </AppText>
                      <ChevronRight size={16} color={colors.textTertiary} />
                    </View>
                  </View>
                  <ProgressBar value={pct} />
                </Card>
              </Pressable>
            </FadeInSection>
          );
        })
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  sub: { marginTop: space.xs },
  spinner: { marginTop: space.xl },
  card: { gap: space.md },
  top: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: space.md },
  title: { flex: 1 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  progressRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  progressRight: { flexDirection: 'row', alignItems: 'center', gap: space.xs },
  pressed: { opacity: 0.7 },
});
