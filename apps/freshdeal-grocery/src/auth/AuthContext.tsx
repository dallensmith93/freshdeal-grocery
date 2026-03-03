import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { getAuthAdapter } from "./authFactory";
import { UserSession } from "./types";
import { setActiveLocalUserId } from "./sessionScope";
import { useAppStore } from "../store/useAppStore";

interface AuthContextValue {
  session: UserSession | null;
  loading: boolean;
  login: (email: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      const adapter = await getAuthAdapter();
      const current = await adapter.getSession();
      if (!active) {
        return;
      }
      setSession(current);
      setActiveLocalUserId(current?.localUserId ?? null);
      if (current) {
        useAppStore.persist.rehydrate();
      }
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    session,
    loading,
    login: async (email: string) => {
      const adapter = await getAuthAdapter();
      const next = await adapter.loginWithEmail(email);
      setSession(next);
      setActiveLocalUserId(next.localUserId);
      useAppStore.persist.rehydrate();
    },
    logout: async () => {
      const adapter = await getAuthAdapter();
      await adapter.logout();
      setSession(null);
      setActiveLocalUserId(null);
      useAppStore.getState().resetAll();
    }
  }), [session, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return value;
};
