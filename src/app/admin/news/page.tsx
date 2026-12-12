'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { NO_PERMISSION, run, sb } from '@/lib/admin/client'
import type { NewsPost } from '@/lib/content'
import {
  Banner,
  Card,
  Empty,
  Loading,
  PageTitle,
  StatusPill,
  btn,
  btnDanger,
  btnGhost,
  formatDate,
} from '@/components/admin/ui'

interface NewsRow extends NewsPost {
  created_at: string
}

export default function NewsList() {
  const [rows, setRows] = useState<NewsRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)

  const load = useCallback(async () => {
    // Deliberately does not flip `loading` back on: it starts true, and on a
    // refetch after publishing or deleting, keeping the current list on screen
    // reads better than flashing a loading message.
    const { data, error: e } = await run(
      sb().from('news_posts').select('*').order('created_at', { ascending: false }),
    )
    setError(e)
    // Rows are left as they were on failure, so a dropped connection does not
    // replace the list with an "no articles yet" message.
    if (!e) setRows((data ?? []) as NewsRow[])
    setLoading(false)
  }, [])

  useEffect(() => {
    // Fetching on mount and writing the result back is what an effect is for.
    // The lint rule cannot see that `load` only calls setState after an await,
    // so it reads the call as a synchronous cascade.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load()
  }, [load])

  const togglePublish = async (row: NewsRow) => {
    const publishing = row.status === 'draft'
    setBusyId(row.id)
    const { data, error: e } = await run(
      sb()
        .from('news_posts')
        .update({
          status: publishing ? 'published' : 'draft',
          // Stamped the first time it goes live, then kept, so unpublishing
          // and republishing does not rewrite the article's date.
          published_at: publishing
            ? (row.published_at ?? new Date().toISOString())
            : row.published_at,
        })
        .eq('id', row.id)
        .select('id'),
    )
    setBusyId(null)
    if (e) setError(e)
    // An update the database declines matches zero rows and reports no error.
    // Without this check the button would claim to have published something
    // it did not touch.
    else if (!data?.length) setError(NO_PERMISSION)
    else void load()
  }

  const remove = async (row: NewsRow) => {
    if (!confirm(`Delete "${row.title}"? This cannot be undone.`)) return
    setBusyId(row.id)
    const { data, error: e } = await run(
      sb().from('news_posts').delete().eq('id', row.id).select('id'),
    )
    setBusyId(null)
    if (e) setError(e)
    else if (!data?.length) setError(NO_PERMISSION)
    else void load()
  }

  return (
    <div>
      <PageTitle
        action={
          <Link href="/admin/news/edit" className={btn}>
            New article
          </Link>
        }
      >
        News
      </PageTitle>

      {error && (
        <div className="mb-4">
          <Banner kind="error">{error}</Banner>
        </div>
      )}

      {loading ? (
        <Loading />
      ) : rows.length === 0 && !error ? (
        <Empty>
          No articles yet.{' '}
          <Link href="/admin/news/edit" className="underline">
            Write the first one.
          </Link>
        </Empty>
      ) : (
        <div className="space-y-3">
          {rows.map((row) => (
            <Card key={row.id}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-4">
                  {row.cover_image_url && (
                    <Image
                      src={row.cover_image_url}
                      alt=""
                      width={80}
                      height={56}
                      className="h-14 w-20 shrink-0 rounded-md object-cover"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate font-semibold text-navy">{row.title}</h2>
                      <StatusPill status={row.status} />
                    </div>
                    <p className="mt-0.5 text-sm text-slate-ink">
                      /news/{row.slug}
                      {row.gallery?.length ? ` · ${row.gallery.length} photos` : ''}
                      {row.published_at ? ` · ${formatDate(row.published_at)}` : ''}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/admin/news/edit?id=${row.id}`} className={btnGhost}>
                    Edit
                  </Link>
                  <button
                    type="button"
                    className={btnGhost}
                    disabled={busyId === row.id}
                    onClick={() => void togglePublish(row)}
                  >
                    {row.status === 'published' ? 'Unpublish' : 'Publish'}
                  </button>
                  <button
                    type="button"
                    className={btnDanger}
                    disabled={busyId === row.id}
                    onClick={() => void remove(row)}
                  >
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
