import { Plus } from 'lucide-react-native';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/layout/screen-shell';
import { Button, TextField } from '@/components/ui/controls';
import { FadeInSection } from '@/components/ui/fade-in';
import { ScreenHeader } from '@/components/ui/screen-header';
import { SectionHeader } from '@/components/ui/section';
import { StatTile } from '@/components/ui/stat-tile';
import { Badge, Card } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { useRevisions, useSaveRevision, type RevisionRecord } from '@/hooks/use-revision';
import { useSession } from '@/hooks/use-session';
import { applyRating, formatDate, getDaysDiff, isDue, type Rating } from '@/lib/revision-scheduler';
import { readJson, writeJson } from '@/lib/store';
import { colors, radius, space } from '@/theme/tokens';

const LOCAL_KEY = 'revision-items';

const RATINGS: { rating: Rating; label: string; color: string }[] = [
  { rating: 'again', label: 'Again', color: colors.dangerText },
  { rating: 'hard', label: 'Hard', color: colors.warningText },
  { rating: 'good', label: 'Good', color: colors.successText },
  { rating: 'easy', label: 'Easy', color: colors.infoText },
];

function isReviewedThisWeek(item: RevisionRecord): boolean {
  if (!item.lastReviewedAt) return false;
  return Date.now() - new Date(item.lastReviewedAt).getTime() < 7 * 86_400_000;
}

export default function RevisionScreen() {
  const [items, setItems] = useState<RevisionRecord[]>([]);
  const [concept, setConcept] = useState('');
  const [ready, setReady] = useState(false);

  const { data: session } = useSession();
  const { data: remote, isLoading } = useRevisions();
  const saveRevision = useSaveRevision();

  useEffect(() => {
    (async () => {
      setItems(await readJson<RevisionRecord[]>(LOCAL_KEY, []));
      setReady(true);
    })();
  }, []);

  useEffect(() => {
    if (remote?.length) setItems(remote);
  }, [remote]);

  const persist = (next: RevisionRecord[]) => {
    setItems(next);
    writeJson(LOCAL_KEY, next);
  };

  const save = (item: RevisionRecord) => {
    if (session) saveRevision.mutate(item);
  };

  const addConcept = () => {
    const trimmed = concept.trim();
    if (!trimmed) return;
    const item: RevisionRecord = {
      id: `${Date.now()}`,
      concept: trimmed,
      stage: 0,
      dueDate: formatDate(new Date()),
      completed: false,
    };
    const next = [...items, item];
    persist(next);
    save(item);
    setConcept('');
  };

  const rate = (item: RevisionRecord, rating: Rating) => {
    const updated: RevisionRecord = {
      ...item,
      ...applyRating(item, rating),
      completed: true,
    };
    persist(items.map((x) => (x.id === item.id ? updated : x)));
    save(updated);
  };

  const due = useMemo(() => items.filter((i) => !i.completed && isDue(i)), [items]);
  const upcoming = useMemo(
    () =>
      items
        .filter((i) => !i.completed && !isDue(i))
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
        .slice(0, 5),
    [items],
  );
  const reviewed = useMemo(() => items.filter(isReviewedThisWeek).length, [items]);

  if (!ready || isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.accentText} />
      </View>
    );
  }

  return (
    <ScreenShell>
      <FadeInSection index={0}>
        <ScreenHeader overline="Spaced repetition" title="Revision" />
      </FadeInSection>

      <FadeInSection index={1}>
        <View style={styles.grid}>
          <StatTile value={due.length} label="Due now" sub="concepts" />
          <StatTile value={reviewed} label="Reviewed" sub="last 7 days" />
          <StatTile value={items.length} label="Total" sub="tracked" />
        </View>
      </FadeInSection>

      <FadeInSection index={2}>
        <View style={styles.section}>
          <SectionHeader title="Add a concept" />
          <Card style={styles.addCard}>
            <TextField
              placeholder="e.g. TCP three-way handshake"
              value={concept}
              onChangeText={setConcept}
              onSubmitEditing={addConcept}
              returnKeyType="done"
            />
            <Button
              label="Add to queue"
              onPress={addConcept}
              icon={<Plus size={16} color={colors.onAccent} />}
            />
          </Card>
        </View>
      </FadeInSection>

      <FadeInSection index={3}>
        <View style={styles.section}>
          <SectionHeader title={`Due today (${due.length})`} />
          {due.length === 0 ? (
            <Card>
              <AppText variant="body" color={colors.textSecondary}>
                Nothing due. Add a concept or enjoy the quiet.
              </AppText>
            </Card>
          ) : (
            <View style={styles.stack}>
              {due.map((item) => (
                <Card key={item.id} style={styles.dueCard}>
                  <View style={styles.dueTop}>
                    <AppText variant="bodyStrong" style={styles.dueTitle} numberOfLines={2}>
                      {item.concept}
                    </AppText>
                    <Badge label={`Stage ${item.stage}`} tone="neutral" />
                  </View>
                  <View style={styles.ratings}>
                    {RATINGS.map(({ rating, label, color }) => (
                      <Pressable
                        key={rating}
                        accessibilityRole="button"
                        accessibilityLabel={`Rate ${label}`}
                        onPress={() => rate(item, rating)}
                        style={({ pressed }) => [
                          styles.ratingButton,
                          { borderColor: color },
                          pressed && { opacity: 0.6 },
                        ]}
                      >
                        <AppText variant="label" color={color}>
                          {label}
                        </AppText>
                      </Pressable>
                    ))}
                  </View>
                </Card>
              ))}
            </View>
          )}
        </View>
      </FadeInSection>

      {upcoming.length > 0 ? (
        <FadeInSection index={4}>
          <View style={styles.section}>
            <SectionHeader title="Upcoming" />
            <Card style={styles.listCard}>
              {upcoming.map((item) => {
                const days = getDaysDiff(item.dueDate);
                return (
                  <View key={item.id} style={styles.upcomingRow}>
                    <AppText variant="body" style={styles.dueTitle} numberOfLines={1}>
                      {item.concept}
                    </AppText>
                    <AppText variant="caption" color={colors.textTertiary}>
                      in {days}d
                    </AppText>
                  </View>
                );
              })}
            </Card>
          </View>
        </FadeInSection>
      ) : null}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md },
  section: { gap: space.md },
  addCard: { gap: space.md },
  stack: { gap: space.md },
  dueCard: { gap: space.md },
  dueTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: space.md },
  dueTitle: { flex: 1 },
  ratings: { flexDirection: 'row', gap: space.sm },
  ratingButton: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    backgroundColor: colors.raised,
  },
  listCard: { paddingVertical: space.sm, gap: space.xs },
  upcomingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
    minHeight: 40,
  },
});
