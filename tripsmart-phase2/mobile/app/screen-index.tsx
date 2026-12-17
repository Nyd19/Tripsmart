import { Link, Stack } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SCREENS } from '../src/screens';
import { useSession } from '../src/session';

// Dev tool: one link per required screen, to check that every route opens and that gating works.
export default function ScreenIndex() {
  const { session, signInStub, signOut } = useSession();
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 6 }}>
      <Stack.Screen options={{ title: 'Screen index' }} />
      <Text style={s.note}>Signed in as: {session ? session.username : 'guest'}</Text>
      <View style={{ flexDirection: 'row', gap: 16 }}>
        <Text style={s.act} onPress={() => signInStub('testuser')}>Sign in (stub)</Text>
        <Text style={s.act} onPress={() => signOut()}>Sign out</Text>
      </View>
      <Text style={s.note}>As a guest, rows marked "account" must redirect to Login. Signed in, every row must open.</Text>
      {SCREENS.map((e) => (
        <Link key={e.n} href={e.route as '/'} style={s.row}>
          {e.n}. {e.title} ({e.access === 'public' ? 'guest ok' : 'account'})
        </Link>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  note: { color: '#52606d', fontSize: 13 },
  act: { color: '#1f4e79', textDecorationLine: 'underline', fontSize: 15, paddingVertical: 6 },
  row: { color: '#1f2933', fontSize: 16, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#e4e7eb' },
});
