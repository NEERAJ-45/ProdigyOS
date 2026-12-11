import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, Folder, FolderCheck } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/ui/text';
import { apiGet } from '@/api/client';
import {
  useBulkDocAction,
  useDuplicateDoc,
  usePurgeDoc,
  useRenameDoc,
  type DocNode,
} from '@/hooks/use-docs';
import { colors, radius, space } from '@/theme/tokens';

type Step = 'menu' | 'rename' | 'move';

function FolderPicker({
  excludeId,
  onPick,
  onCancel,
}: {
  excludeId: string;
  onPick: (id: string | null) => void;
  onCancel: () => void;
}) {
  const [parentId, setParentId] = useState<string | null>(null);
  const [trail, setTrail] = useState<{ id: string | null; title: string }[]>([
    { id: null, title: 'Docs' },
  ]);
  const { data, isLoading } = useQuery({
    queryKey: ['doc-folders', parentId],
    queryFn: () => apiGet<{ folders: DocNode[] }>(`/api/db/docs/tree?parentId=${parentId ?? 'root'}`),
  });

  const enter = (folder: DocNode) => {
    setParentId(folder.id);
    setTrail((prev) => [...prev, { id: folder.id, title: folder.title }]);
  };
  const back = () => {
    if (trail.length <= 1) return;
    const next = trail.slice(0, -1);
    setTrail(next);
    setParentId(next[next.length - 1].id);
  };

  return (
    <View style={styles.picker}>
      <View style={styles.pickerHeader}>
        <Pressable
          onPress={back}
          disabled={trail.length <= 1}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Back"
          style={{ opacity: trail.length <= 1 ? 0.3 : 1 }}
        >
          <ChevronLeft size={18} color={colors.text} />
        </Pressable>
        <AppText variant="label" numberOfLines={1} style={{ flex: 1 }}>
          {trail[trail.length - 1].title}
        </AppText>
      </View>

      <ScrollView style={styles.pickerList} keyboardShouldPersistTaps="handled">
        {isLoading ? (
          <AppText variant="caption" color={colors.textTertiary} style={styles.empty}>
            Loading…
          </AppText>
        ) : null}
        {data?.folders.length === 0 ? (
          <AppText variant="caption" color={colors.textTertiary} style={styles.empty}>
            No subfolders
          </AppText>
        ) : null}
        {data?.folders
          .filter((folder) => folder.id !== excludeId)
          .map((folder) => (
            <Pressable
              key={folder.id}
              onPress={() => enter(folder)}
              style={({ pressed }) => [styles.pickerRow, pressed && styles.pressed]}
            >
              <Folder size={16} color={colors.accentText} />
              <AppText variant="body" numberOfLines={1} style={{ flex: 1 }}>
                {folder.title}
              </AppText>
              <ChevronRight size={16} color={colors.textTertiary} />
            </Pressable>
          ))}
      </ScrollView>

      <View style={styles.pickerFooter}>
        <Pressable onPress={onCancel} style={styles.ghostButton}>
          <AppText variant="label" color={colors.textSecondary}>
            Cancel
          </AppText>
        </Pressable>
        <Pressable onPress={() => onPick(parentId)} style={styles.primaryButton}>
          <FolderCheck size={15} color={colors.onAccent} />
          <AppText variant="label" color={colors.onAccent}>
            Move here
          </AppText>
        </Pressable>
      </View>
    </View>
  );
}

