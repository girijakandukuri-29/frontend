import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch (_) {}
    setLoading(false);
  }, []);

  function persistAuth(nextToken, nextUser) {
    setToken(nextToken);
    setUser(nextUser);
    try {
      localStorage.setItem('token', nextToken || '');
      localStorage.setItem('user', nextUser ? JSON.stringify(nextUser) : '');
    } catch (_) {}
  }

  async function login(email, password) {
    const { token: t, user: u } = await api.login({ email, password });
    persistAuth(t, u);
  }

  async function signup(name, email, password) {
    await api.signup({ name, email, password });
    await login(email, password);
  }

  function logout() {
    persistAuth('', null);
  }

  const value = useMemo(() => ({ user, token, loading, login, signup, logout }), [user, token, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}


