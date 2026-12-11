import { createElement } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/text';
import type { DocNode } from '@/hooks/use-docs';
import { docIcon, formatDate, formatSize } from '@/lib/docs';
import { colors, radius, space } from '@/theme/tokens';

export function DocRow({
  doc,
  onPress,
  onLongPress,
  subtitle,
}: {
  doc: DocNode;
  onPress?: () => void;
  onLongPress?: () => void;
  subtitle?: string;
}) {
  const meta =
    subtitle ??
    (doc.kind === 'folder'
      ? 'Folder'
      : [doc.fileType?.toUpperCase(), formatSize(doc.size), formatDate(doc.updatedAt)]
          .filter(Boolean)
          .join(' · '));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={doc.title}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={350}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.icon}>
        {createElement(docIcon(doc), {
          size: 18,
          color: doc.kind === 'folder' ? colors.accentText : colors.textSecondary,
          strokeWidth: 1.75,
        })}
      </View>
      <View style={styles.text}>
        <AppText variant="body" numberOfLines={1}>
          {doc.title}
        </AppText>
        <AppText variant="caption" color={colors.textTertiary} numberOfLines={1}>
          {meta}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingVertical: space.sm + 2,
    paddingHorizontal: space.md,
    borderRadius: radius.md,
    minHeight: 56,
  },
  pressed: { backgroundColor: colors.raised },
  icon: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    backgroundColor: colors.raised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1, gap: 2 },
});