export function DocActions({
  doc,
  visible,
  trashed = false,
  onClose,
}: {
  doc: DocNode | null;
  visible: boolean;
  trashed?: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState<Step>('menu');
  const [title, setTitle] = useState(doc?.title ?? '');
  const [error, setError] = useState('');
  const rename = useRenameDoc();
  const duplicate = useDuplicateDoc();
  const bulk = useBulkDocAction();
  const purge = usePurgeDoc();

  useEffect(() => {
    if (visible) {
      setStep('menu');
      setTitle(doc?.title ?? '');
      setError('');
    }
  }, [visible, doc?.title]);

  if (!doc) return null;

  const run = async (fn: () => Promise<unknown>) => {
    setError('');
    try {
      await fn();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Action failed');
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Close menu">
        <Pressable style={styles.sheet} onPress={(event) => event.stopPropagation()}>
          <View style={styles.handle} />
          <AppText variant="label" color={colors.textSecondary} numberOfLines={1}>
            {step === 'move' ? `Move ${doc.title}` : doc.title}
          </AppText>

          {step === 'menu' ? (
            <View style={styles.menu}>
              {trashed ? (
                <>
                  <MenuRow
                    label="Restore"
                    onPress={() => run(() => bulk.mutateAsync({ action: 'restore', ids: [doc.id] }))}
                  />
                  <MenuRow
                    label="Delete forever"
                    destructive
                    onPress={() => run(() => purge.mutateAsync({ id: doc.id }))}
                  />
                </>
              ) : (
                <>
                  <MenuRow label="Rename" onPress={() => setStep('rename')} />
                  <MenuRow label="Duplicate" onPress={() => run(() => duplicate.mutateAsync({ id: doc.id }))} />
                  <MenuRow label="Move" onPress={() => setStep('move')} />
                  <MenuRow
                    label="Move to trash"
                    destructive
                    onPress={() => run(() => bulk.mutateAsync({ action: 'trash', ids: [doc.id] }))}
                  />
                </>
              )}
            </View>
          ) : null}

          {step === 'rename' ? (
            <View style={styles.form}>
              <View style={styles.inputWrap}>
                <AppText variant="caption" color={colors.textTertiary}>
                  Name
                </AppText>
                <TextInput
                  value={title}
                  onChangeText={setTitle}
                  autoFocus
                  selectTextOnFocus
                  placeholderTextColor={colors.textTertiary}
                  style={styles.input}
                />
              </View>
              <View style={styles.actionsRow}>
                <Pressable onPress={() => setStep('menu')} style={styles.ghostButton}>
                  <AppText variant="label" color={colors.textSecondary}>
                    Back
                  </AppText>
                </Pressable>
                <Pressable
                  disabled={!title.trim() || rename.isPending}
                  onPress={() => run(() => rename.mutateAsync({ id: doc.id, title: title.trim() }))}
                  style={[styles.primaryButton, (!title.trim() || rename.isPending) && { opacity: 0.4 }]}
                >
                  <AppText variant="label" color={colors.onAccent}>
                    {rename.isPending ? 'Saving…' : 'Save'}
                  </AppText>
                </Pressable>
              </View>
            </View>
          ) : null}

          {step === 'move' ? (
            <FolderPicker
              excludeId={doc.id}
              onCancel={() => setStep('menu')}
              onPick={(parentId) =>
                run(() => bulk.mutateAsync({ action: 'move', ids: [doc.id], parentId }))
              }
            />
          ) : null}

          {error ? (
            <AppText variant="caption" color={colors.dangerText}>
              {error}
            </AppText>
          ) : null}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function MenuRow({
  label,
  onPress,
  destructive,
}: {
  label: string;
  onPress: () => void;
  destructive?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.menuRow, pressed && styles.pressed]}
    >
      <AppText variant="body" color={destructive ? colors.dangerText : colors.text}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space.lg,
    gap: space.md,
    minHeight: 200,
  },
  handle: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.borderStrong,
  },
  menu: { gap: 2 },
  menuRow: {
    paddingVertical: space.md,
    paddingHorizontal: space.sm,
    borderRadius: radius.sm,
    minHeight: 48,
    justifyContent: 'center',
  },
  pressed: { backgroundColor: colors.raised },
  form: { gap: space.md },
  inputWrap: { gap: space.xs },
  input: {
    backgroundColor: colors.sunken,
    borderWidth: 1,
    borderColor: colors.borderControl,
    borderRadius: radius.md,
    color: colors.text,
    paddingHorizontal: space.md,
    paddingVertical: space.sm + 2,
    fontSize: 16,
    minHeight: 44,
  },
  actionsRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: space.sm },
  ghostButton: {
    paddingHorizontal: space.md,
    paddingVertical: space.sm + 2,
    borderRadius: radius.md,
    minHeight: 44,
    justifyContent: 'center',
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    backgroundColor: colors.accent,
    paddingHorizontal: space.lg,
    paddingVertical: space.sm + 2,
    borderRadius: radius.md,
    minHeight: 44,
  },
  picker: { gap: space.sm },
  pickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingVertical: space.xs,
  },
  pickerList: { maxHeight: 260 },
  pickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingVertical: space.md,
    paddingHorizontal: space.sm,
    borderRadius: radius.sm,
    minHeight: 44,
  },
  pickerFooter: { flexDirection: 'row', justifyContent: 'flex-end', gap: space.sm },
  empty: { paddingVertical: space.lg, textAlign: 'center' },
});
