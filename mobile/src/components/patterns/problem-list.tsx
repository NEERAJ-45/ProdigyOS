import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import {
  Check,
  ChevronLeft,
  ExternalLink,
  Plus,
  RotateCcw,
  Star,
  StickyNote,
  Trash2,
} from 'lucide-react-native';

import { apiGet } from '@/api/client';
import { Button, Checkbox, TextField } from '@/components/ui/controls';
import { Badge, Card, IconButton } from '@/components/ui/surface';
import { SkeletonRows } from '@/components/ui/skeleton';
import { AppText } from '@/components/ui/text';
import { useCompletions, useToggleCompletion } from '@/hooks/use-completions';
import { useProblemSync } from '@/hooks/use-problem-sync';
import { useAddProblemRevision } from '@/hooks/use-revision';
import {
  DIFFICULTY_TONE,
  countSolved,
  filterProblems,
  plainText,
  problemSlug,
  type ProblemItem,
  type ProblemListSpec,
} from '@/lib/patterns';
import { colors, radius, space } from '@/theme/tokens';

const DIFFICULTIES = [
  { value: 'EASY', label: 'Easy' },
  { value: 'MEDIUM', label: 'Medium' },
  { value: 'HARD', label: 'Hard' },
] as const;

export function ProblemList({
  title,
  subtitle,
  spec,
  problems,
  backLabel,
  onBack,
}: {
  title: string;
  subtitle?: string;
  spec: ProblemListSpec;
  problems: ProblemItem[];
  backLabel: string;
  onBack: () => void;
}) {
  const { data: rows } = useCompletions();
  const toggle = useToggleCompletion();
  const sync = useProblemSync(spec);
  const addRevision = useAddProblemRevision();

  const [query, setQuery] = useState('');
  const [revisedIds, setRevisedIds] = useState<Set<string>>(new Set());
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [active, setActive] = useState<ProblemItem | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newLink, setNewLink] = useState('');
  const [newDifficulty, setNewDifficulty] = useState<string>('MEDIUM');

  const done = useMemo(() => {
    const set = new Set<string>();
    for (const row of rows ?? []) {
      if (row.storagePrefix === spec.completed) set.add(row.itemId);
    }
    return set;
  }, [rows, spec.completed]);

  const all = useMemo(() => [...problems, ...sync.custom], [problems, sync.custom]);
  const solved = countSolved(all, done);

  const visible = useMemo(() => {
    const filtered = filterProblems(all, query);
    return bookmarkedOnly
      ? filtered.filter((item) => sync.bookmarks[String(item.id)])
      : filtered;
  }, [all, query, bookmarkedOnly, sync.bookmarks]);

  const revise = (item: ProblemItem) => {
    const key = `${spec.completed}:${item.id}`;
    if (revisedIds.has(key)) return;
    addRevision.mutate(item.title);
    setRevisedIds((prev) => new Set(prev).add(key));
    setTimeout(() => {
      setRevisedIds((prev) => {
        const next = new Set(prev);
        next.delete(key);
        return next;
      });
    }, 2000);
  };

  const toggleDone = (item: ProblemItem) => {
    const isDone = done.has(String(item.id));
    toggle.mutate({
      storagePrefix: spec.completed,
      itemId: String(item.id),
      completedAt: isDone ? undefined : new Date().toISOString(),
      title: item.title,
    });
  };

  const confirmDelete = (item: ProblemItem) => {
    Alert.alert('Delete problem?', item.title, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          sync.deleteCustom(item.id);
          toggle.mutate({ storagePrefix: spec.completed, itemId: String(item.id) });
        },
      },
    ]);
  };

  const addProblem = () => {
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    sync.addCustom(trimmed, newDifficulty, newLink.trim());
    setNewTitle('');
    setNewLink('');
    setNewDifficulty('MEDIUM');
    setAddOpen(false);
  };

  return (
    <View style={styles.root}>
      <Pressable
        accessibilityRole="button"
        onPress={onBack}
        hitSlop={8}
        style={styles.back}
      >
        <ChevronLeft size={18} color={colors.textSecondary} />
        <AppText variant="label" color={colors.textSecondary}>
          {backLabel}
        </AppText>
      </Pressable>

      <View style={styles.head}>
        <AppText variant="title" accessibilityRole="header">
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="caption" color={colors.textSecondary}>
            {subtitle}
          </AppText>
        ) : null}
        <AppText variant="caption" color={colors.textSecondary} tabular>
          {sync.ready ? `${solved}/${all.length} solved` : 'Loading…'}
        </AppText>
      </View>

      <TextField
        value={query}
        onChangeText={setQuery}
        placeholder="Search problems..."
        autoCorrect={false}
      />

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: bookmarkedOnly }}
          onPress={() => setBookmarkedOnly((value) => !value)}
          style={[styles.filter, bookmarkedOnly && styles.filterActive]}
        >
          <Star
            size={13}
            color={bookmarkedOnly ? colors.warningText : colors.textSecondary}
            fill={bookmarkedOnly ? colors.warningText : 'transparent'}
          />
          <AppText
            variant="caption"
            color={bookmarkedOnly ? colors.warningText : colors.textSecondary}
          >
            Bookmarked
          </AppText>
        </Pressable>
        <Button
          label="Add problem"
          variant="secondary"
          icon={<Plus size={14} color={colors.text} />}
          onPress={() => setAddOpen(true)}
        />
      </View>

      {!sync.ready ? (
        <SkeletonRows count={5} />
      ) : visible.length === 0 ? (
        <AppText variant="caption" color={colors.textTertiary} style={styles.empty}>
          No problems found.
        </AppText>
      ) : (
        <View style={styles.list}>
          {visible.map((item) => {
            const isDone = done.has(String(item.id));
            const isBookmarked = !!sync.bookmarks[String(item.id)];
            const hasNote = !!sync.notes[String(item.id)];
            const isCustom = sync.custom.some((custom) => custom.id === item.id);
            return (
              <View key={item.id} style={styles.row}>
                <Checkbox
                  checked={isDone}
                  onPress={() => toggleDone(item)}
                  label={item.title}
                />
                <Pressable style={styles.rowBody} onPress={() => setActive(item)}>
                  <AppText
                    variant="body"
                    numberOfLines={2}
                    color={isDone ? colors.textTertiary : colors.text}
                    style={isDone && styles.done}
                  >
                    {item.title}
                  </AppText>
                  <View style={styles.rowMeta}>
                    <Badge
                      label={item.difficulty}
                      tone={DIFFICULTY_TONE[item.difficulty] ?? 'neutral'}
                    />
                    {hasNote ? (
                      <AppText variant="caption" color={colors.accentText}>
                        Note
                      </AppText>
                    ) : null}
                  </View>
                </Pressable>
                <View style={styles.rowIcons}>
                  <IconButton
                    label={`Add ${item.title} to revision`}
                    onPress={() => revise(item)}
                  >
                    {revisedIds.has(`${spec.completed}:${item.id}`) ? (
                      <Check size={16} color={colors.successText} />
                    ) : (
                      <RotateCcw size={16} color={colors.purpleText} />
                    )}
                  </IconButton>
                  <IconButton
                    label={isBookmarked ? 'Remove bookmark' : 'Bookmark problem'}
                    onPress={() => sync.toggleBookmark(item.id)}
                  >
                    <Star
                      size={16}
                      color={isBookmarked ? colors.warningText : colors.textTertiary}
                      fill={isBookmarked ? colors.warningText : 'transparent'}
                    />
                  </IconButton>
                  <IconButton label="Open problem" onPress={() => setActive(item)}>
                    <StickyNote size={16} color={colors.textTertiary} />
                  </IconButton>
                  {item.link ? (
                    <IconButton
                      label={`Open ${item.title} on LeetCode`}
                      onPress={() => Linking.openURL(item.link).catch(() => {})}
                    >
                      <ExternalLink size={16} color={colors.accentText} />
                    </IconButton>
                  ) : null}
                  {isCustom ? (
                    <IconButton
                      label={`Delete ${item.title}`}
                      onPress={() => confirmDelete(item)}
                    >
                      <Trash2 size={16} color={colors.dangerText} />
                    </IconButton>
                  ) : null}
                </View>
              </View>
            );
          })}
        </View>
      )}

      <ProblemSheet
        item={active}
        note={active ? sync.notes[String(active.id)] ?? '' : ''}
        onClose={() => setActive(null)}
        onSave={(id, value, title) => sync.setNote(id, value, title)}
      />

      <Modal
        visible={addOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setAddOpen(false)}
      >
        <View style={styles.backdrop}>
          <Card style={styles.sheet}>
            <AppText variant="heading">Add problem</AppText>
            <TextField
              label="Title"
              value={newTitle}
              onChangeText={setNewTitle}
              placeholder="e.g. Merge K Sorted Lists"
              autoCorrect={false}
            />
            <TextField
              label="Link"
              value={newLink}
              onChangeText={setNewLink}
              placeholder="https://leetcode.com/problems/..."
              autoCapitalize="none"
              autoCorrect={false}
            />
            <View style={styles.difficultyRow}>
              {DIFFICULTIES.map((option) => {
                const selected = newDifficulty === option.value;
                return (
                  <Pressable
                    key={option.value}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => setNewDifficulty(option.value)}
                    style={[styles.difficulty, selected && styles.difficultyActive]}
                  >
                    {selected ? <Check size={12} color={colors.onAccent} /> : null}
                    <AppText
                      variant="caption"
                      color={selected ? colors.onAccent : colors.textSecondary}
                    >
                      {option.label}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
            <View style={styles.sheetActions}>
              <Button label="Cancel" variant="ghost" onPress={() => setAddOpen(false)} />
              <Button label="Add" onPress={addProblem} disabled={!newTitle.trim()} />
            </View>
          </Card>
        </View>
      </Modal>
    </View>
  );
}

function ProblemSheet({
  item,
  note,
  onClose,
  onSave,
}: {
  item: ProblemItem | null;
  note: string;
  onClose: () => void;
  onSave: (id: number, value: string, title: string) => void;
}) {
  const [draft, setDraft] = useState(note);
  const [description, setDescription] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const slug = item ? problemSlug(item.link) : '';

  const loadDescription = () => {
    if (!slug) {
      setDescription('No description available.');
      return;
    }
    setLoading(true);
    setDescription(null);
    apiGet<{ content?: string }>(`/api/leetcode?slug=${encodeURIComponent(slug)}`)
      .then((data) =>
        setDescription(data.content ? plainText(data.content) : 'No description available.'),
      )
      .catch(() => setDescription('Could not load the description.'))
      .finally(() => setLoading(false));
  };

  return (
    <Modal
      visible={!!item}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      onShow={() => {
        setDraft(note);
        loadDescription();
      }}
    >
      <View style={styles.backdrop}>
        <Card style={styles.sheetWide}>
          <ScrollView contentContainerStyle={styles.sheetContent}>
            <AppText variant="heading">{item?.title}</AppText>
            <View style={styles.difficultyRow}>
              {item ? (
                <Badge
                  label={item.difficulty}
                  tone={DIFFICULTY_TONE[item.difficulty] ?? 'neutral'}
                />
              ) : null}
            </View>

            <AppText variant="label" color={colors.textSecondary}>
              Description
            </AppText>
            {loading ? (
              <ActivityIndicator color={colors.accentText} />
            ) : (
              <AppText variant="body" color={colors.textSecondary} style={styles.description}>
                {description ?? ''}
              </AppText>
            )}

            <TextField
              label="Your notes"
              value={draft}
              onChangeText={setDraft}
              placeholder="Approach, edge cases, complexity..."
              multiline
              textAlignVertical="top"
              style={styles.notesInput}
            />

            <View style={styles.sheetActions}>
              <Button label="Close" variant="ghost" onPress={onClose} />
              <Button
                label="Save note"
                onPress={() => {
                  if (item) onSave(item.id, draft.trim(), item.title);
                  onClose();
                }}
              />
            </View>
          </ScrollView>
        </Card>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { gap: space.md },
  back: { flexDirection: 'row', alignItems: 'center', gap: space.xs, alignSelf: 'flex-start' },
  head: { gap: space.xs },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.sm,
  },
  filter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.raised,
  },
  filterActive: { borderColor: colors.warning, backgroundColor: colors.warningSubtle },
  list: { gap: space.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  rowBody: { flex: 1, gap: space.sm },
  rowMeta: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  rowIcons: { flexDirection: 'row', alignItems: 'center' },
  done: { textDecorationLine: 'line-through' },
  empty: { textAlign: 'center', marginTop: space.xl },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    padding: space.lg,
  },
  sheet: { gap: space.md, maxHeight: '86%' },
  sheetWide: { gap: space.md, maxHeight: '90%' },
  sheetContent: { gap: space.md },
  difficultyRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  difficulty: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.raised,
  },
  difficultyActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  sheetActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: space.sm },
  description: { paddingBottom: space.sm },
  notesInput: { minHeight: 140 },
});
