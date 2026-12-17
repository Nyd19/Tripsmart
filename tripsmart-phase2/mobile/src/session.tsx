// PHASE 2 STUB. A fake local session so guest gating can be tested. Phase 3 replaces this with Parse authentication.
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type Session = { username: string } | null;

type Ctx = {
  ready: boolean;
  session: Session;
  signInStub: (username?: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const KEY = 'tripsmart.session';
const SessionContext = createContext<Ctx | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<Session>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (alive && raw) setSession(JSON.parse(raw));
      } catch {
        // storage unavailable: stay a guest
      }
      if (alive) setReady(true);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const signInStub = useCallback(async (username = 'testuser') => {
    const s = { username };
    setSession(s);
    try {
      await AsyncStorage.setItem(KEY, JSON.stringify(s));
    } catch {}
  }, []);

  const signOut = useCallback(async () => {
    setSession(null);
    try {
      await AsyncStorage.removeItem(KEY);
    } catch {}
  }, []);

  const value = useMemo(() => ({ ready, session, signInStub, signOut }), [ready, session, signInStub, signOut]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): Ctx {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used inside SessionProvider');
  return ctx;
}
