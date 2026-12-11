import * as DocumentPicker from 'expo-document-picker';
import { File } from 'expo-file-system';
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Copy,
  ListChecks,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react-native';
import { useState, type ReactNode } from 'react';
import { Alert, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ScreenShell } from '@/components/layout/screen-shell';
import { BackHeader } from '@/components/ui/back-header';
import { Button, TextField } from '@/components/ui/controls';
import { FadeInSection } from '@/components/ui/fade-in';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Badge, Card, ProgressBar } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { useLogActivity } from '@/hooks/use-history';
import { useTasksSync } from '@/hooks/use-tasks';
import {
  addEntry,
  countEntries,
  deleteEntry,
  duplicateEntry,
  renameEntry,
  toggleEntryChecked,
  type Priority,
  type Status,
  type SubtaskEntry,
  type Task,
} from '@/lib/task-tree';
import { parseFileAsTask, parseImport, type ImportFormat } from '@/lib/task-import';
import { colors, radius, space } from '@/theme/tokens';

const DEFAULT_CATEGORIES = [
  'General',
  'DSA',
  'System Design',
  'Core CS',
  'Project',
  'Revision',
  'Interview Prep',
];

const STATUS_LABEL: Record<Status, string> = {
  todo: 'Todo',
  'in-progress': 'In progress',
  done: 'Done',
};

const PRIORITY_LABEL: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  critical: 'Critical',
};

const PRIORITY_TONE = {
  low: 'neutral',
  medium: 'info',
  high: 'warning',
  critical: 'danger',
} as const;

const STATUS_TONE = { todo: 'neutral', 'in-progress': 'info', done: 'success' } as const;

const STATUS_OPTIONS = [
  { value: 'all', label: 'All status' },
  { value: 'todo', label: 'Todo' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
] as const;

const PRIORITY_OPTIONS = [
  { value: 'all', label: 'All priority' },
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'critical', label: 'Critical' },
] as const;

const IMPORT_OPTIONS = [
  { value: 'text', label: 'Text' },
  { value: 'csv', label: 'CSV' },
  { value: 'json', label: 'JSON' },
] as const;

const PRIORITY_PICK: readonly { value: Priority; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'critical', label: 'Critical' },
];

let idCounter = 0;

function nextId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

function cycleStatus(status: Status): Status {
  if (status === 'todo') return 'in-progress';
  if (status === 'in-progress') return 'done';
  return 'todo';
}

