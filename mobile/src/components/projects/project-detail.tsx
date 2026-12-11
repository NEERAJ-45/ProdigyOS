import { CheckCircle2, Circle, ExternalLink, FileText, X } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/text';
import { Badge, ProgressBar } from '@/components/ui/surface';
import {
  PROJECT_STATUS_LABEL,
  PROJECT_STATUS_TONE,
  projectProgress,
  type Project,
  type ProjectDoc,
} from '@/hooks/use-projects';
import { colors, layout, radius, space } from '@/theme/tokens';

export function ProjectDetailModal({
  project,
  onClose,
  onOpenDoc,
}: {
  project: Project | null;
  onClose: () => void;
  onOpenDoc: (doc: ProjectDoc) => void;
}) {
  if (!project) return null;
  const done = project.features.filter((feature) => feature.done).length;

  return (
    <Modal visible animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <AppText variant="title" numberOfLines={2}>
              {project.name}
            </AppText>
            <Badge label={PROJECT_STATUS_LABEL[project.status]} tone={PROJECT_STATUS_TONE[project.status]} />
          </View>
          <Pressable accessibilityLabel="Close" hitSlop={8} onPress={onClose}>
            <X size={20} color={colors.textSecondary} />
          </Pressable>
        </View>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {project.description ? (
            <AppText variant="body" color={colors.textSecondary}>
              {project.description}
            </AppText>
          ) : null}

          {project.features.length > 0 ? (
            <View style={styles.block}>
              <View style={styles.rowBetween}>
                <AppText variant="label" color={colors.textSecondary}>
                  Features
                </AppText>
                <AppText variant="caption" color={colors.textTertiary}>
                  {done}/{project.features.length}
                </AppText>
              </View>
              <ProgressBar value={projectProgress(project)} color={colors.success} />
              {project.features.map((feature) => (
                <View key={feature.name} style={styles.featureRow}>
                  {feature.done ? (
                    <CheckCircle2 size={14} color={colors.successText} />
                  ) : (
                    <Circle size={14} color={colors.borderControl} />
                  )}
                  <AppText
                    variant="caption"
                    color={feature.done ? colors.text : colors.textTertiary}
                    style={styles.flex}
                  >
                    {feature.name}
                  </AppText>
                </View>
              ))}
            </View>
          ) : null}

          {project.vision ? (
            <Section title="Vision">
              <AppText variant="body" color={colors.textSecondary}>
                {project.vision}
              </AppText>
            </Section>
          ) : null}

          {project.architecture ? (
            <Section title="Architecture">
              <AppText variant="body" color={colors.textSecondary}>
                {project.architecture}
              </AppText>
            </Section>
          ) : null}

          {project.architectureImage ? (
            <Image
              source={{ uri: project.architectureImage }}
              style={styles.image}
              resizeMode="contain"
            />
          ) : null}

          {project.docs && project.docs.length > 0 ? (
            <Section title="Documents">
              {project.docs.map((doc, index) => (
                <Pressable
                  key={`${doc.name}-${index}`}
                  accessibilityRole="button"
                  accessibilityLabel={`Open ${doc.name}`}
                  onPress={() => onOpenDoc(doc)}
                  style={styles.docRow}
                >
                  <FileText size={15} color={colors.textSecondary} />
                  <AppText variant="caption" numberOfLines={1} style={styles.flex}>
                    {doc.name}
                  </AppText>
                  <ExternalLink size={13} color={colors.textTertiary} />
                </Pressable>
              ))}
            </Section>
          ) : null}

          {project.lessons ? (
            <Section title="Lessons learned">
              <AppText variant="body" color={colors.textSecondary}>
                {project.lessons}
              </AppText>
            </Section>
          ) : null}

          {project.technologies.length > 0 ? (
            <Section title="Technologies">
              <View style={styles.chips}>
                {project.technologies.map((tech) => (
                  <View key={tech} style={styles.chip}>
                    <AppText variant="caption" color={colors.textSecondary}>
                      {tech}
                    </AppText>
                  </View>
                ))}
              </View>
            </Section>
          ) : null}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.block}>
      <AppText variant="label" color={colors.textSecondary}>
        {title}
      </AppText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.md,
    paddingHorizontal: layout.screenX,
    paddingVertical: space.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerText: { flex: 1, gap: space.sm },
  content: { padding: layout.screenX, gap: space.xl, paddingBottom: space.xxxl },
  block: { gap: space.sm },
  flex: { flex: 1 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  image: {
    width: '100%',
    height: 200,
    borderRadius: radius.md,
    backgroundColor: colors.sunken,
    borderWidth: 1,
    borderColor: colors.border,
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingVertical: space.sm,
    paddingHorizontal: space.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.raised,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: {
    paddingHorizontal: space.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    backgroundColor: colors.raised,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
