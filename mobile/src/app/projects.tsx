import { File, Paths } from 'expo-file-system';
import {
  CheckCircle2,
  ExternalLink,
  FolderOpen,
  Layers,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react-native';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ScreenShell } from '@/components/layout/screen-shell';
import { ProjectDetailModal } from '@/components/projects/project-detail';
import { ProjectFormModal } from '@/components/projects/project-form';
import { BackHeader } from '@/components/ui/back-header';
import { Button } from '@/components/ui/controls';
import { FadeInSection } from '@/components/ui/fade-in';
import { SkeletonRows } from '@/components/ui/skeleton';
import { Badge, Card, ProgressBar } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import {
  PROJECT_STATUSES,
  PROJECT_STATUS_LABEL,
  PROJECT_STATUS_TONE,
  projectProgress,
  useProjectsSync,
  type Project,
  type ProjectDoc,
  type ProjectStatus,
} from '@/hooks/use-projects';
import { colors, radius, space } from '@/theme/tokens';

export default function ProjectsScreen() {
  const { projects, loading, createProject, updateProject, deleteProject } = useProjectsSync();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'ALL'>('ALL');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [detailId, setDetailId] = useState<string | null>(null);

  const detail = projects.find((project) => project.id === detailId) ?? null;

  const filtered = projects.filter((project) => {
    if (statusFilter !== 'ALL' && project.status !== statusFilter) return false;
    if (!search.trim()) return true;
    const query = search.toLowerCase();
    return (
      project.name.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query)
    );
  });

  const stats = [
    { label: 'Total', value: projects.length, icon: <FolderOpen size={15} color={colors.infoText} /> },
    {
      label: 'In progress',
      value: projects.filter((project) => project.status === 'IN_PROGRESS').length,
      icon: <Sparkles size={15} color={colors.warningText} />,
    },
    {
      label: 'Completed',
      value: projects.filter((project) => project.status === 'COMPLETED').length,
      icon: <CheckCircle2 size={15} color={colors.successText} />,
    },
    {
      label: 'Concepts',
      value: projects.reduce((sum, project) => sum + project.linkedConcepts, 0),
      icon: <Layers size={15} color={colors.purpleText} />,
    },
  ];

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (project: Project) => {
    setEditing(project);
    setFormOpen(true);
  };

  const submitForm = (project: Project) => {
    if (editing) void updateProject(project);
    else void createProject(project);
    setFormOpen(false);
  };

  const confirmDelete = (project: Project) => {
    Alert.alert('Delete project', `Delete "${project.name}"? This cannot be undone.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => void deleteProject(project.id),
      },
    ]);
  };

  const openDoc = async (doc: ProjectDoc) => {
    try {
      const comma = doc.url.indexOf(',');
      const base64 = comma >= 0 ? doc.url.slice(comma + 1) : '';
      if (!base64) throw new Error('empty document');
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
      const safeName = doc.name.replace(/[^\w.\-]+/g, '_') || 'document';
      const file = new File(Paths.cache, safeName);
      file.write(bytes);
      await file.preview();
    } catch {
      Alert.alert(
        'Could not open document',
        'The saved document could not be previewed on this device.',
      );
    }
  };

  return (
    <ScreenShell>
      <FadeInSection index={0}>
        <BackHeader
          overline="Ship"
          title="Projects"
          right={
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Add project"
              onPress={openCreate}
              style={styles.addButton}
            >
              <Plus size={16} color={colors.onAccent} />
            </Pressable>
          }
        />
      </FadeInSection>

      <FadeInSection index={1}>
        <View style={styles.stats}>
          {stats.map((stat) => (
            <Card key={stat.label} style={styles.stat}>
              {stat.icon}
              <AppText variant="title" tabular>
                {stat.value}
              </AppText>
              <AppText variant="caption" color={colors.textTertiary}>
                {stat.label}
              </AppText>
            </Card>
          ))}
        </View>
      </FadeInSection>

      <FadeInSection index={2}>
        <View style={styles.filters}>
          <View style={styles.searchWrap}>
            <Search size={15} color={colors.textTertiary} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search projects"
              placeholderTextColor={colors.textTertiary}
              style={styles.searchInput}
            />
          </View>
          <View style={styles.chips}>
            <FilterChip
              label="All"
              active={statusFilter === 'ALL'}
              onPress={() => setStatusFilter('ALL')}
            />
            {PROJECT_STATUSES.map((status) => (
              <FilterChip
                key={status}
                label={PROJECT_STATUS_LABEL[status]}
                active={statusFilter === status}
                onPress={() => setStatusFilter(status)}
              />
            ))}
          </View>
        </View>
      </FadeInSection>

      <FadeInSection index={3}>
        <View style={styles.list}>
          {loading ? (
            <SkeletonRows count={3} />
          ) : filtered.length === 0 ? (
            <View style={styles.empty}>
              <FolderOpen size={36} color={colors.borderStrong} />
              <AppText variant="bodyStrong" color={colors.textSecondary}>
                {projects.length === 0 ? 'No projects yet.' : 'No projects match your filters.'}
              </AppText>
              {projects.length === 0 ? (
                <Button label="Add your first" onPress={openCreate} />
              ) : (
                <Button
                  label="Clear filters"
                  variant="secondary"
                  onPress={() => {
                    setSearch('');
                    setStatusFilter('ALL');
                  }}
                />
              )}
            </View>
          ) : (
            filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={() => setDetailId(project.id)}
                onEdit={() => openEdit(project)}
                onDelete={() => confirmDelete(project)}
              />
            ))
          )}
        </View>
      </FadeInSection>

      <ProjectFormModal
        visible={formOpen}
        initial={editing}
        onClose={() => setFormOpen(false)}
        onSubmit={submitForm}
      />
      <ProjectDetailModal
        project={detail}
        onClose={() => setDetailId(null)}
        onOpenDoc={openDoc}
      />
    </ScreenShell>
  );
}

function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[styles.chip, active && styles.chipActive]}
    >
      <AppText variant="caption" color={active ? colors.onAccent : colors.textSecondary}>
        {label}
      </AppText>
    </Pressable>
  );
}

function ProjectCard({
  project,
  onOpen,
  onEdit,
  onDelete,
}: {
  project: Project;
  onOpen: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const done = project.features.filter((feature) => feature.done).length;
  const progress = projectProgress(project);

  return (
    <Card style={styles.projectCard}>
      <Pressable accessibilityRole="button" onPress={onOpen} style={styles.projectBody}>
        <View style={styles.projectHeader}>
          <View style={styles.flex}>
            <AppText variant="bodyStrong" numberOfLines={1}>
              {project.name}
            </AppText>
            {project.description ? (
              <AppText variant="caption" color={colors.textTertiary} numberOfLines={2}>
                {project.description}
              </AppText>
            ) : null}
          </View>
          <Badge
            label={PROJECT_STATUS_LABEL[project.status]}
            tone={PROJECT_STATUS_TONE[project.status]}
          />
        </View>

        {project.technologies.length > 0 ? (
          <View style={styles.techRow}>
            {project.technologies.slice(0, 5).map((tech) => (
              <View key={tech} style={styles.techChip}>
                <AppText variant="caption" color={colors.textSecondary}>
                  {tech}
                </AppText>
              </View>
            ))}
          </View>
        ) : null}

        {project.features.length > 0 ? (
          <>
            {project.features.slice(0, 3).map((feature) => (
              <View key={feature.name} style={styles.featureRow}>
                <View
                  style={[styles.dot, { backgroundColor: feature.done ? colors.success : colors.borderStrong }]}
                />
                <AppText
                  variant="caption"
                  color={feature.done ? colors.textSecondary : colors.textTertiary}
                  numberOfLines={1}
                  style={styles.flex}
                >
                  {feature.name}
                </AppText>
              </View>
            ))}
            {project.features.length > 3 ? (
              <AppText variant="caption" color={colors.textTertiary}>
                +{project.features.length - 3} more
              </AppText>
            ) : null}
            <View style={styles.progressBlock}>
              <View style={styles.rowBetween}>
                <AppText variant="caption" color={colors.textTertiary}>
                  {done}/{project.features.length} features
                </AppText>
                <AppText variant="caption" color={colors.textTertiary}>
                  {progress}%
                </AppText>
              </View>
              <ProgressBar value={progress} color={colors.success} />
            </View>
          </>
        ) : null}

        <View style={styles.footer}>
          <Layers size={12} color={colors.textTertiary} />
          <AppText variant="caption" color={colors.textTertiary}>
            {project.linkedConcepts} linked concepts
          </AppText>
          <View style={styles.flex} />
          <AppText variant="caption" color={colors.accentText}>
            Details
          </AppText>
          <ExternalLink size={12} color={colors.accentText} />
        </View>
      </Pressable>

      <View style={styles.cardActions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Edit ${project.name}`}
          hitSlop={8}
          onPress={onEdit}
          style={styles.iconButton}
        >
          <Pencil size={15} color={colors.textSecondary} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Delete ${project.name}`}
          hitSlop={8}
          onPress={onDelete}
          style={styles.iconButton}
        >
          <Trash2 size={15} color={colors.dangerText} />
        </Pressable>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  stat: { width: '48%', gap: 2, padding: space.md },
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
  list: { gap: space.md },
  empty: { alignItems: 'center', gap: space.md, paddingVertical: space.xxxl },
  projectCard: { padding: space.md, gap: space.sm },
  projectBody: { gap: space.sm },
  projectHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: space.md },
  techRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  techChip: {
    paddingHorizontal: space.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
    backgroundColor: colors.raised,
    borderWidth: 1,
    borderColor: colors.border,
  },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  dot: { width: 6, height: 6, borderRadius: radius.full },
  progressBlock: { gap: 4, marginTop: space.xs },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: space.sm,
    marginTop: space.xs,
  },
  cardActions: { flexDirection: 'row', gap: space.sm, justifyContent: 'flex-end' },
  iconButton: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.raised,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
