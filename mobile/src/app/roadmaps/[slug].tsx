import { router, useLocalSearchParams } from 'expo-router';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  RotateCcw,
} from 'lucide-react-native';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Checkbox, TextField } from '@/components/ui/controls';
import { Badge, IconButton, ProgressBar } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { ROADMAP_CONTENT, type RoadmapGroup, type RoadmapItem } from '@/data/roadmap-items';
import { ROADMAP_CATEGORIES } from '@/data/roadmaps';
import { useCompletions, useToggleCompletion } from '@/hooks/use-completions';
import { useAddProblemRevision } from '@/hooks/use-revision';
import { colors, radius, space, type ToneName } from '@/theme/tokens';

const DIFFICULTY_TONE: Record<string, ToneName> = {
  EASY: 'success',
  MEDIUM: 'warning',
  HARD: 'danger',
  ADVANCED: 'purple',
};

type Row =
  | { type: 'group'; group: RoadmapGroup; done: number; total: number }
  | { type: 'item'; group: RoadmapGroup; item: RoadmapItem; done: boolean };

export default function RoadmapDetailScreen() {
  const params = useLocalSearchParams<{ slug: string }>();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;

  const category = ROADMAP_CATEGORIES.find((c) => c.slug === slug);
  const groups = useMemo(
    () => (slug ? ROADMAP_CONTENT[slug] : undefined) ?? [],
    [slug],
  );

  const { data: rows, isLoading } = useCompletions();
  const toggle = useToggleCompletion();
  const addRevision = useAddProblemRevision();

  const [revisedKeys, setRevisedKeys] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    groups[0] ? { [groups[0].key]: true } : {},
  );

  const doneKeys = useMemo(() => {
    const set = new Set<string>();
    for (const row of rows ?? []) set.add(`${row.storagePrefix}:${row.itemId}`);
    return set;
  }, [rows]);

  const groupStats = useMemo(() => {
    const map: Record<string, { done: number; total: number }> = {};
    for (const group of groups) {
      const done = group.items.reduce(
        (count, item) =>
          count + (doneKeys.has(`${group.storagePrefix}:${item.id}`) ? 1 : 0),
        0,
      );
      map[group.key] = { done, total: group.items.length };
    }
    return map;
  }, [groups, doneKeys]);

  const q = query.trim().toLowerCase();

  const listData = useMemo(() => {
    const out: Row[] = [];
    for (const group of groups) {
      const stats = groupStats[group.key] ?? { done: 0, total: group.items.length };
      const matches = q
        ? group.items.filter((item) => item.title.toLowerCase().includes(q))
        : group.items;
      if (q && matches.length === 0) continue;
      out.push({ type: 'group', group, done: stats.done, total: stats.total });
      if (q || expanded[group.key]) {
        for (const item of matches) {
          out.push({
            type: 'item',
            group,
            item,
            done: doneKeys.has(`${group.storagePrefix}:${item.id}`),
          });
        }
      }
    }
    return out;
  }, [groups, groupStats, q, expanded, doneKeys]);

  const overallTotal = groups.reduce((sum, group) => sum + group.items.length, 0);
  const overallDone = groups.reduce(
    (sum, group) => sum + (groupStats[group.key]?.done ?? 0),
    0,
  );
  const overallPct = overallTotal ? Math.round((overallDone / overallTotal) * 100) : 0;

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/roadmaps');
  };

  const onToggle = (group: RoadmapGroup, item: RoadmapItem, done: boolean) => {
    toggle.mutate({
      storagePrefix: group.storagePrefix,
      itemId: String(item.id),
      completedAt: done ? undefined : new Date().toISOString(),
      title: item.title,
    });
  };

  const revise = (group: RoadmapGroup, item: RoadmapItem) => {
    const key = `${group.storagePrefix}:${item.id}`;
    if (revisedKeys.has(key)) return;
    addRevision.mutate(item.title);
    setRevisedKeys((prev) => new Set(prev).add(key));
    setTimeout(() => {
      setRevisedKeys((prev) => {
        const next = new Set(prev);
        next.delete(key);
        return next;
      });
    }, 2000);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.root}>
      <FlatList
        data={listData}
        keyExtractor={(row) =>
          row.type === 'group'
            ? `g:${row.group.key}`
            : `i:${row.group.key}:${row.item.id}`
        }
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.header}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Back to roadmaps"
              onPress={goBack}
              hitSlop={10}
              style={styles.back}
            >
              <ChevronLeft size={18} color={colors.textSecondary} />
              <AppText variant="label" color={colors.textSecondary}>
                Roadmaps
              </AppText>
            </Pressable>

            <AppText variant="title">{category?.title ?? 'Roadmap'}</AppText>

            <View style={styles.overallRow}>
              <AppText variant="caption" color={colors.textTertiary}>
                {overallDone} / {overallTotal} topics
              </AppText>
              <AppText variant="caption" color={colors.accentText}>
                {overallPct}%
              </AppText>
            </View>
            <ProgressBar value={overallPct} />

            <TextField
              value={query}
              onChangeText={setQuery}
              placeholder="Search topics..."
              autoCorrect={false}
              containerStyle={styles.search}
            />

            {isLoading ? (
              <ActivityIndicator color={colors.accentText} style={styles.spinner} />
            ) : null}
          </View>
        }
        ListEmptyComponent={
          isLoading ? undefined : (
            <AppText variant="caption" color={colors.textTertiary} style={styles.empty}>
              No topics found.
            </AppText>
          )
        }
        renderItem={({ item: row }) => {
          if (row.type === 'group') {
            const open = q ? true : !!expanded[row.group.key];
            const pct = row.total ? Math.round((row.done / row.total) * 100) : 0;
            return (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded: open }}
                accessibilityLabel={`${row.group.label}, ${row.done} of ${row.total} done`}
                onPress={() =>
                  setExpanded((prev) => ({ ...prev, [row.group.key]: !prev[row.group.key] }))
                }
                style={({ pressed }) => [styles.groupHeader, pressed && styles.pressed]}
              >
                <View style={styles.groupBody}>
                  <View style={styles.groupTop}>
                    <AppText variant="heading" style={styles.groupTitle}>
                      {row.group.label}
                    </AppText>
                    <AppText variant="caption" color={colors.textTertiary} tabular>
                      {row.done}/{row.total}
                    </AppText>
                  </View>
                  <ProgressBar value={pct} />
                </View>
                {open ? (
                  <ChevronUp size={18} color={colors.textTertiary} />
                ) : (
                  <ChevronDown size={18} color={colors.textTertiary} />
                )}
              </Pressable>
            );
          }

          const { item, group, done } = row;
          return (
            <Pressable
              onPress={() => onToggle(group, item, done)}
              style={({ pressed }) => [styles.itemRow, pressed && styles.pressed]}
            >
              <Checkbox checked={done} onPress={() => onToggle(group, item, done)} label={item.title} />
              <View style={styles.itemBody}>
                <AppText
                  variant="body"
                  color={done ? colors.textTertiary : colors.text}
                  style={done && styles.itemDone}
                >
                  {item.title}
                </AppText>
                <View style={styles.itemMeta}>
                  <Badge
                    label={item.difficulty}
                    tone={DIFFICULTY_TONE[item.difficulty] ?? 'neutral'}
                  />
                </View>
              </View>
              <IconButton
                label={`Add ${item.title} to revision`}
                onPress={() => revise(group, item)}
              >
                {revisedKeys.has(`${group.storagePrefix}:${item.id}`) ? (
                  <Check size={16} color={colors.successText} />
                ) : (
                  <RotateCcw size={16} color={colors.purpleText} />
                )}
              </IconButton>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: {
    paddingHorizontal: space.lg,
    paddingTop: space.sm,
    paddingBottom: space.xxxl,
  },
  header: { gap: space.md, marginBottom: space.md },
  back: { flexDirection: 'row', alignItems: 'center', gap: space.xs, alignSelf: 'flex-start' },
  overallRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: space.xs,
  },
  search: { marginTop: space.xs },
  spinner: { marginTop: space.md },
  empty: { textAlign: 'center', marginTop: space.xxl },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: space.lg,
    marginTop: space.md,
  },
  groupBody: { flex: 1, gap: space.sm },
  groupTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.md },
  groupTitle: { flex: 1 },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.md,
    paddingVertical: space.md,
    paddingHorizontal: space.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemBody: { flex: 1, gap: space.sm },
  itemDone: { textDecorationLine: 'line-through' },
  itemMeta: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  link: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  pressed: { opacity: 0.7 },
});
