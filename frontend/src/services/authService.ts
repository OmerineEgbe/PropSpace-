import { api } from './api';
import { User } from '../types';

interface AuthResponse {
  user: User;
  token: string;
}

export function register(payload: {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}) {
  return api.post<{ data: AuthResponse }>('/auth/register', payload).then((res) => res.data.data);
}

export function login(payload: { email: string; password: string }) {
  return api.post<{ data: AuthResponse }>('/auth/login', payload).then((res) => res.data.data);
}

export function getMe() {
  return api.get<{ data: { user: User } }>('/auth/me').then((res) => res.data.data.user);
}

export function logout() {
  return api.post('/auth/logout');
}
