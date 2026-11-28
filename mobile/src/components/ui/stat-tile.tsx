import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/text';
import { colors, radius, space } from '@/theme/tokens';

export function StatTile({
  value,
  label,
  sub,
}: {
  value: string | number;
  label: string;
  sub?: string;
}) {
  return (
    <View style={styles.tile}>
      <AppText variant="overline" color={colors.textTertiary} uppercase numberOfLines={1}>
        {label}
      </AppText>
      <AppText variant="display" tabular>
        {value}
      </AppText>
      {sub ? (
        <AppText variant="caption" color={colors.textTertiary} numberOfLines={1}>
          {sub}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flexBasis: '47%',
    flexGrow: 1,
    gap: 6,
    padding: 14,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
