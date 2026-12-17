import { Tabs } from 'expo-router';
import { useSession } from '../../src/session';

// Guests see: Home, Explore, Converter, Sign in. Signed-in users see: Home, Explore, My trips, Alerts, Profile.
export default function TabsLayout() {
  const { session } = useSession();
  const signedIn = !!session;
  const onlySignedIn = signedIn ? undefined : null;
  const onlyGuest = signedIn ? null : undefined;
  return (
    <Tabs screenOptions={{ tabBarIcon: () => null, tabBarLabelStyle: { fontSize: 13 } }}>
      <Tabs.Screen name="home" options={{ title: 'Home' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore' }} />
      <Tabs.Screen name="trips" options={{ title: 'My trips', href: onlySignedIn }} />
      <Tabs.Screen name="alerts" options={{ title: 'Alerts', href: onlySignedIn }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', href: onlySignedIn }} />
      <Tabs.Screen name="converter" options={{ title: 'Converter', href: onlyGuest }} />
      <Tabs.Screen name="signin" options={{ title: 'Sign in', href: onlyGuest }} />
    </Tabs>
  );
}
