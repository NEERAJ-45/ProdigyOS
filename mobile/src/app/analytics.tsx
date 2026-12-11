import type { Href } from 'expo-router';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { ActivityHeatmap } from '@/components/charts/activity-heatmap';
import { WeeklyBars } from '@/components/charts/weekly-bars';
import { ScreenShell } from '@/components/layout/screen-shell';
import { BackHeader } from '@/components/ui/back-header';
import { Button } from '@/components/ui/controls';
import { FadeInSection } from '@/components/ui/fade-in';
import { SectionHeader } from '@/components/ui/section';
import { SkeletonRows } from '@/components/ui/skeleton';
import { Card, ProgressBar } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { ROADMAP_CATEGORIES } from '@/data/roadmaps';
import { useCompletions } from '@/hooks/use-completions';
import { useSchedulePlans } from '@/hooks/use-schedule-plans';
import { buildWeeklyActivity } from '@/lib/analytics-charts';
import {
  currentStreak,
  roadmapStats,
  uniqueDays,
  type RoadmapStat,
} from '@/lib/analytics';
import { formatDate } from '@/lib/revision-scheduler';
import { colors, radius, space } from '@/theme/tokens';

type Kpi = {
  key: string;
  label: string;
  value: string;
  sub: string;
  explain: string;
  cta?: { label: string; href: Href };
};

