'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { run, sb } from '@/lib/admin/client'
import { Banner, Card, PageTitle } from '@/components/admin/ui'

/** Null means the count could not be fetched, as distinct from zero. */
interface Counts {
  unread: number | null
  subscribers: number | null
  published: number | null
  drafts: number | null
}

export default function Dashboard() {
  const [counts, setCounts] = useState<Counts | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    const supabase = sb()
    const head = { count: 'exact' as const, head: true }

    void Promise.all([
      run(supabase.from('contact_submissions').select('id', head).eq('read', false)),
      run(supabase.from('subscribers').select('id', head).eq('status', 'subscribed')),
      run(supabase.from('news_posts').select('id', head).eq('status', 'published')),
      run(supabase.from('news_posts').select('id', head).eq('status', 'draft')),
    ]).then((results) => {
      if (cancelled) return
      // One failing count should not blank the others, but a failure must be
      // named: four dashes with no explanation looks like a broken page.
      const failed = results.find((r) => r.error)
      if (failed?.error) setError(failed.error)

      // A count that could not be fetched stays null and renders as a dash.
      // Showing "0 unread enquiries" next to a connection error would be a
      // reassuring lie.
      const value = (r: (typeof results)[number]) => (r.error ? null : (r.count ?? 0))
      const [unread, subs, published, drafts] = results
      setCounts({
        unread: value(unread),
        subscribers: value(subs),
        published: value(published),
        drafts: value(drafts),
      })
    })

    return () => {
      cancelled = true
    }
  }, [])

  const tiles = [
    { label: 'Unread enquiries', value: counts?.unread, href: '/admin/enquiries' },
    { label: 'Subscribers', value: counts?.subscribers, href: '/admin/subscribers' },
    { label: 'Published articles', value: counts?.published, href: '/admin/news' },
    { label: 'Draft articles', value: counts?.drafts, href: '/admin/news' },
  ]

  return (
    <div>
      <PageTitle>Dashboard</PageTitle>

      {error && (
        <div className="mb-4">
          <Banner kind="error">{error}</Banner>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((tile) => (
          <Link key={tile.label} href={tile.href} className="block">
            <Card className="h-full transition hover:border-navy/30 hover:shadow-sm">
              <p className="text-4xl font-semibold text-navy">
                {tile.value === undefined || tile.value === null ? '—' : tile.value}
              </p>
              <p className="mt-1 text-sm text-slate-ink">{tile.label}</p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Card>
          <h2 className="font-semibold text-navy">Write a news article</h2>
          <p className="mt-1 text-sm text-slate-ink">
            A story with a cover image, photos and captions. Published articles
            appear on the site within five minutes.
          </p>
          <Link
            href="/admin/news/edit"
            className="mt-3 inline-block text-sm font-medium text-navy underline"
          >
            New article →
          </Link>
        </Card>
        <Card>
          <h2 className="font-semibold text-navy">Send the newsletter</h2>
          <p className="mt-1 text-sm text-slate-ink">
            Goes only to subscribers who confirmed by email. Send yourself a
            test first.
          </p>
          <Link
            href="/admin/newsletter"
            className="mt-3 inline-block text-sm font-medium text-navy underline"
          >
            Write a newsletter →
          </Link>
        </Card>
      </div>
    </div>
  )
}
