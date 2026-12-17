import { Redirect, usePathname } from 'expo-router';
import { useNavigation } from 'expo-router';
import React, { useLayoutEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SCREENS } from './screens';
import { useSession } from './session';

// One placeholder per required screen. Applies guest gating from the registry: signed-in-only screens send guests to Login.
export default function ScreenPlaceholder({ n, children }: { n: number; children?: React.ReactNode }) {
  const entry = SCREENS.find((s) => s.n === n);
  const { ready, session } = useSession();
  const pathname = usePathname();
  const navigation = useNavigation();

  useLayoutEffect(() => {
    if (entry) navigation.setOptions({ title: `${entry.n} ${entry.title}` });
  }, [navigation, entry]);

  if (!entry) return <Text>Unknown screen {n}</Text>;
  if (!ready) return <View style={styles.center}><Text>Loading...</Text></View>;
  if (entry.access === 'auth' && !session) {
    return <Redirect href={{ pathname: '/login', params: { returnTo: pathname } }} />;
  }

  return (
    <ScrollView contentContainerStyle={styles.wrap}>
      <Text style={styles.badge}>PLACEHOLDER (Phase 2)</Text>
      <Text style={styles.h1}>{entry.n}. {entry.title}</Text>
      <Row label="Required functionality" value={entry.functionality} />
      <Row label="Backend" value={entry.backend} />
      <Row label="Access" value={entry.access === 'public' ? 'Guests allowed' : 'Signed-in users only'} />
      <Row label="Built in phase" value={String(entry.phase)} />
      <Row label="Signed in as" value={session ? session.username : 'guest'} />
      {children}
    </ScrollView>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

export const styles = StyleSheet.create({
  wrap: { padding: 20, gap: 12 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  badge: { alignSelf: 'flex-start', backgroundColor: '#fde68a', color: '#78350f', fontWeight: '700', fontSize: 11, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  h1: { fontSize: 24, fontWeight: '700', color: '#1f2933' },
  row: { borderWidth: 1, borderColor: '#cbd2d9', borderRadius: 8, padding: 10 },
  label: { fontSize: 11, color: '#52606d', fontWeight: '700', textTransform: 'uppercase' },
  value: { fontSize: 15, color: '#1f2933', marginTop: 2 },
});
