import { useRouter } from 'expo-router';
import { ArrowUpRight, ChevronRight, Search } from 'lucide-react-native';
import { Pressable, ActivityIndicator, StyleSheet, View } from 'react-native';

import { API_BASE } from '@/api/client';
import { StreakHero } from '@/components/command-center/streak-hero';
import { ScreenShell } from '@/components/layout/screen-shell';
import { FadeInSection } from '@/components/ui/fade-in';
import { ScreenHeader } from '@/components/ui/screen-header';
import { ListRow, SectionHeader } from '@/components/ui/section';
import { StatTile } from '@/components/ui/stat-tile';
import { Badge, Card, IconButton, ProgressBar } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { useCommandCenter } from '@/hooks/use-command-center';
import { useSchedulePlans } from '@/hooks/use-schedule-plans';
import { formatDate } from '@/lib/revision-scheduler';
import { relativeTime, todayLabel } from '@/lib/time';
import { colors, radius, space, type ToneName } from '@/theme/tokens';

function badgeTone(label: string): ToneName {
  const value = label.toLowerCase();
  if (value.includes('due') || value.includes('behind')) return 'warning';
  if (value.includes('progress') || value.includes('track')) return 'accent';
  if (value.includes('done') || value.includes('complete')) return 'success';
  return 'neutral';
}

export default function CommandCenterScreen() {
  const router = useRouter();
  const { data, isLoading } = useCommandCenter();
  const calendar = useSchedulePlans();

  if (isLoading || !data) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.accentText} />
      </View>
    );
  }

  const { metrics, stats, projects, activities, activitySeries } = data.data;
  const today = formatDate(new Date());
  const tasks = (calendar.data ?? []).flatMap((plan) => plan.events
    .filter((event) => event.date === today)
    .map((event) => ({ plan, event })));

  return (
    <ScreenShell>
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
          <Pressable
            accessibilityRole={data.reason === 'unauthorized' ? 'button' : undefined}
            disabled={data.reason !== 'unauthorized'}
            onPress={() => router.push('/login')}
            style={styles.demoRow}
          >
            <Badge label="Demo data" tone="warning" />
            <AppText variant="caption" color={colors.textTertiary} style={styles.demoText}>
              {data.reason === 'unauthorized'
                ? 'Sign in to sync your progress'
                : `API unreachable at ${API_BASE}`}
            </AppText>
            {data.reason === 'unauthorized' ? (
              <ChevronRight size={14} color={colors.textTertiary} strokeWidth={1.75} />
            ) : null}
          </Pressable>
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
            <StatTile key={stat.label} value={stat.value} label={stat.label} sub={stat.sub} />
          ))}
        </View>
      </FadeInSection>

      <FadeInSection index={3}>
        <View style={styles.section}>
          <SectionHeader title="Focus today" action="See all" onAction={() => router.push('/calendar')} />
          <Card style={styles.listCard}>
            {calendar.isPending ? <ActivityIndicator color={colors.accentText} /> :
              calendar.isError ? <AppText>Couldn’t load calendar tasks.</AppText> :
              tasks.length === 0 ? <AppText>Nothing scheduled today.</AppText> : tasks.map(({ plan, event }) => (
              <ListRow
                key={`${plan.scheduleId}:${event.id}`}
                title={event.title}
                meta={[plan.name, event.startTime].filter(Boolean).join(' · ')}
                trailing={<Badge label={event.completed ? 'Done' : 'Scheduled'} tone={event.completed ? 'success' : 'neutral'} />}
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
            {activities.slice(0, 4).map((activity, index) => (
              <View key={`${activity.createdAt}:${index}`} style={styles.activity}>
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
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  demoRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: space.sm },
  demoText: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md },
  section: { gap: space.md },
  listCard: { paddingVertical: space.sm, gap: 2 },
  projectsCard: { gap: space.lg },
  dot: { width: 8, height: 8, borderRadius: 4 },
  trailing: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  project: { gap: space.sm },
  projectTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
  },
  projectName: { flexShrink: 1 },
  projectMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  activity: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.sm },
  activityDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.borderStrong },
  activityText: { flex: 1 },
  card: { borderRadius: radius.lg },
});
