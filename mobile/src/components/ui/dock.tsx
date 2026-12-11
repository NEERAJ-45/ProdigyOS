import { usePathname, useRouter, type Href } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { CalendarDays, Layers, LayoutDashboard, Map, Menu, RefreshCw } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/text';
import { colors, layout, radius, space } from '@/theme/tokens';

type Tab = { href: Href; label: string; icon: LucideIcon };

const TABS: Tab[] = [
  { href: '/', label: 'Home', icon: LayoutDashboard },
  { href: '/daily', label: 'Daily', icon: CalendarDays },
  { href: '/roadmaps', label: 'Roadmaps', icon: Map },
  { href: '/revision', label: 'Revision', icon: RefreshCw },
  { href: '/patterns', label: 'Patterns', icon: Layers },
  { href: '/more', label: 'More', icon: Menu },
];

export function Dock() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={styles.dock}>
      {TABS.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href;
        const color = isActive ? colors.accentText : colors.textTertiary;
        return (
          <Pressable
            key={label}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={label}
            onPress={() => {
              if (isActive) return;
              Haptics.selectionAsync();
              router.replace(href);
            }}
            style={[styles.item, isActive && styles.itemActive]}
          >
            <Icon size={22} color={color} strokeWidth={1.75} />
            <AppText variant="overline" color={color} uppercase numberOfLines={1} style={styles.label}>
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
    paddingHorizontal: space.lg,
    backgroundColor: colors.surface,
  },
  item: {
    flex: 1,
    minWidth: 0,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xs,
    borderRadius: radius.md,
  },
  itemActive: { backgroundColor: colors.accentSubtle },
  label: { fontSize: 10.5, letterSpacing: 0.1 },
});