export default function TasksScreen() {
  const { tasks, updateTasks, loaded, syncing } = useTasksSync();
  const log = useLogActivity();

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<Status | 'all'>('all');
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all');

  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newPriority, setNewPriority] = useState<Priority>('medium');
  const [newCategory, setNewCategory] = useState('General');
  const [newDueDate, setNewDueDate] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [expandedEntries, setExpandedEntries] = useState<Set<string>>(new Set());
  const [newEntryTitle, setNewEntryTitle] = useState('');

  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState('');
  const [importFormat, setImportFormat] = useState<ImportFormat>('text');
  const [importError, setImportError] = useState('');

  const addTask = () => {
    const title = newTitle.trim();
    if (!title) return;
    const task: Task = {
      id: nextId('task'),
      title,
      description: newDescription.trim(),
      priority: newPriority,
      status: 'todo',
      category: newCategory,
      createdAt: new Date().toISOString().slice(0, 10),
      dueDate: newDueDate.trim(),
      entries: [],
    };
    updateTasks((prev) => [task, ...prev]);
    log.mutate(`Created task "${task.title}"`);
    setNewTitle('');
    setNewDescription('');
    setNewDueDate('');
    setShowAdd(false);
  };

  const patchTask = (id: string, patch: Partial<Task>) => {
    updateTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...patch } : task)));
  };

  const deleteTask = (task: Task) => {
    Alert.alert('Delete task', `Delete "${task.title}"? This cannot be undone.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          updateTasks((prev) => prev.filter((item) => item.id !== task.id));
          log.mutate(`Deleted task "${task.title}"`);
        },
      },
    ]);
  };

  const toggleStatus = (task: Task) => {
    const next = cycleStatus(task.status);
    patchTask(task.id, { status: next });
    const label = next === 'in-progress' ? 'started' : next === 'done' ? 'completed' : 'reset';
    log.mutate(`${label} task "${task.title}"`);
  };

  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  const saveEdit = () => {
    if (!editingId || !editTitle.trim()) return;
    patchTask(editingId, {
      title: editTitle.trim(),
      description: editDescription.trim(),
    });
    setEditingId(null);
  };

  const importParsed = (parsed: Task[]) => {
    if (parsed.length === 0) {
      setImportError('No tasks found. Check the format and try again.');
      return;
    }
    updateTasks((prev) => [...parsed, ...prev]);
    log.mutate(
      parsed.length === 1 ? `Imported task "${parsed[0].title}"` : `Imported ${parsed.length} tasks`,
    );
    setImportText('');
    setImportError('');
    setShowImport(false);
  };

  const importFromPaste = () => {
    if (!importText.trim()) {
      setImportError('Paste some content or pick a file first.');
      return;
    }
    importParsed(parseImport(importText, importFormat));
  };

  const importFromFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['text/csv', 'application/json', 'text/plain', 'text/markdown'],
        copyToCacheDirectory: true,
      });
      if (result.canceled) return;
      const asset = result.assets[0];
      const content = await new File(asset.uri).text();
      const ext = (asset.name.split('.').pop() ?? '').toLowerCase();
      const format: ImportFormat = ext === 'csv' ? 'csv' : ext === 'json' ? 'json' : 'text';
      importParsed(parseFileAsTask(asset.name, content, format));
    } catch {
      setImportError('Could not read that file.');
    }
  };

  const filtered = tasks.filter((task) => {
    if (
      search &&
      !task.title.toLowerCase().includes(search.toLowerCase()) &&
      !task.description.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    if (filterStatus !== 'all' && task.status !== filterStatus) return false;
    if (filterPriority !== 'all' && task.priority !== filterPriority) return false;
    return true;
  });

  const counts = {
    todo: tasks.filter((task) => task.status === 'todo').length,
    'in-progress': tasks.filter((task) => task.status === 'in-progress').length,
    done: tasks.filter((task) => task.status === 'done').length,
  };

  const toggleEntryExpanded = (id: string) => {
    setExpandedEntries((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <ScreenShell>
      <FadeInSection index={0}>
        <BackHeader
          overline="Plan"
          title="Tasks"
          right={syncing ? <Badge label="Syncing" tone="accent" /> : undefined}
        />
      </FadeInSection>

      <FadeInSection index={1}>
        <View style={styles.stats}>
          <StatCard label="Todo" value={counts.todo} icon={<Circle size={14} color={colors.textSecondary} />} />
          <StatCard
            label="In progress"
            value={counts['in-progress']}
            icon={<Circle size={14} color={colors.infoText} />}
          />
          <StatCard
            label="Done"
            value={counts.done}
            icon={<CheckCircle2 size={14} color={colors.successText} />}
          />
        </View>
      </FadeInSection>

      <FadeInSection index={2}>
        <View style={styles.actions}>
          <Button label="New task" icon={<Plus size={16} color={colors.onAccent} />} onPress={() => setShowAdd((prev) => !prev)} />
          <Button label="Import" variant="secondary" icon={<Upload size={15} color={colors.text} />} onPress={() => setShowImport((prev) => !prev)} />
        </View>
      </FadeInSection>

      {showAdd ? (
        <FadeInSection index={3}>
          <Card style={styles.form}>
            <TextField label="Title" value={newTitle} onChangeText={setNewTitle} placeholder="Task title" autoFocus />
            <TextField
              label="Description"
              value={newDescription}
              onChangeText={setNewDescription}
              placeholder="Optional"
            />
            <View style={styles.fieldBlock}>
              <AppText variant="label" color={colors.textSecondary}>
                Priority
              </AppText>
              <SegmentedControl options={PRIORITY_PICK} value={newPriority} onChange={setNewPriority} />
            </View>
            <View style={styles.fieldBlock}>
              <AppText variant="label" color={colors.textSecondary}>
                Category
              </AppText>
              <View style={styles.chips}>
                {DEFAULT_CATEGORIES.map((category) => {
                  const active = newCategory === category;
                  return (
                    <Pressable
                      key={category}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                      onPress={() => setNewCategory(category)}
                      style={[styles.chip, active && styles.chipActive]}
                    >
                      <AppText variant="caption" color={active ? colors.onAccent : colors.textSecondary}>
                        {category}
                      </AppText>
                    </Pressable>
                  );
                })}
              </View>
            </View>
            <TextField
              label="Due date"
              value={newDueDate}
              onChangeText={setNewDueDate}
              placeholder="YYYY-MM-DD"
              keyboardType="numbers-and-punctuation"
            />
            <Button label="Add task" onPress={addTask} disabled={!newTitle.trim()} />
          </Card>
        </FadeInSection>
      ) : null}

      {showImport ? (
        <FadeInSection index={3}>
          <Card style={styles.form}>
            <SegmentedControl options={IMPORT_OPTIONS} value={importFormat} onChange={setImportFormat} />
            <Button label="Pick a file" variant="secondary" icon={<Upload size={15} color={colors.text} />} onPress={importFromFile} />
            <TextField
              value={importText}
              onChangeText={setImportText}
              placeholder={
                importFormat === 'text'
                  ? '1.1 Spring Cloud OpenFeign\nTheory\n☐ Why do microservices...'
                  : importFormat === 'csv'
                    ? 'Chapter,Chapter Name,Section,Category,Checkpoint'
                    : '[{"title":"Chapter 11","entries":[...]}]'
              }
              multiline
              numberOfLines={8}
              style={styles.importInput}
            />
            <AppText variant="caption" color={colors.textTertiary}>
              {importFormat === 'text'
                ? 'Numbered lines become tasks, headings become sections, ☐ lines become items.'
                : importFormat === 'csv'
                  ? 'Detects title/group/item or Chapter/ChapterName/Section/Category/Checkpoint.'
                  : 'Array of {title, entries: [{title, entries: [...]}]}.'}
            </AppText>
            {importError ? (
              <AppText variant="caption" color={colors.dangerText} accessibilityLiveRegion="polite">
                {importError}
              </AppText>
            ) : null}
            <Button label="Import" onPress={importFromPaste} />
          </Card>
        </FadeInSection>
      ) : null}

      <FadeInSection index={4}>
        <View style={styles.filters}>
          <View style={styles.searchWrap}>
            <Search size={15} color={colors.textTertiary} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search tasks"
              placeholderTextColor={colors.textTertiary}
              style={styles.searchInput}
            />
          </View>
          <SegmentedControl options={STATUS_OPTIONS} value={filterStatus} onChange={setFilterStatus} />
          <SegmentedControl options={PRIORITY_OPTIONS} value={filterPriority} onChange={setFilterPriority} />
          {tasks.length > 0 ? (
            <AppText variant="caption" color={colors.textTertiary}>
              {filtered.length} / {tasks.length} tasks
            </AppText>
          ) : null}
        </View>
      </FadeInSection>

      <FadeInSection index={5}>
        <View style={styles.list}>
          {!loaded ? (
            <AppText variant="caption" color={colors.textTertiary}>
              Loading tasks…
            </AppText>
          ) : filtered.length === 0 ? (
            <View style={styles.empty}>
              <ListChecks size={36} color={colors.borderStrong} />
              <AppText variant="bodyStrong" color={colors.textSecondary}>
                {tasks.length === 0 ? 'No tasks yet. Create one.' : 'No tasks match your filters.'}
              </AppText>
            </View>
          ) : (
            filtered.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                editing={editingId === task.id}
                editTitle={editTitle}
                editDescription={editDescription}
                onChangeEditTitle={setEditTitle}
                onChangeEditDescription={setEditDescription}
                onStartEdit={() => startEdit(task)}
                onSaveEdit={saveEdit}
                onCancelEdit={() => setEditingId(null)}
                onCycleStatus={() => toggleStatus(task)}
                onDelete={() => deleteTask(task)}
                expanded={expandedId === task.id}
                onToggleExpand={() => setExpandedId((prev) => (prev === task.id ? null : task.id))}
                expandedEntries={expandedEntries}
                onToggleEntry={toggleEntryExpanded}
                onUpdateEntries={(fn) =>
                  updateTasks((prev) =>
                    prev.map((item) =>
                      item.id === task.id ? { ...item, entries: fn(item.entries) } : item,
                    ),
                  )
                }
                newEntryTitle={newEntryTitle}
                onChangeNewEntryTitle={setNewEntryTitle}
              />
            ))
          )}
        </View>
      </FadeInSection>
    </ScreenShell>
  );
}

function StatCard({ label, value, icon }: { label: string; value: number; icon: ReactNode }) {
  return (
    <Card style={styles.stat}>
      {icon}
      <AppText variant="title" tabular>
        {value}
      </AppText>
      <AppText variant="caption" color={colors.textTertiary}>
        {label}
      </AppText>
    </Card>
  );
}

function TaskCard({
  task,
  editing,
  editTitle,
  editDescription,
  onChangeEditTitle,
  onChangeEditDescription,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onCycleStatus,
  onDelete,
  expanded,
  onToggleExpand,
  expandedEntries,
  onToggleEntry,
  onUpdateEntries,
  newEntryTitle,
  onChangeNewEntryTitle,
}: {
  task: Task;
  editing: boolean;
  editTitle: string;
  editDescription: string;
  onChangeEditTitle: (value: string) => void;
  onChangeEditDescription: (value: string) => void;
  onStartEdit: () => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
  onCycleStatus: () => void;
  onDelete: () => void;
  expanded: boolean;
  onToggleExpand: () => void;
  expandedEntries: Set<string>;
  onToggleEntry: (id: string) => void;
  onUpdateEntries: (fn: (entries: SubtaskEntry[]) => SubtaskEntry[]) => void;
  newEntryTitle: string;
  onChangeNewEntryTitle: (value: string) => void;
}) {
  const { done, total } = countEntries(task.entries);
  const addRootEntry = () => {
    const title = newEntryTitle.trim();
    if (!title) return;
    onUpdateEntries((entries) => addEntry(entries, null, title));
    onChangeNewEntryTitle('');
  };

  return (
    <Card style={[styles.taskCard, task.status === 'done' && styles.taskDone]}>
      {editing ? (
        <View style={styles.form}>
          <TextField value={editTitle} onChangeText={onChangeEditTitle} autoFocus />
          <TextField
            value={editDescription}
            onChangeText={onChangeEditDescription}
            placeholder="Description"
          />
          <View style={styles.inlineActions}>
            <Button label="Save" icon={<Check size={15} color={colors.onAccent} />} onPress={onSaveEdit} />
            <Button label="Cancel" variant="secondary" onPress={onCancelEdit} />
          </View>
        </View>
      ) : (
        <>
          <View style={styles.taskTop}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Status: ${STATUS_LABEL[task.status]}. Tap to change.`}
              onPress={onCycleStatus}
              hitSlop={8}
              style={styles.statusButton}
            >
              {task.status === 'done' ? (
                <CheckCircle2 size={20} color={colors.successText} />
              ) : task.status === 'in-progress' ? (
                <Circle size={20} color={colors.infoText} />
              ) : (
                <Circle size={20} color={colors.borderControl} />
              )}
            </Pressable>
            <View style={styles.flex}>
              <AppText
                variant="bodyStrong"
                color={task.status === 'done' ? colors.textTertiary : colors.text}
                style={task.status === 'done' ? styles.strike : undefined}
              >
                {task.title}
              </AppText>
              {task.description ? (
                <AppText variant="caption" color={colors.textTertiary} numberOfLines={2}>
                  {task.description}
                </AppText>
              ) : null}
              <View style={styles.badges}>
                <Badge label={STATUS_LABEL[task.status]} tone={STATUS_TONE[task.status]} />
                <Badge label={PRIORITY_LABEL[task.priority]} tone={PRIORITY_TONE[task.priority]} />
                <Badge label={task.category} tone="purple" />
              </View>
              <View style={styles.metaRow}>
                {task.dueDate ? (
                  <View style={styles.metaItem}>
                    <Calendar size={11} color={colors.textTertiary} />
                    <AppText variant="caption" color={colors.textTertiary}>
                      {task.dueDate}
                    </AppText>
                  </View>
                ) : null}
                <AppText variant="caption" color={colors.textTertiary}>
                  Created {task.createdAt}
                </AppText>
              </View>
            </View>
            <View style={styles.taskIcons}>
              <Pressable accessibilityLabel={`Edit ${task.title}`} hitSlop={6} onPress={onStartEdit}>
                <Pencil size={15} color={colors.textSecondary} />
              </Pressable>
              <Pressable accessibilityLabel={`Delete ${task.title}`} hitSlop={6} onPress={onDelete}>
                <Trash2 size={15} color={colors.dangerText} />
              </Pressable>
            </View>
          </View>

          <View style={styles.subtasks}>
            {task.entries.length > 0 ? (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded }}
                onPress={onToggleExpand}
                style={styles.subtaskHeader}
              >
                {expanded ? (
                  <ChevronDown size={14} color={colors.textSecondary} />
                ) : (
                  <ChevronRight size={14} color={colors.textSecondary} />
                )}
                <AppText variant="caption" color={colors.textSecondary}>
                  Subtasks
                </AppText>
                <AppText variant="caption" color={colors.textTertiary}>
                  {done}/{total}
                </AppText>
                <View style={styles.flex}>
                  <ProgressBar value={total > 0 ? (done / total) * 100 : 0} color={colors.success} />
                </View>
              </Pressable>
            ) : null}

            {task.entries.length > 0 && expanded ? (
              <EntryRows
                entries={task.entries}
                depth={0}
                expandedEntries={expandedEntries}
                onToggleEntry={onToggleEntry}
                onUpdate={onUpdateEntries}
              />
            ) : null}

            <View style={styles.addEntryRow}>
              <TextInput
                value={newEntryTitle}
                onChangeText={onChangeNewEntryTitle}
                onSubmitEditing={addRootEntry}
                placeholder="+ Add subtask"
                placeholderTextColor={colors.textTertiary}
                returnKeyType="done"
                style={styles.addEntryInput}
              />
            </View>
          </View>
        </>
      )}
    </Card>
  );
}

