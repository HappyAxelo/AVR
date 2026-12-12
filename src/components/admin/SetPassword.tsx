'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import { useAuth } from '@/lib/admin/auth'
import Logo from '@/components/Logo'
import { Banner, btn, field, label } from './ui'

/** Supabase enforces a minimum; stating it avoids a confusing rejection. */
const MIN_LENGTH = 8

/**
 * Shown when someone arrives from a password-reset email. Supabase has
 * already signed them in at that point, so without this step they would reach
 * the dashboard with the old password still in force.
 */
export default function SetPassword() {
  const { setPassword, signOut, email } = useAuth()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const password = form.get('password') as string
    const again = form.get('again') as string

    if (password.length < MIN_LENGTH) {
      setError(`Use at least ${MIN_LENGTH} characters.`)
      return
    }
    if (password !== again) {
      setError('The two passwords do not match.')
      return
    }

    setBusy(true)
    setError(null)
    const { error: updateError } = await setPassword(password)
    setBusy(false)
    if (updateError) setError(updateError)
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-navy px-5 py-12">
      <div className="w-full max-w-sm">
        <Logo variant="light" />
        <h1 className="mt-4 text-lg text-white/70">Choose a new password</h1>

        <form
          onSubmit={onSubmit}
          className="mt-6 space-y-4 rounded-2xl border border-white/10 bg-white p-6"
        >
          {error && <Banner kind="error">{error}</Banner>}

          {email && (
            <p className="text-sm text-slate-ink">
              Setting the password for <span className="font-medium text-navy">{email}</span>.
            </p>
          )}

          <div>
            <label htmlFor="p-new" className={label}>
              New password
            </label>
            <input
              id="p-new"
              name="password"
              type="password"
              required
              minLength={MIN_LENGTH}
              autoComplete="new-password"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="p-again" className={label}>
              Repeat it
            </label>
            <input
              id="p-again"
              name="again"
              type="password"
              required
              minLength={MIN_LENGTH}
              autoComplete="new-password"
              className={field}
            />
          </div>

          <button type="submit" className={`${btn} w-full`} disabled={busy}>
            {busy ? 'Saving…' : 'Save password'}
          </button>

          <button
            type="button"
            className="block w-full text-center text-sm text-slate-ink underline"
            onClick={() => void signOut()}
          >
            Cancel and sign out
          </button>
        </form>
      </div>
    </main>
  )
}
