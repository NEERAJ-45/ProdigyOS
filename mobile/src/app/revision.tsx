import {
  BookOpen,
  Calendar,
  CheckCircle,
  Circle,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react-native';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Modal, Pressable, StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/layout/screen-shell';
import { Button, TextField } from '@/components/ui/controls';
import { Card } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import {
  REVISION_LOCAL_KEY,
  useDeleteRevision,
  useRevisions,
  useSaveRevision,
} from '@/hooks/use-revision';
import { useSession } from '@/hooks/use-session';
import {
  applyRating,
  formatDate,
  getDaysDiff,
  INTERVALS,
  isDue,
  type Rating,
} from '@/lib/revision-scheduler';
import { readJson, writeJson } from '@/lib/store';
import { colors, radius, space } from '@/theme/tokens';

type RevisionItem = {
  id: string;
  concept: string;
  stage: number;
  dueDate: string;
  completed: boolean;
  lastReviewedAt?: string | null;
};

type Tab = 'due' | 'completed' | 'upcoming';
type SyncState = 'idle' | 'saving' | 'saved' | 'error';

const RATING_BUTTONS: { rating: Rating; key: string; label: string; color: string }[] = [
  { rating: 'again', key: '1', label: 'Again', color: colors.dangerText },
  { rating: 'hard', key: '2', label: 'Hard', color: colors.warningText },
  { rating: 'good', key: '3', label: 'Good', color: colors.successText },
  { rating: 'easy', key: '4', label: 'Easy', color: colors.infoText },
];

function isReviewedLast7Days(item: RevisionItem): boolean {
  if (!item.lastReviewedAt) return false;
  return Date.now() - new Date(item.lastReviewedAt).getTime() < 7 * 86_400_000;
}

export default function RevisionScreen() {
  const [items, setItems] = useState<RevisionItem[]>([]);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>('due');
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set());
  const [ratingUndoId, setRatingUndoId] = useState<string | null>(null);
  const [syncState, setSyncState] = useState<SyncState>('idle');
  const ratingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [dialog, setDialog] = useState<'add' | 'edit' | null>(null);
  const [activeItem, setActiveItem] = useState<RevisionItem | null>(null);
  const [formConcept, setFormConcept] = useState('');
  const [formDueDate, setFormDueDate] = useState('');

  const { data: session } = useSession();
  const { data: remote } = useRevisions();
  const saveRevision = useSaveRevision();
  const deleteRevision = useDeleteRevision();

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      readJson<RevisionItem[]>(REVISION_LOCAL_KEY, []).then((stored) => {
        if (cancelled) return;
        setItems(stored);
        setReady(true);
      });
      return () => {
        cancelled = true;
      };
    }, []),
  );

  useEffect(() => {
    if (!remote?.length) return;
    setItems((prev) => {
      const remoteIds = new Set(remote.map((item) => item.id));
      const remoteConcepts = new Set(remote.map((item) => item.concept.toLowerCase()));
      return [
        ...remote,
        ...prev.filter(
          (item) =>
            !remoteIds.has(item.id) && !remoteConcepts.has(item.concept.toLowerCase()),
        ),
      ];
    });
  }, [remote]);

  useEffect(
    () => () => {
      if (ratingTimer.current) clearTimeout(ratingTimer.current);
    },
    [],
  );

  const persist = (next: RevisionItem[]) => {
    setItems(next);
    writeJson(REVISION_LOCAL_KEY, next);
  };

  const save = (item: RevisionItem) => {
    if (!session) return;
    setSyncState('saving');
    saveRevision.mutate(item, {
      onSettled: (_data, error) => setSyncState(error ? 'error' : 'saved'),
    });
  };

  const clearRatingUndo = () => {
    if (ratingTimer.current) {
      clearTimeout(ratingTimer.current);
      ratingTimer.current = null;
    }
    setRatingUndoId(null);
  };

  const settleRating = (item: RevisionItem, rating: Rating) => {
    clearRatingUndo();
    const updated: RevisionItem = { ...item, ...applyRating(item, rating), completed: true };
    persist(items.map((x) => (x.id === item.id ? updated : x)));
    save(updated);
  };

  const handleCheck = (item: RevisionItem) => {
    if (ratingUndoId === item.id) return;
    setCheckedIds((prev) => new Set(prev).add(item.id));
    setTimeout(() => {
      setCheckedIds((prev) => {
        const next = new Set(prev);
        next.delete(item.id);
        return next;
      });
    }, 600);

    const updated: RevisionItem = { ...item, ...applyRating(item, 'good'), completed: true };
    persist(items.map((x) => (x.id === item.id ? updated : x)));
    save(updated);

    setRatingUndoId(item.id);
    if (ratingTimer.current) clearTimeout(ratingTimer.current);
    ratingTimer.current = setTimeout(clearRatingUndo, 5000);
  };

  const handleUncomplete = (item: RevisionItem) => {
    const updated: RevisionItem = {
      ...item,
      completed: false,
      lastReviewedAt: null,
      dueDate: formatDate(new Date()),
    };
    persist(items.map((x) => (x.id === item.id ? updated : x)));
    save(updated);
  };

  const deleteItem = (id: string) => {
    persist(items.filter((x) => x.id !== id));
    if (!session) return;
    setSyncState('saving');
    deleteRevision.mutate(id, {
      onSettled: (_data, error) => setSyncState(error ? 'error' : 'saved'),
    });
  };

  const openAdd = () => {
    setFormConcept('');
    setFormDueDate(formatDate(new Date()));
    setActiveItem(null);
    setDialog('add');
  };

  const openEdit = (item: RevisionItem) => {
    setActiveItem(item);
    setFormConcept(item.concept);
    setFormDueDate(item.dueDate);
    setDialog('edit');
  };

  const closeDialog = () => {
    setDialog(null);
    setActiveItem(null);
    setFormConcept('');
    setFormDueDate('');
  };

  const submit = () => {
    const concept = formConcept.trim();
    if (!concept) return;
    const dueDate = /^\d{4}-\d{2}-\d{2}$/.test(formDueDate) ? formDueDate : formatDate(new Date());

    if (dialog === 'add') {
      const item: RevisionItem = {
        id: `rev-${Date.now()}`,
        concept,
        stage: 0,
        dueDate,
        completed: false,
        lastReviewedAt: null,
      };
      persist([...items, item]);
      save(item);
    } else if (dialog === 'edit' && activeItem) {
      const updated: RevisionItem = { ...activeItem, concept, dueDate };
      persist(items.map((x) => (x.id === updated.id ? updated : x)));
      save(updated);
    }
    closeDialog();
  };

  const dueItems = useMemo(() => items.filter((item) => !item.completed && isDue(item)), [items]);
  const completedItems = useMemo(() => items.filter(isReviewedLast7Days), [items]);
  const upcomingItems = useMemo(
    () =>
      items
        .filter((item) => !isDue(item) && !isReviewedLast7Days(item))
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate)),
    [items],
  );

  const upcomingGroups = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const inDays = (item: RevisionItem) => getDaysDiff(item.dueDate, now);
    return [
      { label: 'This week', items: upcomingItems.filter((i) => inDays(i) <= 7) },
      { label: 'Next week', items: upcomingItems.filter((i) => inDays(i) > 7 && inDays(i) <= 14) },
      { label: 'Later', items: upcomingItems.filter((i) => inDays(i) > 14) },
    ].filter((group) => group.items.length > 0);
  }, [upcomingItems]);

  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.accentText} />
      </View>
    );
  }

  const renderCard = (item: RevisionItem) => (
    <RevisionCard
      key={item.id}
      item={item}
      checked={checkedIds.has(item.id)}
      ratingUndo={ratingUndoId === item.id}
      onRate={(rating) => settleRating(item, rating)}
      onComplete={() => handleCheck(item)}
      onEdit={() => openEdit(item)}
      onDelete={() => deleteItem(item.id)}
      onUncomplete={() => handleUncomplete(item)}
    />
  );

  return (
    <ScreenShell>
      <View style={styles.header}>
        <View style={styles.headerTitles}>
          <View style={styles.titleRow}>
            <AppText variant="title" accessibilityRole="header">
              Revision Engine
            </AppText>
            <SyncStatus state={syncState} />
          </View>
          <AppText variant="caption" color={colors.textSecondary}>
            Spaced repetition for long-term technical concept retention.
          </AppText>
        </View>
        <Button
          label="Add Topic"
          onPress={openAdd}
          icon={<Plus size={14} color={colors.onAccent} />}
        />
      </View>

      <View style={styles.statsGrid}>
        {[
          { label: 'Due', value: dueItems.length, color: colors.dangerText },
          { label: 'Reviewed (7d)', value: completedItems.length, color: colors.successText },
          { label: 'Total Tracked', value: items.length, color: colors.textSecondary },
        ].map((stat) => (
          <Card key={stat.label} style={styles.statCard}>
            <AppText variant="caption" color={colors.textSecondary}>
              {stat.label}
            </AppText>
            <AppText variant="title" color={stat.color}>
              {stat.value}
            </AppText>
          </Card>
        ))}
      </View>

      <View style={styles.tabs}>
        {(['due', 'completed', 'upcoming'] as Tab[]).map((value) => (
          <Pressable
            key={value}
            onPress={() => setTab(value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: tab === value }}
            style={[styles.tab, tab === value && styles.tabActive]}
          >
            <AppText
              variant="caption"
              color={tab === value ? colors.text : colors.textSecondary}
            >
              {value.charAt(0).toUpperCase() + value.slice(1)}
            </AppText>
          </Pressable>
        ))}
      </View>

      {tab === 'due' ? (
        <View style={styles.list}>
          {dueItems.length === 0 ? (
            <Card>
              <AppText variant="body" color={colors.textSecondary} style={styles.emptyText}>
                No topics due — add a concept or pick one from a roadmap.
              </AppText>
            </Card>
          ) : (
            dueItems.map(renderCard)
          )}
        </View>
      ) : null}

      {tab === 'completed' ? (
        <View style={styles.list}>
          {completedItems.length === 0 ? (
            <Card>
              <AppText variant="body" color={colors.textSecondary} style={styles.emptyText}>
                No revisions in the last 7 days.
              </AppText>
            </Card>
          ) : (
            completedItems.map(renderCard)
          )}
        </View>
      ) : null}

      {tab === 'upcoming' ? (
        <View style={styles.list}>
          {upcomingGroups.length === 0 ? (
            <Card>
              <AppText variant="body" color={colors.textSecondary} style={styles.emptyText}>
                Nothing scheduled ahead yet.
              </AppText>
            </Card>
          ) : (
            upcomingGroups.map((group) => (
              <View key={group.label} style={styles.group}>
                <AppText variant="overline" color={colors.textSecondary} uppercase>
                  {group.label}
                </AppText>
                <View style={styles.list}>{group.items.map(renderCard)}</View>
              </View>
            ))
          )}
        </View>
      ) : null}

      <Modal
        visible={dialog !== null}
        transparent
        animationType="fade"
        onRequestClose={closeDialog}
      >
        <View style={styles.overlay}>
          <Card style={styles.dialog}>
            <View style={styles.dialogTitle}>
              {dialog === 'add' ? (
                <BookOpen size={18} color={colors.accentText} />
              ) : (
                <Pencil size={16} color={colors.accentText} />
              )}
              <AppText variant="heading">
                {dialog === 'add' ? 'Add Spaced Repetition Topic' : 'Update Revision Topic'}
              </AppText>
            </View>

            <TextField
              label="Concept Name"
              value={formConcept}
              onChangeText={setFormConcept}
              placeholder="e.g. JVM Memory Pools & gc Tuning"
              autoFocus
            />
            <TextField
              label="Next Due Date"
              value={formDueDate}
              onChangeText={setFormDueDate}
              placeholder="YYYY-MM-DD"
              keyboardType="numbers-and-punctuation"
            />

            <View style={styles.dialogFooter}>
              <Button variant="secondary" label="Cancel" onPress={closeDialog} />
              <Button
                label={dialog === 'add' ? 'Create Topic' : 'Save Changes'}
                onPress={submit}
                disabled={!formConcept.trim()}
              />
            </View>
          </Card>
        </View>
      </Modal>
    </ScreenShell>
  );
}

