export type AuthMode = "demo" | "supabase";

export interface UserSession {
  email: string;
  localUserId: string;
  mode: AuthMode;
  username?: string;
  emailVerified?: boolean;
}

export interface RegisterInput {
  username: string;
  email: string;
  password: string;
}

export interface RegisterResult {
  session: UserSession | null;
  verificationSent: boolean;
  message: string;
}

export interface AuthAdapter {
  getSession(): Promise<UserSession | null>;
  loginWithEmail(email: string, password?: string): Promise<UserSession>;
  registerWithEmailPassword(input: RegisterInput): Promise<RegisterResult>;
  logout(): Promise<void>;
}
