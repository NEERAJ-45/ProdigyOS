import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import {
  ArrowLeft,
  ArrowUpRight,
  FolderPlus,
  Upload,
} from 'lucide-react-native';
import { createElement, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Pdf from 'react-native-pdf';
import { WebView } from 'react-native-webview';

import { DocActions } from '@/components/docs/doc-actions';
import { DocRow } from '@/components/docs/doc-row';
import { AppText } from '@/components/ui/text';
import { getCookieHeader } from '@/api/session';
import {
  useCreateDoc,
  useDocNodeQuery,
  useDocsQuery,
  useTextContentQuery,
  uploadDoc,
  type DocNode,
} from '@/hooks/use-docs';
import {
  absoluteFileUrl,
  docIcon,
  formatSize,
  isImageDoc,
  isPdfDoc,
  isTextDoc,
  tempPathFor,
} from '@/lib/docs';
import { colors, radius, space } from '@/theme/tokens';

export default function DocDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data, isLoading } = useDocNodeQuery(id ?? null);
  const [actionsDoc, setActionsDoc] = useState<DocNode | null>(null);
  const [upload, setUpload] = useState<{ name: string; pct: number } | null>(null);
  const [folderOpen, setFolderOpen] = useState(false);
  const [folderName, setFolderName] = useState('');
  const createDoc = useCreateDoc();

  const doc = data?.doc;
  const path = data?.path ?? [];
  const children = useDocsQuery({ parentId: doc?.kind === 'folder' ? doc.id : null });

  const uploadInto = async () => {
    const result = await DocumentPicker.getDocumentAsync({ multiple: true, copyToCacheDirectory: true });
    if (result.canceled || !doc) return;
    for (const asset of result.assets) {
      setUpload({ name: asset.name, pct: 0 });
      await uploadDoc({
        uri: asset.uri,
        name: asset.name,
        mimeType: asset.mimeType ?? 'application/octet-stream',
        parentId: doc.id,
        onProgress: (pct) => setUpload({ name: asset.name, pct }),
      });
    }
    setUpload(null);
    await queryClient.invalidateQueries({ queryKey: ['docs'] });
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
            <AppText variant="overline" color={colors.textTertiary} uppercase numberOfLines={1}>
              {path.length ? path.map((part) => part.title).join(' / ') : 'Docs'}
            </AppText>
            <AppText variant="title" numberOfLines={1} accessibilityRole="header">
              {doc?.title ?? 'Loading…'}
            </AppText>
          </View>
          {doc?.kind === 'folder' ? (
            <Pressable
              onPress={() => void uploadInto()}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Upload into folder"
              style={styles.iconButton}
            >
              <Upload size={16} color={colors.text} />
            </Pressable>
          ) : null}
          {doc ? (
            <Pressable
              onPress={() => setActionsDoc(doc)}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Document actions"
              style={styles.iconButton}
            >
              <AppText variant="heading">⋯</AppText>
            </Pressable>
          ) : null}
        </View>

        {upload ? (
          <View style={styles.uploadCard}>
            <ActivityIndicator size="small" color={colors.accentText} />
            <AppText variant="caption" numberOfLines={1} style={{ flex: 1 }}>
              {upload.name} · {Math.round(upload.pct)}%
            </AppText>
          </View>
        ) : null}

        {isLoading ? (
          <View style={styles.center}>
            <ActivityIndicator color={colors.accentText} />
          </View>
        ) : null}

        {doc?.kind === 'folder' ? (
          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            <View style={styles.folderBar}>
              <Pressable onPress={() => setFolderOpen(true)} style={styles.secondaryCta}>
                <FolderPlus size={15} color={colors.accentText} />
                <AppText variant="label" color={colors.accentText}>
                  New folder
                </AppText>
              </Pressable>
            </View>
            {children.isLoading ? (
              <View style={styles.center}>
                <ActivityIndicator color={colors.accentText} />
              </View>
            ) : null}
            {children.data?.folders.map((child) => (
              <DocRow
                key={child.id}
                doc={child}
                onPress={() => router.push(`/docs/${child.id}`)}
                onLongPress={() => setActionsDoc(child)}
              />
            ))}
            {children.data?.files.map((child) => (
              <DocRow
                key={child.id}
                doc={child}
                onPress={() => router.push(`/docs/${child.id}`)}
                onLongPress={() => setActionsDoc(child)}
              />
            ))}
            {!children.isLoading &&
            !children.data?.folders.length &&
            !children.data?.files.length ? (
              <View style={styles.center}>
                <AppText variant="body" color={colors.textSecondary}>
                  This folder is empty
                </AppText>
              </View>
            ) : null}
          </ScrollView>
        ) : null}

        {doc && doc.kind === 'file' ? <FilePreview doc={doc} /> : null}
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
            />
            <View style={styles.dialogActions}>
              <Pressable onPress={() => setFolderOpen(false)} style={styles.ghostButton}>
                <AppText variant="label" color={colors.textSecondary}>
                  Cancel
                </AppText>
              </Pressable>
              <Pressable
                disabled={!folderName.trim() || createDoc.isPending}
                onPress={() => {
                  if (!doc || !folderName.trim()) return;
                  void createDoc
                    .mutateAsync({ kind: 'folder', title: folderName.trim(), parentId: doc.id })
                    .then(() => {
                      setFolderName('');
                      setFolderOpen(false);
                    });
                }}
                style={[styles.primaryCta, (!folderName.trim() || createDoc.isPending) && { opacity: 0.4 }]}
              >
                <AppText variant="label" color={colors.onAccent}>
                  Create
                </AppText>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

function FilePreview({ doc }: { doc: DocNode }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const isText = isTextDoc(doc);
  const content = useTextContentQuery(doc.id, isText && doc.fileType !== 'docx');

  if (doc.fileType === 'docx') {
    return <DocxPreview id={doc.id} />;
  }

  if (isPdfDoc(doc)) {
    return <PdfPreview id={doc.id} title={doc.title} />;
  }

  if (isImageDoc(doc)) {
    return (
      <View style={styles.previewWrap}>
        <Image
          source={{ uri: absoluteFileUrl(doc.id) }}
          style={styles.image}
          resizeMode="contain"
          accessibilityLabel={doc.title}
          onError={() => setError('Could not load image')}
        />
        {error ? (
          <AppText variant="caption" color={colors.dangerText}>
            {error}
          </AppText>
        ) : null}
      </View>
    );
  }

  if (isText) {
    return (
      <ScrollView contentContainerStyle={styles.textContent} showsVerticalScrollIndicator={false}>
        {content.isLoading ? <ActivityIndicator color={colors.accentText} /> : null}
        {content.isError ? (
          <AppText variant="body" color={colors.dangerText}>
            Could not load file
          </AppText>
        ) : null}
        <AppText variant="body" selectable style={styles.textBody}>
          {content.data?.text ?? content.data?.html ?? ''}
        </AppText>
      </ScrollView>
    );
  }

  const share = async () => {
    setBusy(true);
    setError('');
    try {
      const cookie = await getCookieHeader();
      const target = `${FileSystem.cacheDirectory}${tempPathFor(doc.fileName || doc.title)}`;
      const result = await FileSystem.downloadAsync(absoluteFileUrl(doc.id), target, {
        headers: cookie ? { Cookie: cookie } : {},
      });
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(result.uri);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Download failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.previewWrap}>
      <View style={styles.fileHero}>
        {createElement(docIcon(doc), { size: 40, color: colors.textSecondary, strokeWidth: 1.5 })}
        <AppText variant="heading">{doc.title}</AppText>
        <AppText variant="caption" color={colors.textTertiary}>
          {[doc.fileType?.toUpperCase(), formatSize(doc.size)].filter(Boolean).join(' · ')}
        </AppText>
        <Pressable onPress={() => void share()} style={styles.primaryCta} disabled={busy}>
          <ArrowUpRight size={15} color={colors.onAccent} />
          <AppText variant="label" color={colors.onAccent}>
            {busy ? 'Preparing…' : 'Open / share'}
          </AppText>
        </Pressable>
        {error ? (
          <AppText variant="caption" color={colors.dangerText}>
            {error}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}

function PdfPreview({ id, title }: { id: string; title: string }) {
  const [uri, setUri] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const cookie = await getCookieHeader();
        const target = `${FileSystem.cacheDirectory}${tempPathFor(title)}.pdf`;
        const result = await FileSystem.downloadAsync(absoluteFileUrl(id), target, {
          headers: cookie ? { Cookie: cookie } : {},
        });
        if (active) setUri(result.uri);
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : 'Could not load PDF');
      }
    })();
    return () => {
      active = false;
    };
  }, [id, title]);

  if (!uri) {
    return (
      <View style={styles.center}>
        {error ? (
          <AppText variant="body" color={colors.dangerText}>
            {error}
          </AppText>
        ) : (
          <ActivityIndicator color={colors.accentText} />
        )}
      </View>
    );
  }

  return (
    <Pdf
      source={{ uri }}
      style={styles.pdf}
      onError={() => setError('Could not render PDF')}
      trustAllCerts={false}
    />
  );
}

