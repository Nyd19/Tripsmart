import { Link } from 'expo-router';
import React from 'react';
import ScreenPlaceholder from '../../src/ScreenPlaceholder';

export default function Home() {
  return (
    <ScreenPlaceholder n={6}>
      <Link href="/screen-index" style={link}>Open the screen index (all 30 screens)</Link>
      <Link href="/diagnostics" style={link}>Open Phase 2 diagnostics (push, map, storage)</Link>
    </ScreenPlaceholder>
  );
}

const link = { color: '#1f4e79', textDecorationLine: 'underline' as const, paddingVertical: 8, fontSize: 16 };
