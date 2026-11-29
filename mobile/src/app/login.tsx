import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, TextField } from '@/components/ui/controls';
import { AppText } from '@/components/ui/text';
import { useLogin } from '@/hooks/use-session';
import { colors, layout, space } from '@/theme/tokens';

export default function LoginScreen() {
  const router = useRouter();
  const login = useLogin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = () => {
    if (!email.trim() || !password) return;
    login.mutate(
      { email: email.trim(), password },
      { onSuccess: () => router.replace('/') },
    );
  };

  return (
    <SafeAreaView style={styles.root}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.body}
      >
        <View style={styles.header}>
          <AppText variant="overline" color={colors.accentText} uppercase>
            Samundar
          </AppText>
          <AppText variant="title">Sign in</AppText>
          <AppText variant="body" color={colors.textSecondary}>
            Use the same account as the web dashboard so progress stays in sync.
          </AppText>
        </View>

        <View style={styles.form}>
          <TextField
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            textContentType="emailAddress"
          />
          <TextField
            label="Password"
            placeholder="••••••••"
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
            disabled={login.isPending}
          />
          <Button label="Back" variant="ghost" onPress={() => router.back()} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  body: {
    flex: 1,
    paddingHorizontal: layout.screenX,
    paddingTop: space.xxxl,
    gap: space.xxl,
  },
  header: { gap: space.sm },
  form: { gap: space.lg },
});
