'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import { Loader2 } from 'lucide-react'
import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from '@/lib/supabase-config'
import { enquiryTypes } from '@/lib/site'

const field =
  'w-full rounded-lg border border-navy/20 bg-white px-4 py-3 text-charcoal placeholder:text-slate-ink/45 transition focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/20'
const label = 'mb-1.5 block text-sm font-medium text-navy'

export default function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (state === 'sending') return
    setState('sending')
    setError(null)

    const form = new FormData(e.currentTarget)
    const text = (k: string) => {
      const v = (form.get(k) as string | null)?.trim()
      return v || null
    }

    // Honeypot: no person sees that field, so anything in it is a bot. Shown
    // the same thank-you as a real visitor — a bot told it failed just tries
    // again, and nothing is written to the database.
    if (text('company_website')) {
      setState('sent')
      return
    }

    // Generated here, not read back: anonymous visitors may insert into this
    // table but cannot select from it, so asking PostgREST to return the row
    // makes the whole insert fail the security check.
    const id = crypto.randomUUID()

    const payload = {
      id,
      name: text('name') ?? '',
      organisation: text('organisation'),
      email: text('email'),
      phone: text('phone') ?? '',
      subject: text('subject'),
      enquiry_type: text('enquiry_type'),
      message: text('message'),
    }

    try {
      const res = await fetch(`${PUBLIC_SUPABASE_URL}/rest/v1/contact_submissions`, {
        method: 'POST',
        headers: {
          apikey: PUBLIC_SUPABASE_ANON_KEY,
          Authorization: `Bearer ${PUBLIC_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        setState('idle')
        setError('That did not send. Please try again, or email us directly.')
        return
      }

      // The enquiry is saved; notifying AVR must never block or fail the
      // visitor's submission.
      void fetch(`${PUBLIC_SUPABASE_URL}/functions/v1/notify-enquiry`, {
        method: 'POST',
        headers: { apikey: PUBLIC_SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
        keepalive: true,
      }).catch(() => {})

      setState('sent')
    } catch {
      setState('idle')
      setError('That did not send. Please try again, or email us directly.')
    }
  }

  if (state === 'sent') {
    return (
      <div
        role="status"
        className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-lime/40 bg-lime/5 p-12 text-center"
      >
        <p className="font-display text-2xl font-semibold text-navy">Thank you.</p>
        <p className="measure mt-3 text-slate-ink">
          We have your enquiry and will respond shortly. For anything urgent, call us directly.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>
          Full name
        </label>
        <input id="name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="organisation" className={label}>
          Organisation
        </label>
        <input id="organisation" name="organisation" autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="phone" className={label}>
          Phone number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          placeholder="+250 7xx xxx xxx"
          className={field}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="enquiry_type" className={label}>
          Type of enquiry
        </label>
        <select id="enquiry_type" name="enquiry_type" required defaultValue="" className={field}>
          <option value="" disabled>
            Select one
          </option>
          {enquiryTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="subject" className={label}>
          Subject
        </label>
        <input id="subject" name="subject" required className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>
          Message
        </label>
        <textarea id="message" name="message" rows={6} required className={field} />
      </div>

      {/* Honeypot: a field no person sees, so simple bots reveal themselves.
          Kept out of the tab order and hidden from screen readers. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this field empty</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={state === 'sending'}
          className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 font-semibold text-white transition hover:bg-navy-deep disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === 'sending' && <Loader2 className="h-4 w-4 animate-spin" />}
          {state === 'sending' ? 'Sending…' : 'Tell Us What You Are Building'}
        </button>
        {error && (
          <p role="alert" className="mt-3 text-sm text-red-700">
            {error}
          </p>
        )}
      </div>
    </form>
  )
}
