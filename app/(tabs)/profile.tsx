import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/auth.store';

export default function ProfileScreen() {
  const router = useRouter();
  const { isAuthenticated, user, logout } = useAuthStore();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/home');
          },
        },
      ]
    );
  };

  // ✅ LOGGED IN VIEW
  if (isAuthenticated) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Profile</Text>

        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{user?.name}</Text>

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user?.email}</Text>

        <View style={{ height: 30 }} />

        <Button title="Logout" color="#d32f2f" onPress={handleLogout} />
      </View>
    );
  }

  // ❌ NOT LOGGED IN VIEW
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>

      <Button title="Login" onPress={() => router.push('/(auth)/login')} />
      <View style={{ height: 12 }} />
      <Button title="Sign Up" onPress={() => router.push('/(auth)/signup')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    color: '#777',
    marginTop: 10,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
  },
});