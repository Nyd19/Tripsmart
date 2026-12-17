// Phase 2 compatibility checks. Run these in Snack on the iPhone and record the results in the development log.
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { Stack } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CONFIG, isParseConfigured } from '../src/config';
import MapCheck from '../src/MapCheck';

type Result = { status: 'pass' | 'fail' | 'info'; text: string };

const errText = (e: unknown) => (e instanceof Error ? `${e.name}: ${e.message}` : String(e));

export default function Diagnostics() {
  const [results, setResults] = useState<Record<string, Result>>({});
  const [token, setToken] = useState<string | null>(null);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [lastNote, setLastNote] = useState('none yet');

  const put = useCallback((key: string, r: Result) => setResults((p) => ({ ...p, [key]: r })), []);
  const run = (key: string, fn: () => Promise<string>) => async () => {
    put(key, { status: 'info', text: 'running...' });
    try {
      put(key, { status: 'pass', text: await fn() });
    } catch (e) {
      put(key, { status: 'fail', text: errText(e) });
    }
  };

  // Environment is read once on open.
  useEffect(() => {
    put('env', {
      status: 'info',
      text: [
        `platform: ${Platform.OS} ${String(Platform.Version)}`,
        `executionEnvironment: ${String(Constants.executionEnvironment)}`,
        `appOwnership: ${String(Constants.appOwnership)}`,
        `expoVersion: ${String(Constants.expoVersion)}`,
        `sdk: ${String((Constants.expoConfig as { sdkVersion?: string } | null)?.sdkVersion ?? 'unknown')}`,
        `projectId: ${String(Constants.expoConfig?.extra?.eas?.projectId ?? (Constants as { easConfig?: { projectId?: string } }).easConfig?.projectId ?? 'none')}`,
      ].join('\n'),
    });
  }, [put]);

  // Notification listeners (remote delivery and taps).
  useEffect(() => {
    let subs: { remove: () => void }[] = [];
    try {
      const N = require('expo-notifications');
      subs = [
        N.addNotificationReceivedListener((n: { request: { content: { title?: string; body?: string } } }) =>
          setLastNote(`received: ${n.request.content.title} / ${n.request.content.body}`),
        ),
        N.addNotificationResponseReceivedListener((r: { notification: { request: { content: { data?: unknown } } } }) =>
          setLastNote(`tapped, data: ${JSON.stringify(r.notification.request.content.data)}`),
        ),
      ];
      N.setNotificationHandler({
        handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
      });
    } catch (e) {
      put('notif-listeners', { status: 'fail', text: errText(e) });
    }
    return () => subs.forEach((x) => x.remove());
  }, [put]);

  const storage = run('storage', async () => {
    const k = 'tripsmart.diag';
    const v = String(Date.now());
    await AsyncStorage.setItem(k, v);
    const back = await AsyncStorage.getItem(k);
    if (back !== v) throw new Error(`read back ${back}, expected ${v}`);
    return `wrote and read back ${v}. Close and reopen the app, then run again to confirm it also survives a restart: previous value was ${v}.`;
  });

  const permission = run('permission', async () => {
    const N = require('expo-notifications');
    const cur = await N.getPermissionsAsync();
    const res = cur.status === 'granted' ? cur : await N.requestPermissionsAsync();
    return `permission: ${res.status}`;
  });

  const localNote = run('local', async () => {
    const N = require('expo-notifications');
    await N.scheduleNotificationAsync({
      content: { title: 'TripSmart local test', body: 'Local notification after 5 seconds', data: { relatedType: 'trip', relatedId: 'demo' } },
      trigger: { type: 'timeInterval', seconds: 5 },
    });
    return 'scheduled for 5 seconds from now. Lock the phone or leave the app to see it.';
  });

  const getToken = run('token', async () => {
    const N = require('expo-notifications');
    const projectId = Constants.expoConfig?.extra?.eas?.projectId;
    const t = await N.getExpoPushTokenAsync(projectId ? { projectId } : undefined);
    setToken(t.data);
    return `token: ${t.data}`;
  });

  const sendPush = run('send', async () => {
    if (!token) throw new Error('get a push token first');
    const r = await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: token, title: 'TripSmart remote test', body: 'Sent through the Expo Push API', data: { relatedType: 'trip', relatedId: 'demo' } }),
    });
    const j = await r.json();
    const id = j?.data?.id ?? null;
    setTicketId(id);
    return `HTTP ${r.status}\n${JSON.stringify(j)}`;
  });

  const receipt = run('receipt', async () => {
    if (!ticketId) throw new Error('send a push first (needs a ticket id)');
    const r = await fetch('https://exp.host/--/api/v2/push/getReceipts', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: [ticketId] }),
    });
    return `HTTP ${r.status}\n${JSON.stringify(await r.json())}`;
  });

  const parseRest = run('parse-rest', async () => {
    if (!isParseConfigured()) throw new Error('Back4App ids are not set yet (src/config.ts). This check runs in Phase 3.');
    const r = await fetch(`${CONFIG.PARSE_SERVER_URL}/health`, { headers: { 'X-Parse-Application-Id': CONFIG.PARSE_APP_ID } });
    return `HTTP ${r.status} ${await r.text()}`;
  });

  const net = run('net', async () => {
    const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=38.72&longitude=-9.14&current=temperature_2m');
    const j = await r.json();
    return `HTTP ${r.status}, Lisbon now: ${j?.current?.temperature_2m} C at ${j?.current?.time}. Connectivity check only: the app calls APIs through Cloud Code.`;
  });

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }}>
      <Stack.Screen options={{ title: 'Phase 2 diagnostics' }} />
      <Text style={s.note}>Run each check and record the result in docs/devlog.md. Failures are expected for some checks and are useful results, so copy the exact text.</Text>

      <Block title="0. Environment" r={results.env} />
      <Block title="1. Storage (AsyncStorage)" r={results.storage} act={storage} label="Run storage check" />
      <Block title="2. Notification permission" r={results.permission} act={permission} label="Request permission" />
      <Block title="3. Local notification" r={results.local} act={localNote} label="Schedule local test (5 s)" />
      <Block title="4. Expo push token" r={results.token} act={getToken} label="Get Expo push token" />
      <Block title="5. Remote push through the Expo Push API" r={results.send} act={sendPush} label="Send remote test to this phone" />
      <Block title="6. Push receipt" r={results['receipt']} act={receipt} label="Check receipt" />
      <View style={s.card}>
        <Text style={s.h}>7. Notification listener</Text>
        <Text style={s.mono}>{lastNote}</Text>
        {results['notif-listeners'] ? <Text style={s.fail}>{results['notif-listeners'].text}</Text> : null}
      </View>
      <View style={s.card}>
        <Text style={s.h}>8. Map provider (Apple Maps expected)</Text>
        <MapCheck />
        <Text style={s.note}>
          Confirm by eye: Apple Maps shows an Apple logo and a Legal link at the bottom of the map. Google shows a Google logo. Make sure the logo and link are visible and not covered. Record which one you see.
        </Text>
      </View>
      <Block title="9. Parse connectivity (plain REST over HTTP; the Parse JS SDK does not bundle, see devlog)" r={results['parse-rest']} act={parseRest} label="Check Back4App health" />
      <Block title="10. Network fetch" r={results.net} act={net} label="Fetch Open-Meteo" />
    </ScrollView>
  );
}

function Block({ title, r, act, label }: { title: string; r?: Result; act?: () => void; label?: string }) {
  return (
    <View style={s.card}>
      <Text style={s.h}>{title}</Text>
      {act ? (
        <Pressable accessibilityRole="button" onPress={act} style={s.btn}>
          <Text style={s.btnT}>{label}</Text>
        </Pressable>
      ) : null}
      {r ? (
        <Text selectable style={[s.mono, r.status === 'fail' && s.fail, r.status === 'pass' && s.pass]}>
          {r.status.toUpperCase()}: {r.text}
        </Text>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  note: { color: '#52606d', fontSize: 12 },
  card: { borderWidth: 1, borderColor: '#cbd2d9', borderRadius: 8, padding: 10, gap: 6 },
  h: { fontWeight: '700', fontSize: 14, color: '#1f2933' },
  btn: { backgroundColor: '#1f4e79', borderRadius: 6, padding: 10, alignItems: 'center' },
  btnT: { color: '#fff', fontWeight: '700' },
  mono: { fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }), fontSize: 11, color: '#1f2933' },
  fail: { color: '#9b1c1c' },
  pass: { color: '#1b5e20' },
});
