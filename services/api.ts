// import axios from 'axios';
// import * as SecureStore from 'expo-secure-store';

// const api = axios.create({
//   baseURL: 'https://api.synthosphereacademy.com',
//   timeout: 15000,
// });

// api.interceptors.request.use(async (config) => {
//   const token = await SecureStore.getItemAsync('accessToken');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default api;



import axios from 'axios';
import { getToken } from '@/store/auth.store';

const api = axios.create({
  baseURL: 'https://backend-test-1-jn83.onrender.com',
  timeout: 15000,
});

api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;