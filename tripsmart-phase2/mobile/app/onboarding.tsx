import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text } from 'react-native';
import ScreenPlaceholder from '../src/ScreenPlaceholder';

export default function Onboarding() {
  const router = useRouter();
  const finish = async () => {
    try {
      await AsyncStorage.setItem('tripsmart.onboarded', '1');
    } catch {}
    router.replace('/home');
  };
  return (
    <ScreenPlaceholder n={2}>
      <Pressable accessibilityRole="button" onPress={finish} style={btn}>
        <Text style={btnText}>Get started</Text>
      </Pressable>
    </ScreenPlaceholder>
  );
}

const btn = { backgroundColor: '#1f4e79', padding: 14, borderRadius: 8, alignItems: 'center' as const };
const btnText = { color: '#fff', fontWeight: '700' as const };
