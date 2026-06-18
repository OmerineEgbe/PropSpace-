import { User } from '../types';
import { api } from './api';

export function getProfile() {
  return api.get<{ data: { user: User } }>('/users/profile').then((res) => res.data.data.user);
}

export function updateProfile(payload: Partial<Pick<User, 'username' | 'email' | 'phoneNumber' | 'avatar'>>) {
  return api.put<{ data: { user: User } }>('/users/profile', payload).then((res) => res.data.data.user);
}

export function changePassword(payload: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}) {
  return api.put('/users/change-password', payload);
}