function EntryRows({
  entries,
  depth,
  expandedEntries,
  onToggleEntry,
  onUpdate,
}: {
  entries: SubtaskEntry[];
  depth: number;
  expandedEntries: Set<string>;
  onToggleEntry: (id: string) => void;
  onUpdate: (fn: (entries: SubtaskEntry[]) => SubtaskEntry[]) => void;
}) {
  return (
    <View>
      {entries.map((entry) => {
        const expanded = expandedEntries.has(entry.id);
        const isLeaf = entry.entries.length === 0;
        const counts = countEntries([entry]);
        return (
          <View key={entry.id}>
            <View style={[styles.entryRow, { paddingLeft: depth * 12 }]}>
              {isLeaf ? (
                <View style={styles.entryIconSpacer} />
              ) : (
                <Pressable accessibilityLabel="Expand subtask" hitSlop={4} onPress={() => onToggleEntry(entry.id)}>
                  {expanded ? (
                    <ChevronDown size={12} color={colors.textTertiary} />
                  ) : (
                    <ChevronRight size={12} color={colors.textTertiary} />
                  )}
                </Pressable>
              )}
              <Pressable
                accessibilityRole="checkbox"
                accessibilityState={{ checked: entry.checked }}
                accessibilityLabel={entry.title}
                hitSlop={4}
                onPress={() => onUpdate((current) => toggleEntryChecked(current, entry.id))}
              >
                {entry.checked ? (
                  <CheckCircle2 size={14} color={colors.successText} />
                ) : (
                  <Circle size={14} color={colors.borderControl} />
                )}
              </Pressable>
              <TextInput
                value={entry.title}
                onChangeText={(value) => onUpdate((current) => renameEntry(current, entry.id, value))}
                style={[
                  styles.entryInput,
                  entry.checked && isLeaf && styles.entryInputDone,
                ]}
              />
              {!isLeaf && counts.total > 0 ? (
                <AppText variant="caption" color={colors.textTertiary}>
                  {counts.done}/{counts.total}
                </AppText>
              ) : null}
              <Pressable
                accessibilityLabel="Duplicate subtask"
                hitSlop={4}
                onPress={() => onUpdate((current) => duplicateEntry(current, entry.id))}
              >
                <Copy size={12} color={colors.textTertiary} />
              </Pressable>
              <Pressable
                accessibilityLabel="Delete subtask"
                hitSlop={4}
                onPress={() => onUpdate((current) => deleteEntry(current, entry.id))}
              >
                <X size={12} color={colors.textTertiary} />
              </Pressable>
            </View>
            {!isLeaf && expanded ? (
              <EntryRows
                entries={entry.entries}
                depth={depth + 1}
                expandedEntries={expandedEntries}
                onToggleEntry={onToggleEntry}
                onUpdate={onUpdate}
              />
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  stats: { flexDirection: 'row', gap: space.sm },
  stat: { flex: 1, gap: 2, alignItems: 'flex-start', padding: space.md },
  actions: { flexDirection: 'row', gap: space.sm },
  form: { gap: space.md },
  fieldBlock: { gap: 6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: {
    paddingHorizontal: space.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.raised,
  },
  chipActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  importInput: { minHeight: 140, textAlignVertical: 'top', paddingTop: space.sm },
  filters: { gap: space.md },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    minHeight: 44,
    paddingHorizontal: space.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.raised,
  },
  searchInput: { flex: 1, color: colors.text, fontSize: 15, paddingVertical: 0 },
  list: { gap: space.md },
  empty: { alignItems: 'center', gap: space.sm, paddingVertical: space.xxxl },
  taskCard: { gap: space.md },
  taskDone: { opacity: 0.65 },
  taskTop: { flexDirection: 'row', alignItems: 'flex-start', gap: space.md },
  statusButton: { paddingTop: 2 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 6 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md, marginTop: 6 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  taskIcons: { flexDirection: 'row', gap: space.md, paddingTop: 2 },
  strike: { textDecorationLine: 'line-through' },
  subtasks: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: space.sm, gap: space.sm },
  subtaskHeader: { flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: 32 },
  addEntryRow: { marginTop: space.xs },
  addEntryInput: {
    minHeight: 34,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderStrong,
    color: colors.text,
    fontSize: 13,
    paddingVertical: 4,
  },
  entryRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: 30 },
  entryIconSpacer: { width: 12 },
  entryInput: { flex: 1, color: colors.textSecondary, fontSize: 14, paddingVertical: 4 },
  entryInputDone: { textDecorationLine: 'line-through', color: colors.textTertiary },
  inlineActions: { flexDirection: 'row', gap: space.sm },
});
