import * as Haptics from 'expo-haptics';
import { ArrowUpRight, ChevronRight, Search } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { FocusItem } from '@/api/types';
import { StreakHero } from '@/components/command-center/streak-hero';
import { Dock, type DockTab } from '@/components/ui/dock';
import { FadeInSection } from '@/components/ui/fade-in';
import { ScreenHeader } from '@/components/ui/screen-header';
import { ListRow, SectionHeader } from '@/components/ui/section';
import { StatTile } from '@/components/ui/stat-tile';
import { Badge, Card, IconButton, ProgressBar } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { useCommandCenter } from '@/hooks/use-command-center';
import { relativeTime, todayLabel } from '@/lib/time';
import { colors, layout, radius, space, type ToneName } from '@/theme/tokens';

function badgeTone(label: string): ToneName {
  const value = label.toLowerCase();
  if (value.includes('due') || value.includes('behind')) return 'warning';
  if (value.includes('progress') || value.includes('track')) return 'accent';
  if (value.includes('done') || value.includes('complete')) return 'success';
  return 'neutral';
}

function focusTone(index: number): string {
  return [colors.accentText, colors.warningText, colors.infoText][index % 3];
}

export default function CommandCenterScreen() {
  const { data, isLoading } = useCommandCenter();
  const [activeTab, setActiveTab] = useState<DockTab>('home');

  const onSelect = useCallback((tab: DockTab) => {
    Haptics.selectionAsync();
    setActiveTab(tab);
  }, []);

  if (isLoading || !data) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.accentText} />
      </View>
    );
  }

  const { metrics, stats, focusItems, projects, activities, activitySeries } = data.data;

  return (
    <View style={styles.root}>
      <SafeAreaView edges={['top']} style={styles.safe}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <FadeInSection index={0}>
            <ScreenHeader
              overline={todayLabel()}
              title="Command Center"
              right={
                <IconButton label="Search">
                  <Search size={18} color={colors.textSecondary} strokeWidth={1.75} />
                </IconButton>
              }
            />
            {data.source === 'demo' ? (
              <View style={styles.demoRow}>
                <Badge label="Demo data" tone="warning" />
                <AppText variant="caption" color={colors.textTertiary}>
                  API unreachable — showing sample data
                </AppText>
              </View>
            ) : null}
          </FadeInSection>

          <FadeInSection index={1}>
            <StreakHero
              streak={metrics.streak}
              weekCount={metrics.weekCount}
              dueCount={metrics.dueCount}
              series={activitySeries}
            />
          </FadeInSection>

          <FadeInSection index={2}>
            <View style={styles.grid}>
              {stats.slice(0, 4).map((stat) => (
                <StatTile
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  sub={stat.sub}
                />
              ))}
            </View>
          </FadeInSection>

          <FadeInSection index={3}>
            <View style={styles.section}>
              <SectionHeader title="Focus today" action="See all" />
              <Card style={styles.listCard}>
                {focusItems.map((item: FocusItem, index) => (
                  <ListRow
                    key={item.label}
                    leading={<View style={[styles.dot, { backgroundColor: focusTone(index) }]} />}
                    title={item.label}
                    meta={item.value}
                    trailing={
                      <View style={styles.trailing}>
                        <Badge label={item.badge} tone={badgeTone(item.badge)} />
                        <ChevronRight size={16} color={colors.textTertiary} strokeWidth={1.75} />
                      </View>
                    }
                  />
                ))}
              </Card>
            </View>
          </FadeInSection>

          <FadeInSection index={4}>
            <View style={styles.section}>
              <SectionHeader title="Projects" action="See all" />
              <Card style={styles.projectsCard}>
                {projects.map((project) => (
                  <View key={project.name} style={styles.project}>
                    <View style={styles.projectTop}>
                      <AppText variant="bodyStrong" numberOfLines={1} style={styles.projectName}>
                        {project.name}
                      </AppText>
                      <Badge label={project.status} tone={badgeTone(project.status)} />
                    </View>
                    <ProgressBar value={project.progress} />
                    <View style={styles.projectMeta}>
                      <AppText variant="caption" color={colors.textTertiary}>
                        {project.progress}% complete
                      </AppText>
                      <ArrowUpRight size={14} color={colors.textTertiary} strokeWidth={1.75} />
                    </View>
                  </View>
                ))}
              </Card>
            </View>
          </FadeInSection>

          <FadeInSection index={5}>
            <View style={styles.section}>
              <SectionHeader title="Recent activity" />
              <Card style={styles.listCard}>
                {activities.slice(0, 4).map((activity) => (
                  <View key={activity.text} style={styles.activity}>
                    <View style={styles.activityDot} />
                    <AppText variant="body" style={styles.activityText} numberOfLines={2}>
                      {activity.text}
                    </AppText>
                    <AppText variant="caption" color={colors.textTertiary}>
                      {relativeTime(activity.createdAt)}
                    </AppText>
                  </View>
                ))}
              </Card>
            </View>
          </FadeInSection>
        </ScrollView>
      </SafeAreaView>

      <SafeAreaView edges={['bottom']} style={styles.dockWrap}>
        <Dock active={activeTab} onSelect={onSelect} />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  safe: { flex: 1 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  content: {
    paddingHorizontal: layout.screenX,
    paddingTop: space.sm,
    paddingBottom: layout.dockHeight + space.xxxl,
    gap: space.xl,
  },
  demoRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: space.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md },
  section: { gap: space.md },
  listCard: { paddingVertical: space.sm, gap: 2 },
  projectsCard: { gap: space.lg },
  dot: { width: 8, height: 8, borderRadius: 4 },
  trailing: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  project: { gap: space.sm },
  projectTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.md },
  projectName: { flexShrink: 1 },
  projectMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  activity: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.sm },
  activityDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.borderStrong },
  activityText: { flex: 1 },
  dockWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    overflow: 'hidden',
  },
});
