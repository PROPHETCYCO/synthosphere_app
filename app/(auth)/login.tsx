import { View, Text, TextInput, Button, Alert } from 'react-native';
import { useState } from 'react';
import { loginUser } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      const res = await loginUser({ emailOrPhone, password });

      if (!res.success) {
        Alert.alert('Login Failed', res.message);
        return;
      }

      await setAuth(res.token, res.user);
      router.replace('/home');
    } catch (err: any) {
      Alert.alert('Error', err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Email or Phone</Text>
      <TextInput value={emailOrPhone} onChangeText={setEmailOrPhone} />

      <Text>Password</Text>
      <TextInput secureTextEntry value={password} onChangeText={setPassword} />

      <Button title={loading ? 'Logging in...' : 'Login'} onPress={handleLogin} />
    </View>
  );
}