import { DemoAuthAdapter } from "./demoAuth";
import { createSupabaseAdapterIfConfigured } from "./supabaseAuth";
import { AuthAdapter } from "./types";

let cachedAdapter: AuthAdapter | null = null;

export const getAuthAdapter = async (): Promise<AuthAdapter> => {
  if (cachedAdapter) {
    return cachedAdapter;
  }
  const supabase = await createSupabaseAdapterIfConfigured();
  cachedAdapter = supabase ?? new DemoAuthAdapter();
  return cachedAdapter;
};