export default function AnalyticsScreen() {
  const router = useRouter();
  const { data: rows = [], isLoading, isRefetching, refetch } = useCompletions();
  const { data: plans = [], isLoading: plansLoading } = useSchedulePlans();
  const [selected, setSelected] = useState<Kpi | null>(null);

  const today = new Date();
  const todayKey = formatDate(today);

  const events = useMemo(() => plans.flatMap((plan) => plan.events), [plans]);
  const calendarDone = events.filter((event) => event.completed).length;
  const overdue = events.filter((event) => !event.completed && event.date < todayKey).length;

  const dates = useMemo(() => {
    const out: string[] = [];
    for (const row of rows) if (row.completedAt) out.push(row.completedAt);
    for (const event of events) if (event.completed) out.push(event.date);
    return out;
  }, [rows, events]);

  const stats = useMemo(() => roadmapStats(ROADMAP_CATEGORIES, rows), [rows]);
  const done = stats.reduce((sum, item) => sum + item.done, 0);
  const total = stats.reduce((sum, item) => sum + item.total, 0);
  const pct = total ? Math.round((done / total) * 100) : 0;

  const streak = currentStreak(dates, today);
  const activeDays = uniqueDays(dates).size;
  const weekly = useMemo(() => buildWeeklyActivity(dates, today), [dates]);

  const sorted = [...stats].sort((a, b) => b.pct - a.pct);
  const strongest = sorted.slice(0, 5);
  const weakest = [...sorted].reverse().slice(0, 5);

  const kpis: Kpi[] = [
    {
      key: 'done',
      label: 'Topics done',
      value: String(done),
      sub: `${total} roadmap topics`,
      explain: 'Every completed roadmap topic, synced from your progress trackers.',
      cta: { label: 'Open roadmaps', href: '/roadmaps' },
    },
    {
      key: 'streak',
      label: 'Current streak',
      value: `${streak}d`,
      sub: streak === 1 ? 'day in a row' : 'days in a row',
      explain: 'Consecutive days with at least one completion or finished session.',
    },
    {
      key: 'active',
      label: 'Active days',
      value: String(activeDays),
      sub: 'all time',
      explain: 'Distinct days where you completed something.',
    },
    {
      key: 'rate',
      label: 'Completion rate',
      value: `${pct}%`,
      sub: 'of roadmap topics',
      explain: 'Completed roadmap topics divided by all roadmap topics.',
    },
    {
      key: 'calendar',
      label: 'Calendar done',
      value: String(calendarDone),
      sub: `${events.length} scheduled`,
      explain: 'Sessions marked complete on your schedule plans.',
      cta: { label: 'Open calendar', href: '/calendar' },
    },
    {
      key: 'overdue',
      label: 'Overdue plans',
      value: String(overdue),
      sub: 'past due',
      explain: 'Scheduled sessions before today that are still open.',
      cta: { label: 'Review week', href: '/weekly' },
    },
  ];

  const loading = (isLoading && rows.length === 0) || (plansLoading && plans.length === 0);

  return (
    <ScreenShell refreshing={isRefetching} onRefresh={() => refetch()}>
      <FadeInSection index={0}>
        <BackHeader overline="Insights" title="Analytics" />
        <AppText variant="body" color={colors.textSecondary} style={styles.summary}>
          {done} of {total} topics completed ({pct}%)
        </AppText>
      </FadeInSection>

      {loading ? (
        <SkeletonRows count={4} />
      ) : (
        <>
          <FadeInSection index={1}>
            <View style={styles.grid}>
              {kpis.map((kpi) => (
                <Pressable
                  key={kpi.key}
                  accessibilityRole="button"
                  accessibilityLabel={`${kpi.label}: ${kpi.value}. ${kpi.explain}`}
                  onPress={() => setSelected(kpi)}
                  style={styles.kpiWrap}
                >
                  <Card style={styles.kpi}>
                    <AppText variant="title" tabular>{kpi.value}</AppText>
                    <AppText variant="label">{kpi.label}</AppText>
                    <AppText variant="caption" color={colors.textTertiary}>{kpi.sub}</AppText>
                  </Card>
                </Pressable>
              ))}
            </View>
          </FadeInSection>

          <FadeInSection index={2}>
            <View style={styles.section}>
              <SectionHeader title="Activity" />
              <Card>
                <ActivityHeatmap dates={dates} today={today} />
              </Card>
            </View>
          </FadeInSection>

          <FadeInSection index={3}>
            <View style={styles.section}>
              <SectionHeader title="Weekly activity" />
              <Card>
                <WeeklyBars points={weekly} />
              </Card>
            </View>
          </FadeInSection>

          <FadeInSection index={4}>
            <View style={styles.section}>
              <SectionHeader title="Category progress" />
              <Card style={styles.list}>
                {stats.map((stat) => (
                  <ProgressRow key={stat.slug} stat={stat} />
                ))}
              </Card>
            </View>
          </FadeInSection>

          {plans.length > 0 ? (
            <FadeInSection index={5}>
              <View style={styles.section}>
                <SectionHeader title="Calendar plan progress" />
                <Card style={styles.list}>
                  {plans.map((plan) => {
                    const planDone = plan.events.filter((event) => event.completed).length;
                    const planTotal = plan.events.length;
                    return (
                      <View key={plan.scheduleId} style={styles.progressRow}>
                        <View style={styles.progressHead}>
                          <AppText variant="body" numberOfLines={1} style={styles.flex}>
                            {plan.name}
                          </AppText>
                          <AppText variant="caption" color={colors.textTertiary} tabular>
                            {planDone}/{planTotal}
                          </AppText>
                        </View>
                        <ProgressBar value={planTotal ? (planDone / planTotal) * 100 : 0} />
                      </View>
                    );
                  })}
                </Card>
              </View>
            </FadeInSection>
          ) : null}

          <FadeInSection index={6}>
            <View style={styles.section}>
              <SectionHeader title="Needs attention" />
              <Card style={styles.list}>
                {weakest.map((stat) => (
                  <ProgressRow key={`weak-${stat.slug}`} stat={stat} />
                ))}
              </Card>
            </View>
          </FadeInSection>

          <FadeInSection index={7}>
            <View style={styles.section}>
              <SectionHeader title="Strongest areas" />
              <Card style={styles.list}>
                {strongest.map((stat) => (
                  <ProgressRow key={`strong-${stat.slug}`} stat={stat} />
                ))}
              </Card>
            </View>
          </FadeInSection>
        </>
      )}

      <Modal visible={!!selected} transparent animationType="fade" onRequestClose={() => setSelected(null)}>
        <Pressable style={styles.overlay} onPress={() => setSelected(null)}>
          <Pressable style={styles.dialogWrap} onPress={() => {}}>
            <Card style={styles.dialog}>
              <AppText variant="heading">{selected?.label}</AppText>
              <AppText variant="title" tabular>{selected?.value}</AppText>
              <AppText variant="body" color={colors.textSecondary}>
                {selected?.explain}
              </AppText>
              {selected?.cta ? (
                <Button
                  label={selected.cta.label}
                  variant="secondary"
                  onPress={() => {
                    const href = selected.cta?.href;
                    setSelected(null);
                    if (href) router.push(href);
                  }}
                />
              ) : null}
              <Button label="Close" variant="ghost" onPress={() => setSelected(null)} />
            </Card>
          </Pressable>
        </Pressable>
      </Modal>
    </ScreenShell>
  );
}

function ProgressRow({ stat }: { stat: RoadmapStat }) {
  return (
    <View style={styles.progressRow}>
      <View style={styles.progressHead}>
        <AppText variant="body" numberOfLines={1} style={styles.flex}>
          {stat.title}
        </AppText>
        <AppText variant="caption" color={colors.textTertiary} tabular>
          {stat.done}/{stat.total}
        </AppText>
      </View>
      <ProgressBar value={stat.pct} />
    </View>
  );
}

const styles = StyleSheet.create({
  summary: { marginTop: space.sm },
  center: { paddingVertical: space.xxxl, alignItems: 'center' },
  flex: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md },
  kpiWrap: { width: '48%', flexGrow: 1 },
  kpi: { gap: 2 },
  section: { gap: space.md },
  list: { gap: space.md },
  progressRow: { gap: 6 },
  progressHead: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.xl,
  },
  dialogWrap: { width: '100%', maxWidth: 420 },
  dialog: { gap: space.md },
});
