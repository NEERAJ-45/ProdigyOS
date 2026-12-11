import * as DocumentPicker from 'expo-document-picker';
import { File } from 'expo-file-system';
import { useMemo, useState, type ReactNode } from 'react';
import { Alert, Modal, Pressable, StyleSheet, View } from 'react-native';
import { ChevronRight, Plus, Trash2, Upload } from 'lucide-react-native';

import { ScreenShell } from '@/components/layout/screen-shell';
import { ProblemList } from '@/components/patterns/problem-list';
import { BackHeader } from '@/components/ui/back-header';
import { Button, TextField } from '@/components/ui/controls';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Badge, Card } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import {
  useAddCustomRoadmap,
  useCustomRoadmaps,
  useDeleteCustomRoadmap,
  type CustomRoadmap,
} from '@/hooks/use-custom-roadmaps';
import { useCompletions } from '@/hooks/use-completions';
import { detectImportMode, parseBulkQuestions, type BulkQuestion } from '@/lib/bulk-import';
import {
  countSolved,
  patternSpec,
  questionsSpec,
  striverSpec,
  type ProblemItem,
} from '@/lib/patterns';
import {
  companyList,
  companyProblemItems,
  patternProblems,
  patternSummaries,
  striverDays,
  striverProblems,
} from '@/lib/patterns-data';
import { colors, radius, space } from '@/theme/tokens';

type Tab = 'patterns' | 'striver' | 'custom' | 'companies';

type Drill =
  | { kind: 'pattern'; key: string; name: string; description: string }
  | { kind: 'striver'; key: string; name: string }
  | { kind: 'company'; slug: string; name: string; tricks: string }
  | { kind: 'custom'; roadmap: CustomRoadmap };

const VIEWS = [
  { value: 'patterns', label: 'Patterns' },
  { value: 'striver', label: 'Striver Sheet' },
  { value: 'custom', label: 'Custom' },
  { value: 'companies', label: 'Companies' },
] as const;

const PLACEHOLDER: Record<Tab, string> = {
  patterns: 'Search patterns...',
  striver: 'Search topics...',
  custom: 'Search roadmaps...',
  companies: 'Search companies...',
};

