import { AuthAdapter, UserSession } from "./types";

interface SupabaseLikeClient {
  auth: {
    getUser: () => Promise<{ data: { user: { email: string | null; id: string } | null } }>;
    signInWithOtp: (args: { email: string }) => Promise<unknown>;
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

  async loginWithEmail(email: string): Promise<UserSession> {
    await this.client.auth.signInWithOtp({ email });
    const session = await this.getSession();
    if (!session) {
      return { email, localUserId: `pending_${email.toLowerCase()}`, mode: "supabase" };
    }
    return session;
  }

  async logout(): Promise<void> {
    await this.client.auth.signOut();
  }
}

export const createSupabaseAdapterIfConfigured = async (): Promise<AuthAdapter | null> => {
  const enabled = import.meta.env.VITE_ENABLE_SUPABASE_AUTH === "true";
  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!enabled || !url || !anonKey) {
    return null;
  }

  try {
    const module = await import("@supabase/supabase-js");
    const client = module.createClient(url, anonKey) as SupabaseLikeClient;
    return new SupabaseAuthAdapter(client);
  } catch {
    return null;
  }
};
