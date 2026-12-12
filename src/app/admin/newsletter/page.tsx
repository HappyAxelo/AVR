'use client'

import { useCallback, useEffect, useState } from 'react'
import { run, sb } from '@/lib/admin/client'
import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from '@/lib/supabase-config'
import {
  Banner,
  Card,
  Empty,
  PageTitle,
  btn,
  btnGhost,
  field,
  formatDateTime,
  label,
} from '@/components/admin/ui'

interface Campaign {
  id: string
  subject: string
  recipient_count: number
  status: string
  sent_at: string | null
  created_at: string
}

interface SendResponse {
  ok?: boolean
  error?: string
  message?: string
  delivered?: number
  total?: number
  sentTo?: string
  remainingToday?: number
}

export default function Newsletter() {
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<{ kind: 'error' | 'success'; text: string } | null>(null)
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [confirmedCount, setConfirmedCount] = useState<number | null>(null)

  const load = useCallback(async () => {
    const supabase = sb()
    const [history, subs] = await Promise.all([
      run(
        supabase
          .from('newsletter_campaigns')
          .select('id,subject,recipient_count,status,sent_at,created_at')
          .order('created_at', { ascending: false })
          .limit(20),
      ),
      run(
        supabase
          .from('subscribers')
          .select('id', { count: 'exact', head: true })
          .eq('status', 'subscribed')
          .eq('confirmed', true),
      ),
    ])

    if (history.data) setCampaigns(history.data as Campaign[])
    // Left null on failure. The recipient count gates the send button, so
    // guessing zero here would silently disable sending for no stated reason.
    setConfirmedCount(subs.error ? null : (subs.count ?? 0))
    const failed = history.error ?? subs.error
    if (failed) setResult({ kind: 'error', text: failed })
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch on mount; setState happens after an await
    void load()
  }, [load])

  const send = async (test: boolean) => {
    setBusy(true)
    setResult(null)

    // The Edge Function checks this token against the admin allowlist, so the
    // send cannot be triggered by anyone simply holding the publishable key.
    const { data: sessionData } = await sb().auth.getSession()
    const token = sessionData.session?.access_token
    if (!token) {
      setBusy(false)
      setResult({ kind: 'error', text: 'Your session expired. Please sign in again.' })
      return
    }

    try {
      const res = await fetch(`${PUBLIC_SUPABASE_URL}/functions/v1/send-newsletter`, {
        method: 'POST',
        headers: {
          apikey: PUBLIC_SUPABASE_ANON_KEY,
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ subject, body, test }),
      })
      const data = (await res.json().catch(() => ({}))) as SendResponse
      setBusy(false)

      if (!res.ok) {
        setResult({ kind: 'error', text: data.message ?? data.error ?? 'The send failed.' })
        return
      }
      if (test) {
        setResult({
          kind: 'success',
          text: `Test sent to ${data.sentTo}. Check it looks right before sending to everyone.`,
        })
        return
      }
      setResult({
        kind: 'success',
        text:
          `Sent to ${data.delivered} of ${data.total} subscribers.` +
          (data.remainingToday !== undefined
            ? ` ${data.remainingToday} emails left in today's free allowance.`
            : ''),
      })
      setSubject('')
      setBody('')
      void load()
    } catch {
      setBusy(false)
      setResult({ kind: 'error', text: 'Could not reach the send service.' })
    }
  }

  const ready = Boolean(subject.trim() && body.trim())

  return (
    <div>
      <PageTitle>Newsletter</PageTitle>

      <div className="space-y-4">
        {result && <Banner kind={result.kind}>{result.text}</Banner>}

        <Card>
          <p className="mb-5 text-sm text-slate-ink">
            {confirmedCount === null
              ? 'Checking the list…'
              : confirmedCount === 0
                ? 'No confirmed subscribers yet. You can still send yourself a test.'
                : `${confirmedCount} confirmed ${
                    confirmedCount === 1 ? 'subscriber' : 'subscribers'
                  } will receive this. The free plan allows 100 emails a day and 3,000 a month.`}
          </p>

          <div className="space-y-4">
            <div>
              <label htmlFor="nl-subject" className={label}>
                Subject
              </label>
              <input
                id="nl-subject"
                className={field}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="nl-body" className={label}>
                Message
              </label>
              <p className="mb-2 text-sm text-slate-ink">
                Leave a blank line between paragraphs. An unsubscribe link is
                added automatically.
              </p>
              <textarea
                id="nl-body"
                rows={14}
                className={`${field} leading-relaxed`}
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
            </div>
          </div>
        </Card>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className={btnGhost}
            disabled={busy || !ready}
            onClick={() => void send(true)}
          >
            {busy ? 'Working…' : 'Send test to myself'}
          </button>
          <button
            type="button"
            className={btn}
            disabled={busy || !ready || !confirmedCount}
            onClick={() => {
              if (
                confirm(
                  `Send "${subject}" to ${confirmedCount} subscribers? This cannot be undone.`,
                )
              ) {
                void send(false)
              }
            }}
          >
            Send to all subscribers
          </button>
        </div>

        <div>
          <h2 className="mb-3 mt-8 text-lg font-semibold text-navy">Past campaigns</h2>
          {campaigns.length === 0 ? (
            <Empty>Nothing sent yet.</Empty>
          ) : (
            <Card className="overflow-x-auto p-0">
              <table className="w-full min-w-[32rem] text-sm">
                <thead>
                  <tr className="border-b border-navy/10 text-left text-slate-ink">
                    <th scope="col" className="px-5 py-3 font-medium">
                      Subject
                    </th>
                    <th scope="col" className="px-5 py-3 font-medium">
                      Recipients
                    </th>
                    <th scope="col" className="px-5 py-3 font-medium">
                      Status
                    </th>
                    <th scope="col" className="px-5 py-3 font-medium">
                      Sent
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.map((c) => (
                    <tr key={c.id} className="border-b border-navy/5 last:border-0">
                      <td className="px-5 py-3">{c.subject}</td>
                      <td className="px-5 py-3">{c.recipient_count}</td>
                      <td className="px-5 py-3">{c.status}</td>
                      <td className="px-5 py-3 text-slate-ink">
                        {c.sent_at ? formatDateTime(c.sent_at) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
