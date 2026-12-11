import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ScreenHeader } from '@/components/ui/screen-header';
import { colors, radius, space } from '@/theme/tokens';

export function BackHeader({
  overline,
  title,
  right,
}: {
  overline: string;
  title: string;
  right?: ReactNode;
}) {
  const router = useRouter();

  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => router.back()}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel="Back"
        style={styles.back}
      >
        <ArrowLeft size={16} color={colors.text} />
      </Pressable>
      <View style={styles.header}>
        <ScreenHeader overline={overline} title={title} right={right} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  back: {
    width: 34,
    height: 34,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: { flex: 1 },
});
