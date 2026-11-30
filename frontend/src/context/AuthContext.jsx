import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api, { normalizeUser } from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    try {
      const { data } = await api.get("/auth/me");
      const found = normalizeUser(data);
      setUser(found?._id || found?.id ? found : null);
      return found;
    } catch {
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    const found = normalizeUser(data);
    if (found?.role) setUser(found);
    else await refreshUser();
    return found;
  };

  const register = async (details) => {
    const { data } = await api.post("/auth/register", details);
    const found = normalizeUser(data);
    if (found?.role) setUser(found);
    else await refreshUser();
    return found;
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      setUser(null);
    }
  };

  const value = useMemo(
    () => ({ user, loading, login, register, logout, refreshUser }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
