import { AuthAdapter, RegisterInput, RegisterResult, UserSession } from "./types";

interface SupabaseLikeClient {
  auth: {
    getUser: () => Promise<{ data: { user: { email: string | null; id: string } | null } }>;
    signInWithOtp: (args: { email: string }) => Promise<{ error: { message: string } | null }>;
    signInWithPassword: (args: { email: string; password: string }) => Promise<{ error: { message: string } | null }>;
    signUp: (args: {
      email: string;
      password: string;
      options?: { data?: { username?: string }; emailRedirectTo?: string };
    }) => Promise<{ error: { message: string } | null }>;
    signOut: () => Promise<unknown>;
  };
}

export class SupabaseAuthAdapter implements AuthAdapter {
  constructor(private readonly client: SupabaseLikeClient) {}

  async getSession(): Promise<UserSession | null> {
    const userResult = await this.client.auth.getUser();
    const user = userResult.data.user;
    if (!user || !user.email) {
      return null;
    }
    return { email: user.email, localUserId: `sb_${user.id}`, mode: "supabase" };
  }

  async loginWithEmail(email: string, password?: string): Promise<UserSession> {
    const signInResult = password
      ? await this.client.auth.signInWithPassword({ email, password })
      : await this.client.auth.signInWithOtp({ email });
    if (signInResult.error) {
      throw new Error(signInResult.error.message);
    }
    const session = await this.getSession();
    if (!session) {
      return { email, localUserId: `pending_${email.toLowerCase()}`, mode: "supabase" };
    }
    return session;
  }

  async registerWithEmailPassword(input: RegisterInput): Promise<RegisterResult> {
    const signUpResult = await this.client.auth.signUp({
      email: input.email,
      password: input.password,
      options: {
        data: { username: input.username },
        emailRedirectTo: window.location.origin
      }
    });
    if (signUpResult.error) {
      throw new Error(signUpResult.error.message);
    }

    return {
      session: null,
      verificationSent: true,
      message: `Verification email sent to ${input.email}. Confirm your email, then sign in.`
    };
  }

  async logout(): Promise<void> {
    await this.client.auth.signOut();
  }
}

export const createSupabaseAdapterOrThrow = async (): Promise<AuthAdapter> => {
  const enabled = import.meta.env.VITE_ENABLE_SUPABASE_AUTH === "true";
  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!enabled || !url || !anonKey) {
    throw new Error(
      "Supabase auth is required. Set VITE_ENABLE_SUPABASE_AUTH=true, VITE_SUPABASE_URL, and VITE_SUPABASE_ANON_KEY."
    );
  }

  try {
    const module = await import("@supabase/supabase-js");
    const client = module.createClient(url, anonKey) as SupabaseLikeClient;
    return new SupabaseAuthAdapter(client);
  } catch (error) {
    throw new Error(
      `Failed to initialize Supabase client: ${error instanceof Error ? error.message : "unknown error"}.`
    );
  }
};
