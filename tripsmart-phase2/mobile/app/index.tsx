// Screen 1: Splash. Waits for the session to load, then goes to Onboarding on first run, else Home.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Redirect } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useSession } from '../src/session';

export const ONBOARDED_KEY = 'tripsmart.onboarded';

export default function Splash() {
  const { ready } = useSession();
  const [target, setTarget] = useState<string | null>(null);

  useEffect(() => {
    if (!ready) return;
    (async () => {
      let seen: string | null = null;
      try {
        seen = await AsyncStorage.getItem(ONBOARDED_KEY);
      } catch {}
      setTarget(seen ? '/home' : '/onboarding');
    })();
  }, [ready]);

  if (target) return <Redirect href={target as '/home'} />;
  return (
    <View style={s.c}>
      <Text style={s.t}>TripSmart</Text>
      <ActivityIndicator />
      <Text style={s.n}>Screen 1: Splash</Text>
    </View>
  );
}

const s = StyleSheet.create({
  c: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, backgroundColor: '#fff' },
  t: { fontSize: 32, fontWeight: '700', color: '#1f4e79' },
  n: { color: '#52606d' },
});
