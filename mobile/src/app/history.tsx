import { ListOrdered, Trash2 } from 'lucide-react-native';
import { useMemo } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/layout/screen-shell';
import { BackHeader } from '@/components/ui/back-header';
import { Button } from '@/components/ui/controls';
import { FadeInSection } from '@/components/ui/fade-in';
import { SkeletonRows } from '@/components/ui/skeleton';
import { Card } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { useClearHistory, useHistory } from '@/hooks/use-history';
import { groupActivities } from '@/lib/history';
import { relativeTime } from '@/lib/time';
import { colors, radius, space } from '@/theme/tokens';

export default function HistoryScreen() {
  const { data = [], isLoading, isRefetching, refetch } = useHistory();
  const clear = useClearHistory();
  const groups = useMemo(() => groupActivities(data), [data]);

  const confirmClear = () => {
    Alert.alert('Clear activity history', 'Delete your entire activity history?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: () => clear.mutate() },
    ]);
  };

  return (
    <ScreenShell refreshing={isRefetching} onRefresh={() => refetch()}>
      <FadeInSection index={0}>
        <BackHeader
          overline="Your recent activity"
          title="Activity"
          right={
            data.length > 0 ? (
              <Button
                label="Clear"
                variant="ghost"
                icon={<Trash2 size={15} color={colors.dangerText} />}
                onPress={confirmClear}
              />
            ) : undefined
          }
        />
      </FadeInSection>

      {clear.isError ? (
        <AppText variant="caption" color={colors.dangerText} accessibilityLiveRegion="polite">
          Couldn’t clear history. Try again.
        </AppText>
      ) : null}

      {isLoading ? (
        <SkeletonRows count={5} />
      ) : data.length === 0 ? (
        <Card style={styles.empty}>
          <ListOrdered size={36} color={colors.textTertiary} />
          <AppText variant="heading">No activity yet</AppText>
          <AppText variant="body" color={colors.textSecondary} style={styles.centerText}>
            Your activity log will appear here as you use the app.
          </AppText>
        </Card>
      ) : (
        groups.map((group, index) => (
          <FadeInSection key={`${group.label}-${index}`} index={index + 1}>
            <View style={styles.group}>
              <AppText variant="overline" color={colors.textTertiary} uppercase>
                {group.label}
              </AppText>
              <Card style={styles.list}>
                {group.items.map((item, itemIndex) => (
                  <View key={`${item.createdAt}-${itemIndex}`} style={styles.row}>
                    <View style={styles.dot} />
                    <AppText variant="body" color={colors.textSecondary} style={styles.text}>
                      {item.text}
                    </AppText>
                    <AppText variant="caption" color={colors.textTertiary} tabular>
                      {relativeTime(item.createdAt)}
                    </AppText>
                  </View>
                ))}
              </Card>
            </View>
          </FadeInSection>
        ))
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  center: { paddingVertical: space.xxxl, alignItems: 'center' },
  empty: { alignItems: 'center', gap: space.sm, paddingVertical: space.xxl },
  centerText: { textAlign: 'center' },
  group: { gap: space.sm },
  list: { paddingVertical: space.sm, gap: space.sm },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: space.sm },
  dot: {
    width: 7,
    height: 7,
    borderRadius: radius.full,
    backgroundColor: colors.successText,
    marginTop: 7,
  },
  text: { flex: 1 },
});
