import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { signOut as clearSession } from "../services/authService.js";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = window.sessionStorage.getItem("educare:user");
    if (!storedUser) return null;
    try {
      return JSON.parse(storedUser);
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
      window.sessionStorage.removeItem("educare:user");
      window.sessionStorage.removeItem("educare:token");
      return null;
    }
  });
  useEffect(() => {
    const handleExpiredSession = () => setUser(null);
    window.addEventListener("educare:session-expired", handleExpiredSession);
    return () => window.removeEventListener("educare:session-expired", handleExpiredSession);
  }, []);
  const signOut = () => {
    clearSession();
    setUser(null);
  };
  const value = useMemo(() => ({ user, setUser, signOut }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth must be used inside AuthProvider.");
  return auth;
}
