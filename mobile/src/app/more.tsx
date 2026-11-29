import { useRouter } from 'expo-router';
import { ChevronRight, LogIn, LogOut } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/layout/screen-shell';
import { FadeInSection } from '@/components/ui/fade-in';
import { ScreenHeader } from '@/components/ui/screen-header';
import { SectionHeader } from '@/components/ui/section';
import { Card } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { useLogout, useSession } from '@/hooks/use-session';
import { colors, space } from '@/theme/tokens';

const UPCOMING = [
  'Analytics',
  'Patterns',
  'Projects',
  'Tasks',
  'Focus timer',
  'Weekly review',
  'History',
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

      <FadeInSection index={2}>
        <View style={styles.section}>
          <SectionHeader title="Coming next" />
          <Card style={styles.listCard}>
            {UPCOMING.map((item) => (
              <View key={item} style={styles.row}>
                <AppText variant="body" color={colors.textSecondary}>
                  {item}
                </AppText>
                <ChevronRight size={16} color={colors.border} strokeWidth={1.75} />
              </View>
            ))}
          </Card>
        </View>
      </FadeInSection>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  account: { gap: space.sm },
  action: { flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: 44 },
  section: { gap: space.md },
  listCard: { paddingVertical: space.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
  },
});
