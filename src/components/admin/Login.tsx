'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/admin/auth'
import Logo from '@/components/Logo'
import { Banner, btn, field, label } from './ui'

export default function Login() {
  const { signIn, requestReset } = useAuth()
  const [mode, setMode] = useState<'signin' | 'reset'>('signin')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  const onSignIn = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true)
    setError(null)

    const { error: signInError } = await signIn(
      (form.get('email') as string).trim(),
      form.get('password') as string,
    )
    setBusy(false)
    // Deliberately vague about which half was wrong: never reveal whether an
    // address has an account. Network failures land here too, which is why the
    // wording does not promise the details were checked.
    if (signInError) setError('Those details were not recognised.')
  }

  const onReset = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true)
    setError(null)

    const { error: resetError } = await requestReset((form.get('email') as string).trim())
    setBusy(false)
    // Reported as sent either way, so this cannot be used to discover which
    // addresses have accounts.
    if (resetError) setError('Could not send the email. Please try again shortly.')
    else setSent(true)
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-navy px-5 py-12">
      <div className="w-full max-w-sm">
        <Logo variant="light" />
        <h1 className="mt-4 text-lg text-white/70">
          {mode === 'signin' ? 'Admin sign in' : 'Reset your password'}
        </h1>

        {sent ? (
          <div className="mt-6 rounded-2xl border border-white/10 bg-white p-6">
            <Banner kind="success">
              If that address has an account, a reset link is on its way. Open it
              on this device and you will be asked to choose a new password.
            </Banner>
            <button
              type="button"
              className="mt-4 text-sm text-navy underline"
              onClick={() => {
                setSent(false)
                setMode('signin')
              }}
            >
              Back to sign in
            </button>
          </div>
        ) : mode === 'signin' ? (
          <form
            onSubmit={onSignIn}
            className="mt-6 space-y-4 rounded-2xl border border-white/10 bg-white p-6"
          >
            {error && <Banner kind="error">{error}</Banner>}

            <div>
              <label htmlFor="a-email" className={label}>
                Email
              </label>
              <input
                id="a-email"
                name="email"
                type="email"
                required
                autoComplete="username"
                className={field}
              />
            </div>
            <div>
              <label htmlFor="a-password" className={label}>
                Password
              </label>
              <input
                id="a-password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className={field}
              />
            </div>

            <button type="submit" className={`${btn} w-full`} disabled={busy}>
              {busy ? 'Signing in…' : 'Sign in'}
            </button>

            <button
              type="button"
              className="block w-full text-center text-sm text-slate-ink underline"
              onClick={() => {
                setMode('reset')
                setError(null)
              }}
            >
              Forgot your password?
            </button>
          </form>
        ) : (
          <form
            onSubmit={onReset}
            className="mt-6 space-y-4 rounded-2xl border border-white/10 bg-white p-6"
          >
            {error && <Banner kind="error">{error}</Banner>}

            <div>
              <label htmlFor="r-email" className={label}>
                Email
              </label>
              <p className="mb-1.5 text-sm text-slate-ink">
                We will email you a link that lets you set a new password.
              </p>
              <input
                id="r-email"
                name="email"
                type="email"
                required
                autoComplete="username"
                className={field}
              />
            </div>

            <button type="submit" className={`${btn} w-full`} disabled={busy}>
              {busy ? 'Sending…' : 'Send reset link'}
            </button>

            <button
              type="button"
              className="block w-full text-center text-sm text-slate-ink underline"
              onClick={() => {
                setMode('signin')
                setError(null)
              }}
            >
              Back to sign in
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-white/60">
          <Link href="/" className="underline">
            Back to the site
          </Link>
        </p>
      </div>
    </main>
  )
}
