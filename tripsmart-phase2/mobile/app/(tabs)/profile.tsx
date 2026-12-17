import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text } from 'react-native';
import ScreenPlaceholder from '../../src/ScreenPlaceholder';
import { useSession } from '../../src/session';

export default function Profile() {
  const { signOut } = useSession();
  const router = useRouter();
  return (
    <ScreenPlaceholder n={29}>
      <Pressable
        accessibilityRole="button"
        style={{ borderWidth: 1.5, borderColor: '#1f4e79', padding: 14, borderRadius: 8, alignItems: 'center' }}
        onPress={async () => {
          await signOut();
          router.replace('/home');
        }}
      >
        <Text style={{ color: '#1f4e79', fontWeight: '700' }}>Sign out (stub)</Text>
      </Pressable>
    </ScreenPlaceholder>
  );
}
