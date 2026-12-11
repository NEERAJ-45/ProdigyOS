import * as DocumentPicker from 'expo-document-picker';
import { useRouter } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, FolderPlus, Search, Trash2, Upload } from 'lucide-react-native';
import { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DocActions } from '@/components/docs/doc-actions';
import { DocRow } from '@/components/docs/doc-row';
import { AppText } from '@/components/ui/text';
import { useCreateDoc, useDocsQuery, uploadDoc, type DocNode } from '@/hooks/use-docs';
import { colors, radius, space } from '@/theme/tokens';

export default function DocsScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data, isLoading, isError, refetch, isRefetching } = useDocsQuery({ parentId: null });
  const createDoc = useCreateDoc();
  const [actionsDoc, setActionsDoc] = useState<DocNode | null>(null);
  const [folderOpen, setFolderOpen] = useState(false);
  const [folderName, setFolderName] = useState('');
  const [upload, setUpload] = useState<{ name: string; pct: number } | null>(null);
  const [error, setError] = useState('');

  const folders = data?.folders ?? [];
  const files = data?.files ?? [];
  const isEmpty = !isLoading && folders.length === 0 && files.length === 0;

  const pickFiles = async () => {
    setError('');
    const result = await DocumentPicker.getDocumentAsync({ multiple: true, copyToCacheDirectory: true });
    if (result.canceled) return;
    try {
      for (const asset of result.assets) {
        setUpload({ name: asset.name, pct: 0 });
        await uploadDoc({
          uri: asset.uri,
          name: asset.name,
          mimeType: asset.mimeType ?? 'application/octet-stream',
          parentId: null,
          onProgress: (pct) => setUpload({ name: asset.name, pct }),
        });
      }
      await queryClient.invalidateQueries({ queryKey: ['docs'] });
      void refetch();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUpload(null);
    }
  };

  const saveFolder = async () => {
    if (!folderName.trim()) return;
    try {
      await createDoc.mutateAsync({ kind: 'folder', title: folderName.trim(), parentId: null });
      setFolderName('');
      setFolderOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create folder');
    }
  };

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
              Library
            </AppText>
            <AppText variant="title" accessibilityRole="header">
              Docs
            </AppText>
          </View>
          <Pressable
            onPress={() => router.push('/docs/search')}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Search docs"
            style={styles.iconButton}
          >
            <Search size={16} color={colors.text} />
          </Pressable>
          <Pressable
            onPress={() => router.push('/docs/trash')}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Trash"
            style={styles.iconButton}
          >
            <Trash2 size={16} color={colors.text} />
          </Pressable>
        </View>

        <View style={styles.ctaRow}>
          <Pressable
            onPress={pickFiles}
            disabled={!!upload}
            style={({ pressed }) => [styles.primaryCta, pressed && { opacity: 0.85 }]}
            accessibilityRole="button"
            accessibilityLabel="Upload files"
          >
            <Upload size={15} color={colors.onAccent} />
            <AppText variant="label" color={colors.onAccent}>
              Upload
            </AppText>
          </Pressable>
          <Pressable
            onPress={() => setFolderOpen(true)}
            style={({ pressed }) => [styles.secondaryCta, pressed && { opacity: 0.85 }]}
            accessibilityRole="button"
            accessibilityLabel="New folder"
          >
            <FolderPlus size={15} color={colors.accentText} />
            <AppText variant="label" color={colors.accentText}>
              New folder
            </AppText>
          </Pressable>
        </View>

        {upload ? (
          <View style={styles.uploadCard}>
            <ActivityIndicator size="small" color={colors.accentText} />
            <View style={{ flex: 1 }}>
              <AppText variant="label" numberOfLines={1}>
                {upload.name}
              </AppText>
              <AppText variant="caption" color={colors.textTertiary}>
                {Math.round(upload.pct)}%
              </AppText>
            </View>
          </View>
        ) : null}

        {error ? (
          <AppText variant="caption" color={colors.dangerText} style={styles.error}>
            {error}
          </AppText>
        ) : null}

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          refreshControl={undefined}
        >
          <Pressable onPress={() => void refetch()} accessibilityRole="button" accessibilityLabel="Refresh">
            {isRefetching ? (
              <AppText variant="caption" color={colors.textTertiary}>
                Refreshing…
              </AppText>
            ) : null}
          </Pressable>

          {isLoading ? (
            <View style={styles.empty}>
              <ActivityIndicator color={colors.accentText} />
            </View>
          ) : null}

          {isError ? (
            <View style={styles.empty}>
              <AppText variant="body" color={colors.dangerText}>
                Could not load docs
              </AppText>
              <AppText variant="caption" color={colors.textTertiary} onPress={() => void refetch()}>
                Tap to retry
              </AppText>
            </View>
          ) : null}

          {folders.length > 0 ? (
            <View style={styles.section}>
              <AppText variant="overline" color={colors.textTertiary} uppercase>
                Folders · {folders.length}
              </AppText>
              {folders.map((doc) => (
                <DocRow
                  key={doc.id}
                  doc={doc}
                  onPress={() => router.push(`/docs/${doc.id}`)}
                  onLongPress={() => setActionsDoc(doc)}
                />
              ))}
            </View>
          ) : null}

          {files.length > 0 ? (
            <View style={styles.section}>
              <AppText variant="overline" color={colors.textTertiary} uppercase>
                Files · {files.length}
              </AppText>
              {files.map((doc) => (
                <DocRow
                  key={doc.id}
                  doc={doc}
                  onPress={() => router.push(`/docs/${doc.id}`)}
                  onLongPress={() => setActionsDoc(doc)}
                />
              ))}
            </View>
          ) : null}

          {isEmpty ? (
            <View style={styles.empty}>
              <AppText variant="body" color={colors.textSecondary}>
                No docs yet
              </AppText>
              <AppText variant="caption" color={colors.textTertiary} style={{ textAlign: 'center' }}>
                Upload a PDF, markdown, or note to read it here.
              </AppText>
            </View>
          ) : null}
        </ScrollView>
      </SafeAreaView>

      <DocActions doc={actionsDoc} visible={!!actionsDoc} onClose={() => setActionsDoc(null)} />

      <Modal visible={folderOpen} transparent animationType="fade" onRequestClose={() => setFolderOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setFolderOpen(false)}>
          <Pressable style={styles.dialog} onPress={(event) => event.stopPropagation()}>
            <AppText variant="heading">New folder</AppText>
            <TextInput
              value={folderName}
              onChangeText={setFolderName}
              autoFocus
              placeholder="Folder name"
              placeholderTextColor={colors.textTertiary}
              style={styles.input}
              onSubmitEditing={() => void saveFolder()}
            />
            <View style={styles.dialogActions}>
              <Pressable onPress={() => setFolderOpen(false)} style={styles.ghostButton}>
                <AppText variant="label" color={colors.textSecondary}>
                  Cancel
                </AppText>
              </Pressable>
              <Pressable
                onPress={() => void saveFolder()}
                disabled={!folderName.trim() || createDoc.isPending}
                style={[
                  styles.primaryCta,
                  (!folderName.trim() || createDoc.isPending) && { opacity: 0.4 },
                ]}
              >
                <AppText variant="label" color={colors.onAccent}>
                  {createDoc.isPending ? 'Creating…' : 'Create'}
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
  ctaRow: { flexDirection: 'row', gap: space.sm, marginBottom: space.lg },
  primaryCta: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xs,
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    minHeight: 44,
    paddingHorizontal: space.md,
  },
  secondaryCta: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xs,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    minHeight: 44,
    paddingHorizontal: space.md,
  },
  uploadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: space.md,
    marginBottom: space.md,
  },
  error: { marginBottom: space.md },
  content: { paddingBottom: 120, gap: space.lg },
  section: { gap: 2 },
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
  input: {
    backgroundColor: colors.sunken,
    borderWidth: 1,
    borderColor: colors.borderControl,
    borderRadius: radius.md,
    color: colors.text,
    paddingHorizontal: space.md,
    minHeight: 44,
    fontSize: 16,
  },
  dialogActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: space.sm },
  ghostButton: {
    paddingHorizontal: space.md,
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: radius.md,
  },
});
