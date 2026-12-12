'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { CheckCircle2, Loader2, XCircle } from 'lucide-react'
import { submitToken, type TokenResult } from '@/lib/functions'

type Action = 'confirm' | 'unsubscribe'

const COPY: Record<Action, Record<TokenResult | 'working', { title: string; text: string }>> = {
  confirm: {
    working: { title: 'Confirming…', text: 'One moment.' },
    ok: {
      title: 'You are subscribed.',
      text: 'Thank you. You will hear from us when we have something worth saying — no more than monthly, and you can unsubscribe in one click from any email.',
    },
    invalid: {
      title: 'That link has expired.',
      text: 'Confirmation links can only be used once. Sign up again from the foot of any page and we will send a fresh one.',
    },
    error: {
      title: 'Something went wrong.',
      text: 'We could not confirm your subscription just now. Please try the link again shortly.',
    },
  },
  unsubscribe: {
    working: { title: 'Unsubscribing…', text: 'One moment.' },
    ok: {
      title: 'You have been unsubscribed.',
      text: 'You will receive no further newsletters from us. Nothing else was changed, and you are welcome back any time.',
    },
    invalid: {
      title: 'That link is no longer valid.',
      text: 'You may already have unsubscribed. If you are still receiving emails from us, reply to one and we will remove you by hand.',
    },
    error: {
      title: 'Something went wrong.',
      text: 'We could not unsubscribe you just now. Please try the link again shortly, or reply to any of our emails.',
    },
  },
}

export default function TokenAction({ action }: { action: Action }) {
  const params = useSearchParams()
  const token = params.get('token')
  const [fetched, setFetched] = useState<TokenResult | null>(null)

  // Derived, not stored: a link with no token at all is invalid without
  // asking the server, and nothing has to be synchronised into state for
  // that to be true.
  const result: TokenResult | 'working' = !token ? 'invalid' : (fetched ?? 'working')

  useEffect(() => {
    if (!token) return
    let cancelled = false

    void submitToken(action === 'confirm' ? 'confirm-subscription' : 'unsubscribe', token).then(
      (r) => {
        if (!cancelled) setFetched(r)
      },
    )

    return () => {
      cancelled = true
    }
  }, [action, token])

  const { title, text } = COPY[action][result]
  const Icon = result === 'working' ? Loader2 : result === 'ok' ? CheckCircle2 : XCircle

  return (
    <section className="bg-navy px-5 py-28 lg:px-10">
      <div className="mx-auto max-w-xl text-center">
        <Icon
          className={`mx-auto h-12 w-12 ${result === 'ok' ? 'text-lime' : 'text-white/60'} ${
            result === 'working' ? 'animate-spin' : ''
          }`}
          aria-hidden="true"
        />
        <h1 className="mt-6 font-display text-3xl font-semibold text-white">{title}</h1>
        <p className="mt-4 leading-relaxed text-white/75" aria-live="polite">
          {text}
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-lime px-6 py-3 text-sm font-semibold text-navy transition hover:brightness-105"
        >
          Back to the site
        </Link>
      </div>
    </section>
  )
}
