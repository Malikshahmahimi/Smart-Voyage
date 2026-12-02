import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Public project values. They are meant to be visible in the browser; the
// database's row-level security decides what this key can read or write.
// Env vars win so another project (e.g. staging) can be swapped in at build time.
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ejutlevlimlluxxqwwxw.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_Xmy4wtrs11TbWlDoKx_X1g_Oqw2fn6P';

let browserClient: SupabaseClient | null = null;

/** Shared client for the browser (publishable key, row-level security applies). */
export function supabaseBrowser(): SupabaseClient {
  if (!browserClient) {
    browserClient = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  }
  return browserClient;
}

/**
 * Server-side client with the publishable key and no saved session.
 * Used to check an admin's email and password without touching the database.
 */
export function supabasePublicServer(): SupabaseClient {
  return createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Server-only client with the secret key. It bypasses row-level security, so
 * call it only from route handlers after checking who is asking.
 * Returns null when SUPABASE_SECRET_KEY is not configured.
 */
export function supabaseAdmin(): SupabaseClient | null {
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!secret) return null;
  return createClient(SUPABASE_URL, secret, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
