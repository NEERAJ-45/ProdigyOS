import { useRouter } from 'expo-router';
import { ArrowUpRight } from 'lucide-react-native';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { ScreenShell } from '@/components/layout/screen-shell';
import { BackHeader } from '@/components/ui/back-header';
import { Button, Checkbox } from '@/components/ui/controls';
import { FadeInSection } from '@/components/ui/fade-in';
import { SkeletonRows } from '@/components/ui/skeleton';
import { Card } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import {
  useSchedulePlans,
  useUpdateScheduleEvent,
} from '@/hooks/use-schedule-plans';
import { formatDate } from '@/lib/revision-scheduler';
import { buildWeek, formatRange } from '@/lib/weekly';
import { colors, space } from '@/theme/tokens';

const WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function dayLabel(key: string): string {
  const [y, m, d] = key.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return `${WEEKDAY[date.getDay()].slice(0, 3)} · ${MONTH[date.getMonth()]} ${date.getDate()}`;
}

export default function WeeklyScreen() {
  const router = useRouter();
  const { data: plans = [], isLoading, isError, refetch, isRefetching } = useSchedulePlans();
  const update = useUpdateScheduleEvent();
  const { dates, byDate } = useMemo(() => buildWeek(plans), [plans]);
  const todayKey = formatDate(new Date());
  const hasEvents = byDate.size > 0;

  return (
    <ScreenShell refreshing={isRefetching} onRefresh={() => refetch()}>
      <FadeInSection index={0}>
        <BackHeader overline="Weekly plans" title={formatRange(dates)} />
      </FadeInSection>

      {isLoading ? (
        <SkeletonRows count={4} />
      ) : isError && plans.length === 0 ? (
        <Card style={styles.gap}>
          <AppText variant="body" color={colors.textSecondary}>
            Couldn’t load weekly plans.
          </AppText>
          <Button label="Try again" variant="secondary" onPress={() => refetch()} />
        </Card>
      ) : !hasEvents ? (
        <Card style={styles.gap}>
          <AppText variant="heading">No sessions planned this week</AppText>
          <AppText variant="body" color={colors.textSecondary}>
            Add a session in Calendar and it will show up here.
          </AppText>
          <Button
            label="Edit in calendar"
            variant="secondary"
            icon={<ArrowUpRight size={16} color={colors.text} />}
            onPress={() => router.push('/calendar')}
          />
        </Card>
      ) : (
        <FadeInSection index={1}>
          <Card style={styles.week}>
            {dates.map((date) => {
              const events = byDate.get(date) ?? [];
              const today = date === todayKey;
              return (
                <View key={date} style={styles.day}>
                  <View style={styles.dayHead}>
                    <AppText variant="label" tabular color={today ? colors.accentText : colors.textSecondary}>
                      {dayLabel(date)}
                    </AppText>
                    {today ? <AppText variant="caption" color={colors.accentText}>Today</AppText> : null}
                  </View>
                  {events.length === 0 ? (
                    <AppText variant="caption" color={colors.textTertiary}>
                      Open day
                    </AppText>
                  ) : (
                    events.map(({ scheduleId, planName, event }) => (
                      <View key={`${scheduleId}:${event.id}`} style={styles.event}>
                        <Checkbox
                          checked={event.completed}
                          label={event.title}
                          onPress={() =>
                            update.mutate({
                              scheduleId,
                              eventId: event.id,
                              completed: !event.completed,
                            })
                          }
                        />
                        <View style={styles.eventText}>
                          <AppText
                            variant="body"
                            color={event.completed ? colors.textTertiary : colors.text}
                            style={event.completed ? styles.strike : undefined}
                          >
                            {event.title}
                          </AppText>
                          <AppText variant="caption" color={colors.textTertiary} numberOfLines={1}>
                            {event.startTime ? `${event.startTime} · ` : ''}
                            {planName}
                          </AppText>
                        </View>
                      </View>
                    ))
                  )}
                </View>
              );
            })}
          </Card>

          <View style={styles.footer}>
            <Button
              label="Edit in calendar"
              variant="ghost"
              icon={<ArrowUpRight size={16} color={colors.accentText} />}
              onPress={() => router.push('/calendar')}
            />
          </View>
        </FadeInSection>
      )}

      {update.isError ? (
        <AppText variant="caption" color={colors.dangerText} accessibilityLiveRegion="polite">
          Couldn’t save the change. Tap the checkbox again to retry.
        </AppText>
      ) : null}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  center: { paddingVertical: space.xxxl, alignItems: 'center' },
  gap: { gap: space.md },
  week: { gap: space.md, paddingVertical: space.sm },
  day: { gap: 2, paddingVertical: space.sm },
  dayHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  event: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.md,
    paddingVertical: space.xs,
  },
  eventText: { flex: 1, gap: 2 },
  strike: { textDecorationLine: 'line-through' },
  footer: { alignItems: 'flex-start' },
});
