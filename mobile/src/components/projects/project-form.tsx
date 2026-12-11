import * as DocumentPicker from 'expo-document-picker';
import { File } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { FileText, ImagePlus, Plus, Trash2, X } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Checkbox, TextField } from '@/components/ui/controls';
import { AppText } from '@/components/ui/text';
import {
  PROJECT_STATUSES,
  PROJECT_STATUS_LABEL,
  projectProgress,
  type Project,
  type ProjectDoc,
  type ProjectFeature,
  type ProjectStatus,
} from '@/hooks/use-projects';
import { colors, layout, radius, space } from '@/theme/tokens';

const emptyFeature = (): ProjectFeature => ({ name: '', done: false });

export function ProjectFormModal({
  visible,
  initial,
  onClose,
  onSubmit,
}: {
  visible: boolean;
  initial: Project | null;
  onClose: () => void;
  onSubmit: (project: Project) => void;
}) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<ProjectStatus>('IDEA');
  const [techInput, setTechInput] = useState('');
  const [technologies, setTechnologies] = useState<string[]>([]);
  const [features, setFeatures] = useState<ProjectFeature[]>([emptyFeature()]);
  const [vision, setVision] = useState('');
  const [architecture, setArchitecture] = useState('');
  const [architectureImage, setArchitectureImage] = useState('');
  const [docs, setDocs] = useState<ProjectDoc[]>([]);
  const [lessons, setLessons] = useState('');
  const [linkedConcepts, setLinkedConcepts] = useState('0');

  useEffect(() => {
    if (!visible) return;
    setName(initial?.name ?? '');
    setDescription(initial?.description ?? '');
    setStatus(initial?.status ?? 'IDEA');
    setTechInput('');
    setTechnologies(initial?.technologies ?? []);
    setFeatures(initial?.features.length ? initial.features : [emptyFeature()]);
    setVision(initial?.vision ?? '');
    setArchitecture(initial?.architecture ?? '');
    setArchitectureImage(initial?.architectureImage ?? '');
    setDocs(initial?.docs ?? []);
    setLessons(initial?.lessons ?? '');
    setLinkedConcepts(String(initial?.linkedConcepts ?? 0));
  }, [visible, initial]);

  const addTech = () => {
    const value = techInput.trim();
    if (!value || technologies.includes(value)) return;
    setTechnologies((prev) => [...prev, value]);
    setTechInput('');
  };

  const updateFeature = (index: number, patch: Partial<ProjectFeature>) => {
    setFeatures((prev) => prev.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  };

  const pickImage = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) return;
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        base64: true,
        quality: 0.6,
      });
      if (result.canceled) return;
      const asset = result.assets[0];
      if (asset.base64) {
        setArchitectureImage(`data:${asset.mimeType ?? 'image/jpeg'};base64,${asset.base64}`);
      }
    } catch {
      // picker cancelled or unavailable
    }
  };

  const addDocs = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ copyToCacheDirectory: true });
      if (result.canceled) return;
      const next: ProjectDoc[] = [...docs];
      for (const asset of result.assets) {
        try {
          const base64 = await new File(asset.uri).base64();
          next.push({
            name: asset.name,
            url: `data:${asset.mimeType ?? 'application/octet-stream'};base64,${base64}`,
          });
        } catch {
          // skip unreadable file
        }
      }
      setDocs(next);
    } catch {
      // picker unavailable
    }
  };

  const submit = () => {
    if (!name.trim()) return;
    const cleanedFeatures = features.filter((feature) => feature.name.trim());
    const project: Project = {
      id: initial?.id ?? `p-${Date.now()}`,
      name: name.trim(),
      description: description.trim(),
      status,
      technologies,
      features: cleanedFeatures,
      linkedConcepts: Math.max(0, Number.parseInt(linkedConcepts, 10) || 0),
      vision: vision.trim(),
      architecture: architecture.trim(),
      architectureImage,
      docs,
      lessons: lessons.trim(),
    };
    project.progress = projectProgress(project);
    onSubmit(project);
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <AppText variant="title">{initial ? 'Edit project' : 'New project'}</AppText>
          <Pressable accessibilityLabel="Close" hitSlop={8} onPress={onClose}>
            <X size={20} color={colors.textSecondary} />
          </Pressable>
        </View>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TextField label="Name" value={name} onChangeText={setName} placeholder="Project name" autoFocus />

          <View style={styles.block}>
            <AppText variant="label" color={colors.textSecondary}>
              Status
            </AppText>
            <View style={styles.chips}>
              {PROJECT_STATUSES.map((value) => {
                const active = status === value;
                return (
                  <Pressable
                    key={value}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    onPress={() => setStatus(value)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <AppText variant="caption" color={active ? colors.onAccent : colors.textSecondary}>
                      {PROJECT_STATUS_LABEL[value]}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <TextField
            label="Description"
            value={description}
            onChangeText={setDescription}
            placeholder="Brief description"
            multiline
          />

          <View style={styles.block}>
            <AppText variant="label" color={colors.textSecondary}>
              Technologies
            </AppText>
            <View style={styles.inline}>
              <TextField
                value={techInput}
                onChangeText={setTechInput}
                onSubmitEditing={addTech}
                placeholder="Add tech"
                containerStyle={styles.flex}
                returnKeyType="done"
              />
              <Button label="Add" variant="secondary" onPress={addTech} />
            </View>
            <View style={styles.chips}>
              {technologies.map((tech) => (
                <View key={tech} style={styles.techChip}>
                  <AppText variant="caption" color={colors.textSecondary}>
                    {tech}
                  </AppText>
                  <Pressable
                    accessibilityLabel={`Remove ${tech}`}
                    hitSlop={6}
                    onPress={() => setTechnologies((prev) => prev.filter((item) => item !== tech))}
                  >
                    <X size={11} color={colors.textTertiary} />
                  </Pressable>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.block}>
            <View style={styles.rowBetween}>
              <AppText variant="label" color={colors.textSecondary}>
                Features
              </AppText>
              <Pressable
                accessibilityRole="button"
                onPress={() => setFeatures((prev) => [...prev, emptyFeature()])}
                style={styles.addInline}
              >
                <Plus size={13} color={colors.accentText} />
                <AppText variant="caption" color={colors.accentText}>
                  Add
                </AppText>
              </Pressable>
            </View>
            {features.map((feature, index) => (
              <View key={index} style={styles.featureRow}>
                <Checkbox
                  checked={feature.done}
                  label={feature.name || 'Feature'}
                  onPress={() => updateFeature(index, { done: !feature.done })}
                />
                <TextField
                  value={feature.name}
                  onChangeText={(value) => updateFeature(index, { name: value })}
                  placeholder="Feature name"
                  containerStyle={styles.flex}
                />
                <Pressable
                  accessibilityLabel="Remove feature"
                  hitSlop={6}
                  onPress={() => setFeatures((prev) => prev.filter((_, i) => i !== index))}
                >
                  <X size={14} color={colors.textTertiary} />
                </Pressable>
              </View>
            ))}
          </View>

          <TextField label="Vision" value={vision} onChangeText={setVision} multiline />
          <TextField label="Architecture" value={architecture} onChangeText={setArchitecture} multiline />

          <View style={styles.block}>
            <View style={styles.inline}>
              <Button
                label={architectureImage ? 'Change image' : 'Upload image'}
                variant="secondary"
                icon={<ImagePlus size={15} color={colors.text} />}
                onPress={pickImage}
              />
              {architectureImage ? (
                <Button
                  label="Remove"
                  variant="ghost"
                  onPress={() => setArchitectureImage('')}
                />
              ) : null}
            </View>
            {architectureImage ? (
              <Image source={{ uri: architectureImage }} style={styles.preview} resizeMode="contain" />
            ) : null}
          </View>

          <View style={styles.block}>
            <View style={styles.rowBetween}>
              <AppText variant="label" color={colors.textSecondary}>
                Documents
              </AppText>
              <Pressable accessibilityRole="button" onPress={addDocs} style={styles.addInline}>
                <FileText size={13} color={colors.accentText} />
                <AppText variant="caption" color={colors.accentText}>
                  Add
                </AppText>
              </Pressable>
            </View>
            {docs.map((doc, index) => (
              <View key={`${doc.name}-${index}`} style={styles.docRow}>
                <FileText size={14} color={colors.textSecondary} />
                <AppText variant="caption" numberOfLines={1} style={styles.flex}>
                  {doc.name}
                </AppText>
                <Pressable
                  accessibilityLabel={`Remove ${doc.name}`}
                  hitSlop={6}
                  onPress={() => setDocs((prev) => prev.filter((_, i) => i !== index))}
                >
                  <Trash2 size={13} color={colors.textTertiary} />
                </Pressable>
              </View>
            ))}
          </View>

          <TextField label="Lessons learned" value={lessons} onChangeText={setLessons} multiline />

          <TextField
            label="Linked concepts"
            value={linkedConcepts}
            onChangeText={setLinkedConcepts}
            keyboardType="number-pad"
          />
        </ScrollView>
        <View style={styles.footer}>
          <Button label="Cancel" variant="secondary" onPress={onClose} />
          <Button label={initial ? 'Save' : 'Create'} onPress={submit} disabled={!name.trim()} />
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: layout.screenX,
    paddingVertical: space.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  content: { padding: layout.screenX, gap: space.lg, paddingBottom: space.xxxl },
  block: { gap: space.sm },
  flex: { flex: 1 },
  inline: { flexDirection: 'row', alignItems: 'flex-end', gap: space.sm },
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
  techChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: space.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    backgroundColor: colors.raised,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  addInline: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 30 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  preview: {
    width: '100%',
    height: 180,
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
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: space.sm,
    paddingHorizontal: layout.screenX,
    paddingVertical: space.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
