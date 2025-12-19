import { Drawer } from 'expo-router/drawer';
import { useAuthStore } from '@/store/auth.store';

export default function HomeDrawerLayout() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <Drawer
      screenOptions={{
        headerShown: true,
        swipeEnabled: isAuthenticated,   // ❌ disable swipe when logged out
        drawerType: isAuthenticated ? 'front' : 'back',
      }}
    >
      <Drawer.Screen
        name="home"
        options={{
          title: 'Home',
          headerLeft: isAuthenticated ? undefined : () => null, // ❌ hide hamburger
        }}
      />

      <Drawer.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          drawerItemStyle: isAuthenticated ? undefined : { display: 'none' },
        }}
      />

      <Drawer.Screen
        name="packages"
        options={{
          title: 'Packages',
          drawerItemStyle: isAuthenticated ? undefined : { display: 'none' },
        }}
      />
    </Drawer>
  );
}