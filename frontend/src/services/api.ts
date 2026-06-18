import axios from 'axios';
import { getStoredToken } from '../utils/storage';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function getApiError(error: unknown) {
  if (axios.isAxiosError(error)) {
    const details = error.response?.data?.details;
    if (Array.isArray(details)) return details.join(' ');
    return error.response?.data?.message || error.message;
  }
  return 'Unexpected error. Please try again.';
}
