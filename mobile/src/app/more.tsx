import type { Href } from 'expo-router';
import { useRouter } from 'expo-router';
import {
  BarChart3,
  BookOpen,
  CalendarRange,
  ChevronRight,
  FolderKanban,
  History,
  Layers,
  ListChecks,
  LogIn,
  LogOut,
  Timer,
  type LucideIcon,
} from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/layout/screen-shell';
import { FadeInSection } from '@/components/ui/fade-in';
import { ScreenHeader } from '@/components/ui/screen-header';
import { ListRow, SectionHeader } from '@/components/ui/section';
import { Card } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { useLogout, useSession } from '@/hooks/use-session';
import { colors, space } from '@/theme/tokens';

type Link = { title: string; meta: string; href: Href; icon: LucideIcon };

const GROUPS: { title: string; links: Link[] }[] = [
  {
    title: 'Insights',
    links: [
      { title: 'Analytics', meta: 'Progress, streaks, activity', href: '/analytics', icon: BarChart3 },
      { title: 'History', meta: 'Recent activity', href: '/history', icon: History },
    ],
  },
  {
    title: 'Plan',
    links: [
      { title: 'Weekly review', meta: 'This week’s sessions', href: '/weekly', icon: CalendarRange },
      { title: 'Focus timer', meta: 'Pomodoro timer', href: '/focus', icon: Timer },
    ],
  },
  {
    title: 'Work',
    links: [
      { title: 'Projects', meta: 'Builds and features', href: '/projects', icon: FolderKanban },
      { title: 'Docs', meta: 'Files, PDFs, and notes', href: '/docs', icon: BookOpen },
      { title: 'Tasks', meta: 'Todo list and subtasks', href: '/tasks', icon: ListChecks },
    ],
  },
  {
    title: 'Practice',
    links: [
      { title: 'Patterns', meta: 'DSA patterns and company sets', href: '/patterns', icon: Layers },
    ],
  },
];

export default function MoreScreen() {
  const router = useRouter();
  const { data: session } = useSession();
  const logout = useLogout();

  return (
    <ScreenShell>
      <FadeInSection index={0}>
        <ScreenHeader overline="Everything else" title="More" />
      </FadeInSection>

      <FadeInSection index={1}>
        <Card style={styles.account}>
          <AppText variant="overline" color={colors.textTertiary} uppercase>
            Account
          </AppText>
          {session ? (
            <>
              <AppText variant="body" numberOfLines={1}>
                {session.email}
              </AppText>
              <Pressable
                accessibilityRole="button"
                onPress={() => logout.mutate()}
                style={styles.action}
              >
                <LogOut size={16} color={colors.dangerText} strokeWidth={1.75} />
                <AppText variant="body" color={colors.dangerText}>
                  Sign out
                </AppText>
              </Pressable>
            </>
          ) : (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/login')}
              style={styles.action}
            >
              <LogIn size={16} color={colors.accentText} strokeWidth={1.75} />
              <AppText variant="body" color={colors.accentText}>
                Sign in to sync
              </AppText>
            </Pressable>
          )}
        </Card>
      </FadeInSection>

      {GROUPS.map((group, groupIndex) => (
        <FadeInSection key={group.title} index={groupIndex + 2}>
          <View style={styles.section}>
            <SectionHeader title={group.title} />
            <Card style={styles.listCard}>
              {group.links.map(({ title, meta, href, icon: Icon }) => (
                <ListRow
                  key={title}
                  leading={<Icon size={18} color={colors.textSecondary} strokeWidth={1.75} />}
                  title={title}
                  meta={meta}
                  onPress={() => router.push(href)}
                  trailing={<ChevronRight size={16} color={colors.textTertiary} strokeWidth={1.75} />}
                />
              ))}
            </Card>
          </View>
        </FadeInSection>
      ))}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  account: { gap: space.sm },
  action: { flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: 44 },
  section: { gap: space.md },
  listCard: { paddingVertical: space.sm, gap: 2 },
});
