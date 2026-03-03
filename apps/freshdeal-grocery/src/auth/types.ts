export type AuthMode = "demo" | "supabase";

export interface UserSession {
  email: string;
  localUserId: string;
  mode: AuthMode;
}

export interface AuthAdapter {
  getSession(): Promise<UserSession | null>;
  loginWithEmail(email: string): Promise<UserSession>;
  logout(): Promise<void>;
}
