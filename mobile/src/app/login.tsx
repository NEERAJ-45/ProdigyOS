import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, TextField } from '@/components/ui/controls';
import { Card } from '@/components/ui/surface';
import { AppText } from '@/components/ui/text';
import { useLogin } from '@/hooks/use-session';
import { colors, layout, space } from '@/theme/tokens';

export default function LoginScreen() {
  const router = useRouter();
  const login = useLogin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = () => {
    if (!email.trim() || !password || login.isPending) return;
    login.mutate(
      { email: email.trim(), password },
      { onSuccess: () => router.replace('/') },
    );
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <AppText variant="overline" color={colors.accentText} uppercase>
              Samundar
            </AppText>
            <AppText variant="display">Sign in</AppText>
            <AppText variant="body" color={colors.textSecondary}>
              Same account as the web dashboard, so your progress stays in sync.
            </AppText>
          </View>

          <Card style={styles.form}>
            <TextField
              label="Email"
              placeholder="you@example.com"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect={false}
              keyboardType="email-address"
              textContentType="emailAddress"
              autoFocus
            />
            <TextField
              label="Password"
              placeholder="Your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoComplete="current-password"
              textContentType="password"
              onSubmitEditing={submit}
              returnKeyType="go"
            />

            {login.error ? (
              <AppText variant="caption" color={colors.dangerText}>
                {login.error.message}
              </AppText>
            ) : null}

            <Button
              label={login.isPending ? 'Signing in…' : 'Sign in'}
              onPress={submit}
              disabled={login.isPending || !email.trim() || !password}
            />
          </Card>

          <Button label="Back" variant="ghost" onPress={() => router.back()} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: layout.screenX,
    paddingVertical: space.xxxl,
    gap: space.xxl,
  },
  header: { gap: space.sm },
  form: { gap: space.lg },
});
