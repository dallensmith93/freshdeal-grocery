import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { getAuthAdapter } from "./authFactory";
import { RegisterInput, RegisterResult, UserSession } from "./types";
import { setActiveLocalUserId } from "./sessionScope";
import { useAppStore } from "../store/useAppStore";

interface AuthContextValue {
  session: UserSession | null;
  loading: boolean;
  login: (email: string, password?: string) => Promise<void>;
  signup: (input: RegisterInput) => Promise<RegisterResult>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const unavailableRegisterResult: RegisterResult = {
  session: null,
  verificationSent: false,
  message: ""
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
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
      } catch (error) {
        if (!active) {
          return;
        }
        setAuthError(error instanceof Error ? error.message : "Unable to initialize authentication.");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    session,
    loading,
    login: async (email: string, password?: string) => {
      if (authError) {
        return;
      }
      const adapter = await getAuthAdapter();
      const next = await adapter.loginWithEmail(email, password);
      setSession(next);
      setActiveLocalUserId(next.localUserId);
      useAppStore.persist.rehydrate();
    },
    signup: async (input: RegisterInput) => {
      if (authError) {
        return unavailableRegisterResult;
      }
      const adapter = await getAuthAdapter();
      return adapter.registerWithEmailPassword(input);
    },
    logout: async () => {
      if (authError) {
        return;
      }
      const adapter = await getAuthAdapter();
      await adapter.logout();
      setSession(null);
      setActiveLocalUserId(null);
      useAppStore.getState().resetAll();
    }
  }), [session, loading, authError]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return value;
};
