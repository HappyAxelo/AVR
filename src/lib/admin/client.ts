/**
 * Supabase client for the admin panel only.
 *
 * The public pages read Supabase over plain `fetch` on the server (see
 * src/lib/content.ts) so no visitor downloads the SDK. The admin panel needs
 * auth, storage uploads and authenticated writes, so it uses the real client —
 * and because nothing in the (site) route group imports this file, Next.js
 * keeps the SDK out of every public bundle.
 *
 * The key here is the publishable key, which is public by design. Row-level
 * security is what decides who may read and write; signing in swaps the
 * anonymous role for an authenticated one.
 */

import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from '@/lib/supabase-config'

let client: SupabaseClient | null = null

/**
 * Created on first use rather than at module scope: this module is also
 * evaluated while Next.js prerenders the admin shell, where there is no
 * browser storage for the session to live in.
 */
export function sb(): SupabaseClient {
  if (!client) {
    client = createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        // Password-reset links arrive as a URL fragment that the client must
        // read to establish the recovery session.
        detectSessionInUrl: true,
      },
    })
  }
  return client
}

/** Public URL for a file already uploaded to a storage bucket. */
export function publicUrl(bucket: string, path: string): string {
  return sb().storage.from(bucket).getPublicUrl(path).data.publicUrl
}

/**
 * Shown when a write succeeds at the protocol level but changes nothing.
 * Row-level security does not raise an error for a row it will not let you
 * touch — the statement simply matches nothing — so a write that reports no
 * error and returns no row means the account lacks permission.
 */
export const NO_PERMISSION =
  'That did not save: this account does not have permission to change it. Ask for your address to be added to the admin list.'

export const UNREACHABLE =
  'Could not reach the database. Check your connection — and if the Supabase project has been paused for inactivity, resume it from the Supabase dashboard.'

interface Result<T> {
  data: T | null
  error: string | null
  /** Postgres error code, e.g. 23505 for a unique violation. */
  code?: string
  count?: number | null
}

/**
 * Runs a Supabase query and flattens its two failure modes into one.
 *
 * A query that the database refuses comes back as `{ error }`, but one that
 * never reaches the database at all rejects instead. Left unhandled, that
 * second case leaves a page showing an empty list — which reads as "you have
 * no enquiries" when the truth is "we could not ask". Both are reported.
 */
export async function run<T>(
  query: PromiseLike<{
    data: T | null
    error: { message: string; code?: string } | null
    count?: number | null
  }>,
): Promise<Result<T>> {
  try {
    const { data, error, count } = await query
    if (!error) return { data, error: null, count }

    // A request the database answered always carries a Postgres or PostgREST
    // code. One that never arrived does not — postgrest-js reports it as a
    // plain `TypeError: Failed to fetch`, which tells the reader nothing.
    if (!error.code) return { data: null, error: UNREACHABLE, count: null }

    return { data, error: error.message, code: error.code, count }
  } catch {
    // Belt and braces: a throw rather than a returned error means the same.
    return { data: null, error: UNREACHABLE, count: null }
  }
}
