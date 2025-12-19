// import { create } from 'zustand';
// import * as SecureStore from 'expo-secure-store';

// interface AuthState {
//   token: string | null;
//   setToken: (token: string) => Promise<void>;
//   logout: () => Promise<void>;
// }

// export const useAuthStore = create<AuthState>((set) => ({
//   token: null,
//   setToken: async (token) => {
//     await SecureStore.setItemAsync('accessToken', token);
//     set({ token });
//   },
//   logout: async () => {
//     await SecureStore.deleteItemAsync('accessToken');
//     set({ token: null });
//   },
// }));



import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

type User = {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  status: string;
};

type AuthState = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (token: string, user: User) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  setAuth: async (token, user) => {
    await AsyncStorage.setItem('token', token);
    await AsyncStorage.setItem('user', JSON.stringify(user));

    set({
      token,
      user,
      isAuthenticated: true,
    });
  },

  logout: async () => {
    await AsyncStorage.clear();
    set({
      token: null,
      user: null,
      isAuthenticated: false,
    });
  },

  hydrate: async () => {
    const token = await AsyncStorage.getItem('token');
    const user = await AsyncStorage.getItem('user');

    if (token && user) {
      set({
        token,
        user: JSON.parse(user),
        isAuthenticated: true,
      });
    }
  },
}));

export const getToken = async () => {
  return AsyncStorage.getItem('token');
};