import { createContext, ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { authApi } from '../api/authApi';
import { LoginPayload, RegisterPayload, UsuarioAutenticado } from '../types/auth';
import { storage } from '../utils/storage';

interface AuthContextValue {
  usuario: UsuarioAutenticado | null;
  carregando: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [usuario, setUsuario] = useState<UsuarioAutenticado | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const stored = storage.getUser();
    if (stored && storage.getToken()) {
      setUsuario(stored);
    }
    setCarregando(false);
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const response = await authApi.login(payload);
    storage.setToken(response.token);
    storage.setUser(response.usuario);
    setUsuario(response.usuario);
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const response = await authApi.register(payload);
    storage.setToken(response.token);
    storage.setUser(response.usuario);
    setUsuario(response.usuario);
  }, []);

  const logout = useCallback(() => {
    storage.clear();
    setUsuario(null);
  }, []);

  const value = useMemo(
    () => ({ usuario, carregando, login, register, logout }),
    [usuario, carregando, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
