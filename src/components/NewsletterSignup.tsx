'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import Link from 'next/link'
import { Loader2 } from 'lucide-react'
import { requestSubscribe } from '@/lib/functions'

/**
 * Double opt-in by design: this only asks Supabase to send a confirmation
 * email. Nobody joins the list until they click the link in it, which is what
 * the privacy policy promises.
 */
export default function NewsletterSignup() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (state === 'sending') return

    const email = ((new FormData(e.currentTarget).get('email') as string) ?? '').trim()
    setState('sending')
    setError(null)

    const result = await requestSubscribe(email)
    if (result === 'sent') {
      setState('sent')
      return
    }
    setState('idle')
    setError(
      result === 'invalid'
        ? 'That does not look like a valid email address.'
        : 'Could not sign you up just now. Please try again shortly.',
    )
  }

  if (state === 'sent') {
    return (
      <p role="status" className="text-sm leading-relaxed text-white/80">
        Check your inbox — we have sent you a link to confirm. You are not on
        the list until you click it.
      </p>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor="nl-email" className="block text-sm text-white/70">
        Occasional updates on our research and work. No more than monthly.
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        <input
          id="nl-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-lime focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === 'sending'}
          className="inline-flex items-center gap-2 rounded-lg bg-lime px-4 py-2 text-sm font-semibold text-navy transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === 'sending' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {state === 'sending' ? 'Signing up…' : 'Subscribe'}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
      <p className="mt-2 text-xs text-white/50">
        We use your address only to send the newsletter. Unsubscribe in one
        click, any time. See our{' '}
        <Link href="/privacy" className="underline">
          privacy policy
        </Link>
        .
      </p>
    </form>
  )
}
