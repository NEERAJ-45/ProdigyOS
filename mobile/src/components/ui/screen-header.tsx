import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/text';
import { colors, space } from '@/theme/tokens';

export function ScreenHeader({
  overline,
  title,
  right,
}: {
  overline: string;
  title: string;
  right?: ReactNode;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.titles}>
        <AppText variant="overline" color={colors.textTertiary} uppercase>
          {overline}
        </AppText>
        <AppText variant="title" accessibilityRole="header">
          {title}
        </AppText>
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
  },
  titles: { gap: 2, flexShrink: 1 },
});
