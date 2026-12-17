import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text } from 'react-native';
import ScreenPlaceholder from '../src/ScreenPlaceholder';
import { useSession } from '../src/session';

export default function Login() {
  const { returnTo } = useLocalSearchParams<{ returnTo?: string }>();
  const { signInStub } = useSession();
  const router = useRouter();
  return (
    <ScreenPlaceholder n={3}>
      <Text>Phase 2 stub: no real authentication yet. Phase 3 adds Parse login.</Text>
      <Pressable
        accessibilityRole="button"
        style={btn}
        onPress={async () => {
          await signInStub('testuser');
          router.replace((returnTo || '/home') as '/home');
        }}
      >
        <Text style={btnText}>Sign in as test user (stub)</Text>
      </Pressable>
      <Link href="/home" style={link}>Continue as guest</Link>
      <Link href="/register" style={link}>Create account</Link>
      <Link href="/forgot-password" style={link}>Forgot password</Link>
    </ScreenPlaceholder>
  );
}

const btn = { backgroundColor: '#1f4e79', padding: 14, borderRadius: 8, alignItems: 'center' as const };
const btnText = { color: '#fff', fontWeight: '700' as const };
const link = { color: '#1f4e79', textDecorationLine: 'underline' as const, paddingVertical: 6 };