export default function PatternsScreen() {
  const [view, setView] = useState<Tab>('patterns');
  const [drill, setDrill] = useState<Drill | null>(null);
  const [search, setSearch] = useState('');
  const [createOpen, setCreateOpen] = useState(false);

  const { data: rows } = useCompletions();
  const { data: customRoadmaps = [] } = useCustomRoadmaps();
  const deleteRoadmap = useDeleteCustomRoadmap();

  const doneSets = useMemo(() => {
    const map = new Map<string, Set<string>>();
    for (const row of rows ?? []) {
      const set = map.get(row.storagePrefix) ?? new Set<string>();
      set.add(row.itemId);
      map.set(row.storagePrefix, set);
    }
    return map;
  }, [rows]);

  const solvedIn = (prefix: string, problems: ProblemItem[]) =>
    countSolved(problems, doneSets.get(prefix) ?? new Set<string>());

  const q = search.trim().toLowerCase();

  if (drill) {
    const config =
      drill.kind === 'pattern'
        ? {
            title: drill.name,
            subtitle: drill.description,
            spec: patternSpec(drill.key),
            problems: patternProblems(drill.key),
            backLabel: 'All patterns',
          }
        : drill.kind === 'striver'
          ? {
              title: drill.name,
              subtitle: `Striver sheet · day ${
                striverDays.find((day) => day.key === drill.key)?.day ?? ''
              }`,
              spec: striverSpec(drill.key),
              problems: striverProblems(drill.key),
              backLabel: 'Striver sheet',
            }
          : drill.kind === 'company'
            ? {
                title: drill.name,
                subtitle: drill.tricks,
                spec: questionsSpec(`company-${drill.slug}`),
                problems: companyProblemItems,
                backLabel: 'Companies',
              }
            : {
                title: drill.roadmap.title,
                subtitle: drill.roadmap.description,
                spec: questionsSpec(drill.roadmap.storageKey),
                problems: drill.roadmap.questions,
                backLabel: 'Custom roadmaps',
              };

    return (
      <ScreenShell>
        <ProblemList
          title={config.title}
          subtitle={config.subtitle}
          spec={config.spec}
          problems={config.problems}
          backLabel={config.backLabel}
          onBack={() => setDrill(null)}
        />
      </ScreenShell>
    );
  }

  const confirmDelete = (roadmap: CustomRoadmap) => {
    Alert.alert('Delete roadmap?', roadmap.title, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteRoadmap.mutate(roadmap.slug),
      },
    ]);
  };

  const filteredPatterns = patternSummaries.filter(
    (pattern) =>
      !q ||
      pattern.name.toLowerCase().includes(q) ||
      pattern.description.toLowerCase().includes(q),
  );

  const filteredDays = striverDays.filter(
    (day) => !q || day.topic.toLowerCase().includes(q) || `day ${day.day}`.includes(q),
  );

  const filteredCompanies = companyList.filter(
    (company) =>
      !q ||
      company.name.toLowerCase().includes(q) ||
      company.tricks.toLowerCase().includes(q),
  );

  const filteredRoadmaps = customRoadmaps.filter(
    (roadmap) => !q || roadmap.title.toLowerCase().includes(q),
  );

  return (
    <ScreenShell>
      <BackHeader overline="Practice" title="DSA Patterns" />

      <SegmentedControl
        options={VIEWS}
        value={view}
        onChange={(next) => {
          setView(next);
          setSearch('');
        }}
      />

      <View style={view === 'custom' ? styles.customHead : undefined}>
        <TextField
          value={search}
          onChangeText={setSearch}
          placeholder={PLACEHOLDER[view]}
          autoCorrect={false}
          containerStyle={styles.search}
        />
        {view === 'custom' ? (
          <Button
            label="New roadmap"
            icon={<Plus size={14} color={colors.onAccent} />}
            onPress={() => setCreateOpen(true)}
          />
        ) : null}
      </View>

      {view === 'patterns' ? (
        <View style={styles.list}>
          {filteredPatterns.map((pattern) => {
            const solved = solvedIn(
              patternSpec(pattern.key).completed,
              patternProblems(pattern.key),
            );
            return (
              <ListItem
                key={pattern.key}
                title={pattern.name}
                meta={pattern.description || `${pattern.total} problems`}
                onPress={() =>
                  setDrill({
                    kind: 'pattern',
                    key: pattern.key,
                    name: pattern.name,
                    description: pattern.description,
                  })
                }
                footer={
                  <View style={styles.counts}>
                    <Count label="Easy" value={pattern.easy} tone="success" />
                    <Count label="Med" value={pattern.medium} tone="warning" />
                    <Count label="Hard" value={pattern.hard} tone="danger" />
                    <AppText variant="caption" color={colors.textSecondary} tabular>
                      {solved}/{pattern.total}
                    </AppText>
                  </View>
                }
              />
            );
          })}
          {filteredPatterns.length === 0 ? <Empty text="No patterns found." /> : null}
        </View>
      ) : null}

      {view === 'striver' ? (
        <View style={styles.list}>
          {filteredDays.map((day) => {
            const problems = striverProblems(day.key);
            const solved = solvedIn(striverSpec(day.key).completed, problems);
            return (
              <ListItem
                key={day.key}
                title={day.topic}
                meta={`Day ${day.day} · ${problems.length} problems`}
                onPress={() =>
                  setDrill({ kind: 'striver', key: day.key, name: day.topic })
                }
                footer={
                  <AppText variant="caption" color={colors.textSecondary} tabular>
                    {solved}/{problems.length} solved
                  </AppText>
                }
              />
            );
          })}
          {filteredDays.length === 0 ? <Empty text="No topics found." /> : null}
        </View>
      ) : null}

      {view === 'companies' ? (
        <View style={styles.list}>
          {filteredCompanies.map((company) => {
            const solved = solvedIn(
              questionsSpec(`company-${company.slug}`).completed,
              companyProblemItems,
            );
            return (
              <ListItem
                key={company.slug}
                title={company.name}
                meta={company.tricks}
                onPress={() =>
                  setDrill({
                    kind: 'company',
                    slug: company.slug,
                    name: company.name,
                    tricks: company.tricks,
                  })
                }
                footer={
                  <AppText variant="caption" color={colors.textSecondary} tabular>
                    {solved}/{companyProblemItems.length} solved
                  </AppText>
                }
              />
            );
          })}
          {filteredCompanies.length === 0 ? <Empty text="No companies found." /> : null}
        </View>
      ) : null}

      {view === 'custom' ? (
        <View style={styles.list}>
          {filteredRoadmaps.map((roadmap) => {
            const solved = solvedIn(
              questionsSpec(roadmap.storageKey).completed,
              roadmap.questions,
            );
            return (
              <View key={roadmap.slug} style={styles.customRow}>
                <ListItem
                  title={roadmap.title}
                  meta={roadmap.description || `${roadmap.questions.length} questions`}
                  onPress={() => setDrill({ kind: 'custom', roadmap })}
                  footer={
                    <AppText variant="caption" color={colors.textSecondary} tabular>
                      {solved}/{roadmap.questions.length} solved
                      {roadmap.hours ? ` · ${roadmap.hours}h` : ''}
                    </AppText>
                  }
                  style={styles.customListItem}
                />
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Delete ${roadmap.title}`}
                  hitSlop={8}
                  onPress={() => confirmDelete(roadmap)}
                  style={styles.deleteButton}
                >
                  <Trash2 size={16} color={colors.dangerText} />
                </Pressable>
              </View>
            );
          })}
          {filteredRoadmaps.length === 0 ? (
            <Empty text="No custom roadmaps yet. Create one with New roadmap." />
          ) : null}
        </View>
      ) : null}

      <CreateRoadmapModal visible={createOpen} onClose={() => setCreateOpen(false)} />
    </ScreenShell>
  );
}

function ListItem({
  title,
  meta,
  footer,
  onPress,
  style,
}: {
  title: string;
  meta?: string;
  footer?: ReactNode;
  onPress: () => void;
  style?: object;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.item, pressed && styles.pressed, style]}
    >
      <View style={styles.itemBody}>
        <AppText variant="bodyStrong" numberOfLines={1}>
          {title}
        </AppText>
        {meta ? (
          <AppText variant="caption" color={colors.textTertiary} numberOfLines={2}>
            {meta}
          </AppText>
        ) : null}
        {footer}
      </View>
      <ChevronRight size={16} color={colors.textTertiary} />
    </Pressable>
  );
}

function Count({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: 'success' | 'warning' | 'danger';
}) {
  return (
    <View style={styles.count}>
      <Badge label={label} tone={tone} />
      <AppText variant="caption" color={colors.textSecondary} tabular>
        {value}
      </AppText>
    </View>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <AppText variant="caption" color={colors.textTertiary} style={styles.empty}>
      {text}
    </AppText>
  );
}

function CreateRoadmapModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const addRoadmap = useAddCustomRoadmap();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [filename, setFilename] = useState('');
  const [rows, setRows] = useState<BulkQuestion[]>([]);
  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setTitle('');
    setDescription('');
    setContent('');
    setFilename('');
    setRows([]);
    setError(null);
  };

  const parse = (text: string, name: string) => {
    try {
      setRows(parseBulkQuestions(text, detectImportMode(name, text)));
      setError(null);
    } catch (err) {
      setRows([]);
      setError(err instanceof Error ? err.message : 'Could not parse the questions.');
    }
  };

  const pickFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['text/*', 'application/csv'],
        copyToCacheDirectory: true,
      });
      if (result.canceled) return;
      const asset = result.assets[0];
      const file = new File(asset.uri);
      const text = await file.text();
      const name = asset.name ?? 'imported.txt';
      setFilename(name);
      setContent(text);
      setTitle((prev) => prev || name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim());
      parse(text, name);
    } catch {
      setError('Could not read that file.');
    }
  };

  const submit = async () => {
    if (!rows.length || !title.trim()) return;
    try {
      await addRoadmap.mutateAsync({
        title: title.trim(),
        description:
          description.trim() ||
          `Imported ${rows.length} question${rows.length === 1 ? '' : 's'}`,
        questions: rows.map((row) => ({
          title: row.title,
          difficulty: row.difficulty,
          link: row.link || '',
        })),
      });
      reset();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create the roadmap.');
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Card style={styles.sheet}>
          <AppText variant="heading">New custom roadmap</AppText>
          <AppText variant="caption" color={colors.textSecondary}>
            Paste questions (one per line, e.g. “Two Sum - Easy”) or import a .txt/.csv file.
          </AppText>

          <TextField
            label="Title"
            value={title}
            onChangeText={setTitle}
            placeholder="e.g. My DSA Prep Sheet"
            autoCorrect={false}
          />
          <TextField
            label="Description (optional)"
            value={description}
            onChangeText={setDescription}
            placeholder="What this roadmap covers"
          />
          <TextField
            label="Questions"
            value={content}
            onChangeText={(text) => {
              setContent(text);
              if (text.trim()) parse(text, filename || 'pasted.txt');
            }}
            placeholder={'Two Sum - Easy\n3Sum - Medium\nTrapping Rain Water - Hard'}
            multiline
            textAlignVertical="top"
            style={styles.questionsInput}
          />

          <View style={styles.importRow}>
            <Button
              label="Import file"
              variant="secondary"
              icon={<Upload size={14} color={colors.text} />}
              onPress={pickFile}
            />
            {rows.length > 0 ? (
              <AppText variant="caption" color={colors.successText}>
                {rows.length} question{rows.length === 1 ? '' : 's'} ready
              </AppText>
            ) : filename ? (
              <AppText variant="caption" color={colors.textTertiary} numberOfLines={1}>
                {filename}
              </AppText>
            ) : null}
          </View>

          {error ? (
            <AppText variant="caption" color={colors.dangerText}>
              {error}
            </AppText>
          ) : null}

          <View style={styles.sheetActions}>
            <Button
              label="Cancel"
              variant="ghost"
              onPress={() => {
                reset();
                onClose();
              }}
            />
            <Button
              label="Create"
              onPress={submit}
              disabled={!rows.length || !title.trim() || addRoadmap.isPending}
            />
          </View>
        </Card>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  search: { flex: 1 },
  customHead: { flexDirection: 'row', alignItems: 'flex-end', gap: space.sm },
  list: { gap: space.sm },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  itemBody: { flex: 1, gap: space.xs },
  customRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  customListItem: { flex: 1 },
  deleteButton: {
    padding: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.dangerSubtle,
  },
  counts: { flexDirection: 'row', alignItems: 'center', gap: space.sm, flexWrap: 'wrap' },
  count: { flexDirection: 'row', alignItems: 'center', gap: space.xs },
  empty: { textAlign: 'center', marginTop: space.xl },
  pressed: { opacity: 0.72 },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    padding: space.lg,
  },
  sheet: { gap: space.md, maxHeight: '92%' },
  questionsInput: { minHeight: 120 },
  importRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  sheetActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: space.sm },
});
