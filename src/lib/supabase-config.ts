/**
 * Public Supabase configuration.
 *
 * Both values are safe to publish. The publishable key is designed by
 * Supabase to be readable by every visitor, and row-level security — not
 * secrecy — protects the data: anonymous callers can read published articles
 * and insert an enquiry, and nothing else. This was verified against the
 * live project.
 *
 * Environment variables win when set, so a deploy can override these without
 * a code change.
 *
 * NEVER add the service-role key or the Resend key here. Those bypass
 * row-level security and send mail; they belong in Edge Function secrets.
 */
export const PUBLIC_SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://vusbutgfaivhodtztsxm.supabase.co'

export const PUBLIC_SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_VxELdUZlkW4X4lrj1Ja5gA_UgRhE7LM'
