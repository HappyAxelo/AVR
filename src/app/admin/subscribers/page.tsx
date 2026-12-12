'use client'

import { useCallback, useEffect, useState } from 'react'
import { NO_PERMISSION, run, sb } from '@/lib/admin/client'
import {
  Banner,
  Card,
  Empty,
  Loading,
  PageTitle,
  btnGhost,
  btnDanger,
  downloadCsv,
  formatDate,
} from '@/components/admin/ui'

interface Subscriber {
  id: string
  email: string
  status: 'subscribed' | 'unsubscribed'
  confirmed: boolean
  created_at: string
}

export default function Subscribers() {
  const [rows, setRows] = useState<Subscriber[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    // See the note in src/app/admin/news/page.tsx: `loading` starts true and
    // is not flipped back on for a refetch.
    const { data, error: e } = await run(
      sb()
        .from('subscribers')
        .select('id,email,status,confirmed,created_at')
        .order('created_at', { ascending: false }),
    )
    setError(e)
    if (!e) setRows((data ?? []) as Subscriber[])
    setLoading(false)
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch on mount; setState happens after an await
    void load()
  }, [load])

  const remove = async (row: Subscriber) => {
    if (!confirm(`Remove ${row.email} from the list? This cannot be undone.`)) return
    const { data, error: e } = await run(
      sb().from('subscribers').delete().eq('id', row.id).select('id'),
    )
    if (e) setError(e)
    else if (!data?.length) setError(NO_PERMISSION)
    else setRows((rs) => rs.filter((r) => r.id !== row.id))
  }

  const sendable = rows.filter((r) => r.status === 'subscribed' && r.confirmed).length
  const pending = rows.filter((r) => r.status === 'subscribed' && !r.confirmed).length
  const gone = rows.filter((r) => r.status === 'unsubscribed').length

  return (
    <div>
      <PageTitle
        action={
          <button
            type="button"
            className={btnGhost}
            disabled={rows.length === 0}
            onClick={() =>
              downloadCsv(
                `avr-subscribers-${new Date().toISOString().slice(0, 10)}.csv`,
                rows.map((r) => ({
                  email: r.email,
                  status: r.status,
                  confirmed: r.confirmed,
                  joined: new Date(r.created_at).toISOString(),
                })),
              )
            }
          >
            Export CSV
          </button>
        }
      >
        Subscribers
      </PageTitle>

      {error && (
        <div className="mb-4">
          <Banner kind="error">{error}</Banner>
        </div>
      )}

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <Card>
          <p className="text-3xl font-semibold text-navy">{sendable}</p>
          <p className="mt-1 text-sm text-slate-ink">confirmed, will receive newsletters</p>
        </Card>
        <Card>
          <p className="text-3xl font-semibold text-navy">{pending}</p>
          <p className="mt-1 text-sm text-slate-ink">awaiting email confirmation</p>
        </Card>
        <Card>
          <p className="text-3xl font-semibold text-navy">{gone}</p>
          <p className="mt-1 text-sm text-slate-ink">unsubscribed</p>
        </Card>
      </div>

      {loading ? (
        <Loading />
      ) : rows.length === 0 && !error ? (
        <Empty>No subscribers yet.</Empty>
      ) : (
        <Card className="overflow-x-auto p-0">
          <table className="w-full min-w-[34rem] text-sm">
            <thead>
              <tr className="border-b border-navy/10 text-left text-slate-ink">
                <th scope="col" className="px-5 py-3 font-medium">
                  Email
                </th>
                <th scope="col" className="px-5 py-3 font-medium">
                  Status
                </th>
                <th scope="col" className="px-5 py-3 font-medium">
                  Joined
                </th>
                <th scope="col" className="px-5 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-navy/5 last:border-0">
                  <td className="px-5 py-3">{row.email}</td>
                  <td className="px-5 py-3">
                    {row.status === 'unsubscribed' ? (
                      <span className="text-slate-ink">unsubscribed</span>
                    ) : row.confirmed ? (
                      <span className="font-medium text-navy">confirmed</span>
                    ) : (
                      <span className="text-slate-ink">pending</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-slate-ink">{formatDate(row.created_at)}</td>
                  <td className="px-5 py-3 text-right">
                    <button type="button" className={btnDanger} onClick={() => void remove(row)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  )
}
