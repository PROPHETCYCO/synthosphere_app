import api from './api';

type LoginPayload = {
  emailOrPhone: string;
  password: string;
};

export const loginUser = async (payload: LoginPayload) => {
  const response = await api.post('/api/users/login', payload);
  return response.data;
};

/* ================================
   SIGNUP (MULTIPART)
================================ */

export const registerUser = async (formData: FormData) => {
  const response = await api.post('/api/users/register', formData);
  return response.data;
};