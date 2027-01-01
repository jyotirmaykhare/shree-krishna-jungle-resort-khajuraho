import { createClient, SupabaseClient } from "@supabase/supabase-js";

const DEFAULT_SUPABASE_URL = "https://exswumtynjdesouadsgo.supabase.co";
// Public browser-safe publishable key (protected by Supabase RLS policies — never a secret/service_role key)
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_MKQbswegBWhaYh9wfHkycw_G0G2cgtJ";

const supabaseUrl = (
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) || DEFAULT_SUPABASE_URL
).trim();

const envAnonKey = (
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || ""
).trim();

const supabaseAnonKey =
  envAnonKey && !envAnonKey.includes("your-supabase-anon-key")
    ? envAnonKey
    : DEFAULT_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const SUPABASE_PROJECT_URL = supabaseUrl;

// Public anon client — used for public website reads (rooms/packages) and guest enquiry inserts
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Staff-authenticated Supabase client using Clerk's Third-Party Auth session token.
 * Every PostgREST request automatically sends the fresh Clerk JWT so RLS `public.is_staff()`
 * can authorize reads & updates strictly for allowlisted staff emails.
 */
export function createClerkSupabaseClient(
  getToken: () => Promise<string | null>
): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  return createClient(supabaseUrl, supabaseAnonKey, {
    accessToken: async () => {
      try {
        return await getToken();
      } catch {
        return null;
      }
    },
  });
}
