import { CalendarDays, LayoutDashboard, Map, Menu, RefreshCw } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/text';
import { colors, layout, radius, space } from '@/theme/tokens';

export type DockTab = 'home' | 'daily' | 'roadmaps' | 'revision' | 'more';

const TABS: { key: DockTab; label: string; icon: LucideIcon }[] = [
  { key: 'home', label: 'Home', icon: LayoutDashboard },
  { key: 'daily', label: 'Daily', icon: CalendarDays },
  { key: 'roadmaps', label: 'Roadmaps', icon: Map },
  { key: 'revision', label: 'Revision', icon: RefreshCw },
  { key: 'more', label: 'More', icon: Menu },
];

export function Dock({
  active,
  onSelect,
}: {
  active: DockTab;
  onSelect?: (tab: DockTab) => void;
}) {
  return (
    <View style={styles.dock}>
      {TABS.map(({ key, label, icon: Icon }) => {
        const isActive = key === active;
        const color = isActive ? colors.accentText : colors.textTertiary;
        return (
          <Pressable
            key={key}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={label}
            onPress={() => onSelect?.(key)}
            style={styles.item}
          >
            <Icon size={22} color={color} strokeWidth={1.75} />
            <AppText variant="overline" color={color} uppercase>
              {label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  dock: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: layout.dockHeight,
    paddingHorizontal: space.xl,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  item: {
    minWidth: 56,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xs,
    borderRadius: radius.md,
  },
});
