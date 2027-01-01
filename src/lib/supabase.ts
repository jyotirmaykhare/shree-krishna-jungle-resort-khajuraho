import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || "";
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || "";

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseAnonKey.includes("your-supabase-anon-key")
);

export const SUPABASE_PROJECT_URL =
  supabaseUrl || "https://exswumtynjdesouadsgo.supabase.co";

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
