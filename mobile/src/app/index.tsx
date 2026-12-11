import { useRouter } from 'expo-router';
import { ArrowUpRight, Search } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { ApiError, API_BASE } from '@/api/client';
import { StreakHero } from '@/components/command-center/streak-hero';
import { ScreenShell } from '@/components/layout/screen-shell';
import { Button as GluestackButton, ButtonText } from '@ui/button';
import { FadeInSection } from '@/components/ui/fade-in';
import { ScreenHeader } from '@/components/ui/screen-header';
import { ListRow, SectionHeader } from '@/components/ui/section';
import { Skeleton } from '@/components/ui/skeleton';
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
  const { data, isLoading, error, refetch } = useCommandCenter();
  const calendar = useSchedulePlans();

  if (isLoading) return <HomeSkeleton />;

  if (!data) {
    const unauthorized = error instanceof ApiError && error.status === 401;
    return (
      <ScreenShell>
        <ScreenHeader overline={todayLabel()} title="Command Center" />
        <Card style={styles.emptyState}>
          <AppText variant="heading">
            {unauthorized ? 'Sign in to load your dashboard' : 'Couldn’t load the dashboard'}
          </AppText>
          <AppText variant="body" color={colors.textSecondary}>
            {unauthorized
              ? 'Your progress, streak, and projects sync once you sign in.'
              : `Check that ${API_BASE} is reachable, then try again.`}
          </AppText>
          {unauthorized ? (
            <GluestackButton onPress={() => router.push('/login')}>
              <ButtonText>Sign in</ButtonText>
            </GluestackButton>
          ) : (
            <GluestackButton variant="outline" onPress={() => refetch()}>
              <ButtonText>Retry</ButtonText>
            </GluestackButton>
          )}
        </Card>
      </ScreenShell>
    );
  }

  const { metrics, stats, projects, activities, activitySeries } = data;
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
            {calendar.isPending ? <Skeleton height={60} /> :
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
          <SectionHeader title="Projects" action="See all" onAction={() => router.push('/projects')} />
          <Card style={styles.projectsCard}>
            {projects.length === 0 ? (
              <AppText variant="caption" color={colors.textTertiary}>
                No projects yet.
              </AppText>
            ) : projects.map((project) => {
              const pct = Number.parseInt(project.progress, 10) || 0;
              return (
                <Pressable
                  key={project.name}
                  accessibilityRole="button"
                  onPress={() => router.push('/projects')}
                  style={({ pressed }) => [styles.project, pressed && styles.pressed]}
                >
                  <View style={styles.projectTop}>
                    <AppText variant="bodyStrong" numberOfLines={1} style={styles.projectName}>
                      {project.name}
                    </AppText>
                    <Badge label={project.status} tone={badgeTone(project.status)} />
                  </View>
                  <ProgressBar value={pct} />
                  <View style={styles.projectMeta}>
                    <AppText variant="caption" color={colors.textTertiary}>
                      {pct}% complete
                    </AppText>
                    <ArrowUpRight size={14} color={colors.textTertiary} strokeWidth={1.75} />
                  </View>
                </Pressable>
              );
            })}
          </Card>
        </View>
      </FadeInSection>

      <FadeInSection index={5}>
        <View style={styles.section}>
          <SectionHeader title="Recent activity" action="See all" onAction={() => router.push('/history')} />
          <Card style={styles.listCard}>
            {activities.length === 0 ? (
              <AppText variant="caption" color={colors.textTertiary}>
                No activity yet.
              </AppText>
            ) : activities.slice(0, 4).map((activity, index) => (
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

function HomeSkeleton() {
  return (
    <ScreenShell>
      <View style={styles.skeletonHeader}>
        <Skeleton width={96} height={10} />
        <Skeleton width={180} height={24} />
      </View>
      <Skeleton height={150} radius={radius.xl} />
      <View style={styles.grid}>
        {[0, 1, 2, 3].map((index) => (
          <Skeleton key={index} width="48%" height={64} radius={radius.lg} />
        ))}
      </View>
      {[0, 1].map((index) => (
        <Skeleton key={index} height={120} radius={radius.lg} />
      ))}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  emptyState: { gap: space.md },
  skeletonHeader: { gap: space.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md },
  section: { gap: space.md },
  listCard: { paddingVertical: space.sm, gap: 2 },
  projectsCard: { gap: space.lg },
  project: { gap: space.sm },
  pressed: { opacity: 0.72 },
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
});
