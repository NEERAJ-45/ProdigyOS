import { useRouter } from 'expo-router';
import { ArrowLeft, Trash2 } from 'lucide-react-native';
import { useState } from 'react';
import { ActivityIndicator, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DocActions } from '@/components/docs/doc-actions';
import { DocRow } from '@/components/docs/doc-row';
import { AppText } from '@/components/ui/text';
import { useDocsQuery, useEmptyTrash, type DocNode } from '@/hooks/use-docs';
import { formatDate } from '@/lib/docs';
import { colors, radius, space } from '@/theme/tokens';

export default function DocsTrashScreen() {
  const router = useRouter();
  const { data, isLoading, isError } = useDocsQuery({ parentId: null, trashed: true });
  const emptyTrash = useEmptyTrash();
  const [actionsDoc, setActionsDoc] = useState<DocNode | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const files = data?.files ?? [];

  return (
    <View style={styles.root}>
      <SafeAreaView edges={['top']} style={styles.safe}>
        <View style={styles.headerRow}>
          <Pressable
            onPress={() => router.back()}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Back"
            style={styles.iconButton}
          >
            <ArrowLeft size={16} color={colors.text} />
          </Pressable>
          <View style={styles.headerText}>
            <AppText variant="overline" color={colors.textTertiary} uppercase>
              Docs
            </AppText>
            <AppText variant="title" accessibilityRole="header">
              Trash
            </AppText>
          </View>
          {files.length > 0 ? (
            <Pressable
              onPress={() => setConfirmOpen(true)}
              style={styles.emptyButton}
              accessibilityRole="button"
              accessibilityLabel="Empty trash"
            >
              <Trash2 size={15} color={colors.dangerText} />
              <AppText variant="label" color={colors.dangerText}>
                Empty
              </AppText>
            </Pressable>
          ) : null}
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {isLoading ? <ActivityIndicator color={colors.accentText} /> : null}
          {isError ? (
            <AppText variant="body" color={colors.dangerText}>
              Could not load trash
            </AppText>
          ) : null}
          {files.map((doc) => (
            <DocRow
              key={doc.id}
              doc={doc}
              subtitle={`Deleted ${formatDate(doc.deletedAt)}`}
              onLongPress={() => setActionsDoc(doc)}
              onPress={() => setActionsDoc(doc)}
            />
          ))}
          {!isLoading && files.length === 0 ? (
            <View style={styles.empty}>
              <AppText variant="body" color={colors.textSecondary}>
                Trash is empty
              </AppText>
              <AppText variant="caption" color={colors.textTertiary}>
                Deleted items stay here until you remove them.
              </AppText>
            </View>
          ) : null}
        </ScrollView>
      </SafeAreaView>

      <DocActions doc={actionsDoc} visible={!!actionsDoc} trashed onClose={() => setActionsDoc(null)} />

      <Modal visible={confirmOpen} transparent animationType="fade" onRequestClose={() => setConfirmOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setConfirmOpen(false)}>
          <Pressable style={styles.dialog} onPress={(event) => event.stopPropagation()}>
            <AppText variant="heading">Empty trash?</AppText>
            <AppText variant="body" color={colors.textSecondary}>
              {files.length} item{files.length === 1 ? '' : 's'} will be deleted forever.
            </AppText>
            <View style={styles.dialogActions}>
              <Pressable onPress={() => setConfirmOpen(false)} style={styles.ghostButton}>
                <AppText variant="label" color={colors.textSecondary}>
                  Cancel
                </AppText>
              </Pressable>
              <Pressable
                onPress={() => {
                  void emptyTrash.mutateAsync().then(() => setConfirmOpen(false));
                }}
                disabled={emptyTrash.isPending}
                style={[styles.dangerButton, emptyTrash.isPending && { opacity: 0.4 }]}
              >
                <AppText variant="label" color={colors.onAccent}>
                  {emptyTrash.isPending ? 'Deleting…' : 'Delete forever'}
                </AppText>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  safe: { flex: 1, paddingHorizontal: space.xl },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingTop: space.sm,
    paddingBottom: space.lg,
  },
  headerText: { flex: 1, gap: 2 },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    borderWidth: 1,
    borderColor: colors.dangerSubtle,
    backgroundColor: colors.dangerSubtle,
    borderRadius: radius.md,
    minHeight: 44,
    paddingHorizontal: space.md,
  },
  content: { paddingBottom: 120, gap: 2 },
  empty: { alignItems: 'center', gap: space.sm, paddingVertical: space.xxxl },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    padding: space.xl,
  },
  dialog: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: space.lg,
    gap: space.md,
  },
  dialogActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: space.sm },
  ghostButton: {
    paddingHorizontal: space.md,
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: radius.md,
  },
  dangerButton: {
    backgroundColor: colors.danger,
    borderRadius: radius.md,
    minHeight: 44,
    paddingHorizontal: space.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
