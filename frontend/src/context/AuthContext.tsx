import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getApiError } from '../services/api';
import * as authService from '../services/authService';
import { User } from '../types';
import { clearStoredToken, getStoredToken, setStoredToken } from '../utils/storage';

interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string;
  login: (email: string, password: string, remember: boolean) => Promise<void>;
  register: (payload: { username: string; email: string; password: string; confirmPassword: string }) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => getStoredToken());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshUser = useCallback(async () => {
    const stored = getStoredToken();
    if (!stored) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const current = await authService.getMe();
      setUser(current);
      setToken(stored);
    } catch {
      clearStoredToken();
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const handleLogin = useCallback(async (email: string, password: string, remember: boolean) => {
    setError('');
    try {
      const result = await authService.login({ email, password });
      setStoredToken(result.token, remember);
      setToken(result.token);
      setUser(result.user);
    } catch (err) {
      const message = getApiError(err);
      setError(message);
      throw new Error(message);
    }
  }, []);

  const handleRegister = useCallback(async (payload: { username: string; email: string; password: string; confirmPassword: string }) => {
    setError('');
    try {
      const result = await authService.register(payload);
      setStoredToken(result.token, true);
      setToken(result.token);
      setUser(result.user);
    } catch (err) {
      const message = getApiError(err);
      setError(message);
      throw new Error(message);
    }
  }, []);

  const handleLogout = useCallback(() => {
    clearStoredToken();
    setToken(null);
    setUser(null);
    void authService.logout().catch(() => undefined);
  }, []);

  const value = useMemo(
    () => ({ user, token, loading, error, login: handleLogin, register: handleRegister, logout: handleLogout, refreshUser }),
    [user, token, loading, error, handleLogin, handleRegister, handleLogout, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider.');
  return context;
}
