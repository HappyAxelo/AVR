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
  formatDateTime,
} from '@/components/admin/ui'

interface Enquiry {
  id: string
  name: string
  phone: string | null
  email: string | null
  message: string | null
  read: boolean
  created_at: string

  /* Corporate contact form. */
  organisation: string | null
  subject: string | null
  enquiry_type: string | null

  /* From the earlier drone-spraying form. Still shown where an older enquiry
     carries them, so nothing already received is hidden. */
  location: string | null
  crop: string | null
  hectares: number | null
}

/** Builds a WhatsApp link from however the number was typed. */
function whatsappHref(phone: string): string {
  const digits = phone.replace(/\D/g, '').replace(/^0/, '250')
  return `https://wa.me/${digits}`
}

function Detail({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-2">
      <dt className="shrink-0 text-slate-ink">{term}:</dt>
      <dd className="min-w-0 break-words">{children}</dd>
    </div>
  )
}

export default function Enquiries() {
  const [rows, setRows] = useState<Enquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showRead, setShowRead] = useState(true)

  const load = useCallback(async () => {
    // See the note in src/app/admin/news/page.tsx: `loading` starts true and
    // is not flipped back on for a refetch.
    const { data, error: e } = await run(
      sb().from('contact_submissions').select('*').order('created_at', { ascending: false }),
    )
    setError(e)
    // Kept as they were on failure: an empty list would read as "nobody has
    // been in touch", which is the opposite of what a connection error means.
    if (!e) setRows((data ?? []) as Enquiry[])
    setLoading(false)
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch on mount; setState happens after an await
    void load()
  }, [load])

  const toggleRead = async (row: Enquiry) => {
    const { data, error: e } = await run(
      sb()
        .from('contact_submissions')
        .update({ read: !row.read })
        .eq('id', row.id)
        .select('id'),
    )
    if (e) setError(e)
    else if (!data?.length) setError(NO_PERMISSION)
    else setRows((rs) => rs.map((r) => (r.id === row.id ? { ...r, read: !r.read } : r)))
  }

  const remove = async (row: Enquiry) => {
    if (!confirm(`Delete the enquiry from ${row.name}? This cannot be undone.`)) return
    const { data, error: e } = await run(
      sb().from('contact_submissions').delete().eq('id', row.id).select('id'),
    )
    if (e) setError(e)
    // Only removed from the screen once the database confirms it is gone,
    // so a failed delete cannot look like a successful one.
    else if (!data?.length) setError(NO_PERMISSION)
    else setRows((rs) => rs.filter((r) => r.id !== row.id))
  }

  const visible = showRead ? rows : rows.filter((r) => !r.read)
  const unread = rows.filter((r) => !r.read).length

  return (
    <div>
      <PageTitle
        action={
          <div className="flex flex-wrap gap-2">
            <button type="button" className={btnGhost} onClick={() => setShowRead((v) => !v)}>
              {showRead ? 'Show unread only' : 'Show all'}
            </button>
            <button
              type="button"
              className={btnGhost}
              disabled={rows.length === 0}
              onClick={() =>
                downloadCsv(
                  `avr-enquiries-${new Date().toISOString().slice(0, 10)}.csv`,
                  rows.map((r) => ({
                    date: new Date(r.created_at).toISOString(),
                    name: r.name,
                    organisation: r.organisation ?? '',
                    type: r.enquiry_type ?? '',
                    subject: r.subject ?? '',
                    phone: r.phone ?? '',
                    email: r.email ?? '',
                    location: r.location ?? '',
                    crop: r.crop ?? '',
                    hectares: r.hectares ?? '',
                    message: r.message ?? '',
                    read: r.read,
                  })),
                )
              }
            >
              Export CSV
            </button>
          </div>
        }
      >
        Enquiries{' '}
        {unread > 0 && <span className="text-base font-normal text-slate-ink">({unread} unread)</span>}
      </PageTitle>

      {error && (
        <div className="mb-4">
          <Banner kind="error">{error}</Banner>
        </div>
      )}

      {loading ? (
        <Loading />
      ) : visible.length === 0 && !error ? (
        <Empty>{rows.length === 0 ? 'No enquiries yet.' : 'Nothing unread.'}</Empty>
      ) : (
        <div className="space-y-3">
          {visible.map((row) => (
            <Card key={row.id} className={row.read ? 'opacity-70' : ''}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold text-navy">{row.name}</h2>
                    {row.organisation && (
                      <span className="text-sm text-slate-ink">· {row.organisation}</span>
                    )}
                    {!row.read && (
                      <span className="rounded-full bg-navy px-2 py-0.5 text-xs font-semibold text-lime">
                        new
                      </span>
                    )}
                    <span className="text-xs text-slate-ink">{formatDateTime(row.created_at)}</span>
                  </div>

                  {(row.enquiry_type || row.subject) && (
                    <p className="mt-2 text-sm font-medium text-navy">
                      {row.enquiry_type && (
                        <span className="mr-2 rounded bg-navy/5 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide">
                          {row.enquiry_type}
                        </span>
                      )}
                      {row.subject}
                    </p>
                  )}

                  <dl className="mt-3 grid gap-x-8 gap-y-1 text-sm sm:grid-cols-2">
                    {row.email && (
                      <Detail term="Email">
                        <a href={`mailto:${row.email}`} className="text-electric underline">
                          {row.email}
                        </a>
                      </Detail>
                    )}
                    {row.phone && (
                      <Detail term="Phone">
                        <a href={`tel:${row.phone}`} className="text-electric underline">
                          {row.phone}
                        </a>
                      </Detail>
                    )}
                    {row.location && <Detail term="Location">{row.location}</Detail>}
                    {row.crop && <Detail term="Crop">{row.crop}</Detail>}
                    {row.hectares !== null && row.hectares !== undefined && (
                      <Detail term="Hectares">{row.hectares}</Detail>
                    )}
                  </dl>

                  {row.message && (
                    <p className="mt-3 whitespace-pre-line rounded-lg bg-mist p-3 text-sm text-charcoal">
                      {row.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {row.email && (
                    <a
                      href={`mailto:${row.email}?subject=${encodeURIComponent(
                        row.subject ? `Re: ${row.subject}` : 'Your enquiry to Ampere Vision Rwanda',
                      )}`}
                      className={btnGhost}
                    >
                      Reply
                    </a>
                  )}
                  {row.phone && (
                    <a
                      href={whatsappHref(row.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={btnGhost}
                    >
                      WhatsApp
                    </a>
                  )}
                  <button type="button" className={btnGhost} onClick={() => void toggleRead(row)}>
                    {row.read ? 'Mark unread' : 'Mark read'}
                  </button>
                  <button type="button" className={btnDanger} onClick={() => void remove(row)}>
                    Delete
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