function DocxPreview({ id }: { id: string }) {
  const { data, isLoading } = useTextContentQuery(id);
  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.accentText} />
      </View>
    );
  }
  const html = `<html><head><meta name="viewport" content="width=device-width, initial-scale=1" /><style>
    body { background:#0a0a0a; color:#eef0f7; font-family: sans-serif; padding:16px; line-height:1.6; }
    a { color:#b9c2ee; } table { border-collapse: collapse; } td,th { border:1px solid #343850; padding:6px; }
  </style></head><body>${data?.html ?? ''}</body></html>`;
  return <WebView source={{ html }} style={{ flex: 1, backgroundColor: colors.bg }} />;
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
  content: { paddingBottom: 120, gap: 2 },
  folderBar: { flexDirection: 'row', marginBottom: space.sm },
  secondaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    minHeight: 44,
    paddingHorizontal: space.lg,
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space.sm, paddingVertical: space.xxxl },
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
  previewWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space.lg, paddingBottom: 80 },
  image: { flex: 1, width: '100%' },
  fileHero: { alignItems: 'center', gap: space.sm },
  pdf: { flex: 1, width: '100%', backgroundColor: colors.bg },
  textContent: { paddingBottom: 120, gap: space.sm },
  textBody: { fontSize: 15, lineHeight: 24 },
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
  primaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xs,
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    minHeight: 44,
    paddingHorizontal: space.lg,
  },
});
