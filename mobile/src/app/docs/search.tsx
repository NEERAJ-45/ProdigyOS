import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { ArrowLeft, Search } from 'lucide-react-native';
import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DocRow } from '@/components/docs/doc-row';
import { AppText } from '@/components/ui/text';
import { apiGet } from '@/api/client';
import type { DocNode } from '@/hooks/use-docs';
import { colors, radius, space } from '@/theme/tokens';

type SearchResults = { folders: DocNode[]; files: DocNode[] };

export default function DocsSearchScreen() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const term = q.trim();
  const { data, isFetching } = useQuery<SearchResults>({
    queryKey: ['docs-search', term],
    queryFn: () =>
      apiGet<SearchResults>(
        `/api/db/docs?scope=all&q=${encodeURIComponent(term)}`,
      ),
    enabled: term.length > 0,
  });

  const results = [...(data?.folders ?? []), ...(data?.files ?? [])];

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
          <View style={styles.searchBox}>
            <Search size={16} color={colors.textTertiary} />
            <TextInput
              value={q}
              onChangeText={setQ}
              autoFocus
              placeholder="Search all docs"
              placeholderTextColor={colors.textTertiary}
              style={styles.input}
              returnKeyType="search"
            />
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {isFetching ? <ActivityIndicator color={colors.accentText} /> : null}
          {term && !isFetching && results.length === 0 ? (
            <View style={styles.empty}>
              <AppText variant="body" color={colors.textSecondary}>
                No matches for “{term}”
              </AppText>
            </View>
          ) : null}
          {results.map((doc) => (
            <DocRow key={doc.id} doc={doc} onPress={() => router.push(`/docs/${doc.id}`)} />
          ))}
          {!term ? (
            <View style={styles.empty}>
              <AppText variant="caption" color={colors.textTertiary}>
                Search by file or folder name across every folder.
              </AppText>
            </View>
          ) : null}
        </ScrollView>
      </SafeAreaView>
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
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    backgroundColor: colors.sunken,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    minHeight: 44,
  },
  input: { flex: 1, color: colors.text, fontSize: 16, paddingVertical: 0 },
  content: { paddingBottom: 120, gap: 2 },
  empty: { alignItems: 'center', paddingVertical: space.xxxl },
});
