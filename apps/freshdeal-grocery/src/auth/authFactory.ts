import { createSupabaseAdapterOrThrow } from "./supabaseAuth";
import { AuthAdapter } from "./types";

let cachedAdapter: AuthAdapter | null = null;

export const getAuthAdapter = async (): Promise<AuthAdapter> => {
  if (cachedAdapter) {
    return cachedAdapter;
  }
  cachedAdapter = await createSupabaseAdapterOrThrow();
  return cachedAdapter;
};