function SyncStatus({ state }: { state: SyncState }) {
  if (state === 'idle') return null;
  const copy = {
    saving: { label: 'Saving…', color: colors.textSecondary },
    saved: { label: 'Saved', color: colors.successText },
    error: { label: 'Sync failed', color: colors.dangerText },
  }[state];
  return (
    <View style={styles.syncRow}>
      {state === 'saving' ? (
        <View style={[styles.syncDot, { backgroundColor: copy.color }]} />
      ) : null}
      <AppText variant="caption" color={copy.color}>
        {copy.label}
      </AppText>
    </View>
  );
}

function RevisionCard({
  item,
  checked,
  ratingUndo,
  onComplete,
  onEdit,
  onDelete,
  onUncomplete,
  onRate,
}: {
  item: RevisionItem;
  checked: boolean;
  ratingUndo: boolean;
  onComplete: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onUncomplete: () => void;
  onRate: (rating: Rating) => void;
}) {
  const days = getDaysDiff(item.dueDate);

  if (isReviewedLast7Days(item)) {
    return (
      <Card style={styles.doneCard}>
        <CheckCircle size={18} color={colors.successText} />
        <View style={styles.flex}>
          <AppText variant="bodyStrong" color={colors.textSecondary} numberOfLines={1} style={styles.strike}>
            {item.concept}
          </AppText>
          <AppText variant="overline" color={colors.successText}>
            Reviewed
            {item.lastReviewedAt
              ? ` · next in ${INTERVALS[Math.min(item.stage, INTERVALS.length - 1)]}d`
              : ''}
          </AppText>
        </View>
        <Pressable onPress={onUncomplete} hitSlop={8} accessibilityLabel="Move Back to Active">
          <RotateCcw size={13} color={colors.textSecondary} />
        </Pressable>
        <Pressable onPress={onDelete} hitSlop={8} accessibilityLabel="Delete Topic">
          <Trash2 size={13} color={colors.textSecondary} />
        </Pressable>
      </Card>
    );
  }

  return (
    <Card style={styles.revCard}>
      <Pressable
        onPress={onComplete}
        accessibilityRole="checkbox"
        accessibilityState={{ checked }}
        accessibilityLabel="Mark as Reviewed (Good)"
        hitSlop={8}
        style={[styles.checkBox, checked && styles.checkBoxChecked]}
      >
        {checked ? (
          <CheckCircle size={12} color={colors.successText} />
        ) : (
          <Circle size={12} color="transparent" />
        )}
      </Pressable>

      <View style={styles.flex}>
        <AppText variant="bodyStrong" numberOfLines={1}>
          {item.concept}
        </AppText>

        <View style={styles.metaRow}>
          <Calendar size={11} color={colors.textTertiary} />
          <AppText variant="caption" color={colors.textTertiary}>
            {item.dueDate}
          </AppText>
          {days < 0 ? (
            <AppText variant="caption" color={colors.dangerText}>
              {Math.abs(days)}d overdue
            </AppText>
          ) : days === 0 ? (
            <AppText variant="caption" color={colors.warningText}>
              Due today
            </AppText>
          ) : (
            <AppText variant="caption" color={colors.textTertiary}>
              {days}d left
            </AppText>
          )}
          <AppText variant="caption" color={colors.textTertiary}>
            · stage {item.stage}
          </AppText>
        </View>

        {ratingUndo ? (
          <View style={styles.ratingRow}>
            {RATING_BUTTONS.map(({ rating, key, label, color }) => (
              <Pressable
                key={rating}
                onPress={() => onRate(rating)}
                accessibilityLabel={`Rate ${label} (key ${key})`}
                style={[styles.ratingChip, { borderColor: color }]}
              >
                <AppText variant="caption" color={color}>
                  {label} ({key})
                </AppText>
              </Pressable>
            ))}
            <AppText variant="overline" color={colors.textTertiary}>
              5s to change
            </AppText>
          </View>
        ) : null}
      </View>

      {!ratingUndo ? (
        <View style={styles.iconCol}>
          <Pressable onPress={onEdit} hitSlop={8} accessibilityLabel="Edit Topic">
            <Pencil size={13} color={colors.textSecondary} />
          </Pressable>
          <Pressable onPress={onDelete} hitSlop={8} accessibilityLabel="Delete Topic">
            <Trash2 size={13} color={colors.textSecondary} />
          </Pressable>
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  flex: { flex: 1 },
  header: { gap: space.md, alignItems: 'flex-start' },
  headerTitles: { gap: 2 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  syncRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  syncDot: { width: 6, height: 6, borderRadius: 3 },

  statsGrid: { flexDirection: 'row', gap: space.md },
  statCard: { flex: 1, gap: 6, padding: space.md },

  tabs: {
    flexDirection: 'row',
    gap: 4,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 4,
  },
  tab: {
    flex: 1,
    minHeight: 34,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabActive: { backgroundColor: colors.raised },

  list: { gap: space.md },
  group: { gap: space.sm },
  emptyText: { textAlign: 'center' },

  revCard: { flexDirection: 'row', alignItems: 'flex-start', gap: space.lg, padding: space.lg },
  doneCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    padding: space.lg,
    borderColor: colors.success,
  },
  strike: { textDecorationLine: 'line-through' },
  checkBox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkBoxChecked: { borderColor: colors.success, backgroundColor: colors.successSubtle },
  metaRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginTop: 2 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginTop: space.sm },
  ratingChip: {
    paddingHorizontal: space.sm,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
  },
  iconCol: { gap: space.md, alignItems: 'center' },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.xl,
  },
  dialog: { width: '100%', maxWidth: 400, gap: space.lg },
  dialogTitle: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  dialogFooter: { flexDirection: 'row', justifyContent: 'flex-end', gap: space.sm },
});
