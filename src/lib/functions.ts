/**
 * Calls to the Supabase Edge Functions.
 *
 * These endpoints are anonymous by design and each validates its own input
 * server-side. They were deployed with the previous frontend and are
 * unchanged: the double opt-in flow, the unsubscribe tokens and the daily
 * send cap all live in the functions, not here.
 */

import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from './supabase-config'

function endpoint(name: string): string {
  return `${PUBLIC_SUPABASE_URL}/functions/v1/${name}`
}

export type SubscribeResult = 'sent' | 'invalid' | 'error'

/**
 * Signs someone up and triggers the confirmation email.
 *
 * Never reports a false success: telling someone they are subscribed when the
 * request failed is worse than asking them to try again.
 */
export async function requestSubscribe(email: string): Promise<SubscribeResult> {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'invalid'

  try {
    const res = await fetch(endpoint('subscribe'), {
      method: 'POST',
      headers: { apikey: PUBLIC_SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })
    if (res.ok) return 'sent'
    return res.status === 400 ? 'invalid' : 'error'
  } catch {
    return 'error'
  }
}

export type TokenResult = 'ok' | 'invalid' | 'error'

/** Shared by the confirm and unsubscribe pages. */
export async function submitToken(
  fn: 'confirm-subscription' | 'unsubscribe',
  token: string,
): Promise<TokenResult> {
  // Checked here so an obviously malformed link never reaches the function.
  if (!/^[0-9a-f-]{36}$/i.test(token)) return 'invalid'

  try {
    const res = await fetch(`${endpoint(fn)}?token=${encodeURIComponent(token)}`, {
      headers: { apikey: PUBLIC_SUPABASE_ANON_KEY },
    })
    if (res.ok) return 'ok'
    return res.status === 400 || res.status === 404 ? 'invalid' : 'error'
  } catch {
    return 'error'
  }
}
