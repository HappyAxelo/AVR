'use client'

import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { NO_PERMISSION, run, sb } from '@/lib/admin/client'
import type { GalleryImage, NewsPost } from '@/lib/content'
import { CoverImageField, GalleryField } from '@/components/admin/ImageManager'
import {
  Banner,
  Card,
  Loading,
  PageTitle,
  StatusPill,
  btn,
  btnGhost,
  field,
  label,
  slugify,
} from '@/components/admin/ui'

const emptyPost = {
  title: '',
  slug: '',
  excerpt: '',
  body: '',
  cover_image_url: null as string | null,
  gallery: [] as GalleryImage[],
  status: 'draft' as 'draft' | 'published',
  published_at: null as string | null,
}

function Editor() {
  const params = useSearchParams()
  const router = useRouter()
  const id = params.get('id')
  const isNew = !id

  const [post, setPost] = useState(emptyPost)
  const [loading, setLoading] = useState(!isNew)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  // A slug the author has edited by hand is never overwritten by the title.
  const [slugTouched, setSlugTouched] = useState(!isNew)

  useEffect(() => {
    if (!id) return
    let cancelled = false

    void run(sb().from('news_posts').select('*').eq('id', id).maybeSingle()).then(
      ({ data, error: e }) => {
        if (cancelled) return
        if (e) setError(e)
        else if (data) {
          const row = data as NewsPost
          setPost({
            title: row.title,
            slug: row.slug,
            excerpt: row.excerpt,
            body: row.body,
            cover_image_url: row.cover_image_url,
            gallery: row.gallery ?? [],
            status: row.status,
            published_at: row.published_at,
          })
        } else {
          setError('That article no longer exists.')
        }
        setLoading(false)
      },
    )

    return () => {
      cancelled = true
    }
  }, [id])

  const set = <K extends keyof typeof post>(key: K, value: (typeof post)[K]) => {
    setPost((p) => ({ ...p, [key]: value }))
    setSaved(false)
  }

  const save = async (publish?: boolean) => {
    setError(null)
    if (!post.title.trim()) {
      setError('Give the article a title before saving.')
      return
    }
    const slug = (post.slug.trim() || slugify(post.title)).trim()
    if (!slug) {
      setError('Could not build a web address from that title. Please set it manually.')
      return
    }

    setSaving(true)
    const status = publish === undefined ? post.status : publish ? 'published' : 'draft'
    const payload = {
      title: post.title.trim(),
      slug,
      excerpt: post.excerpt.trim(),
      body: post.body,
      cover_image_url: post.cover_image_url,
      gallery: post.gallery,
      status,
      published_at:
        status === 'published' ? (post.published_at ?? new Date().toISOString()) : post.published_at,
    }

    const query = isNew
      ? sb().from('news_posts').insert(payload).select('id').maybeSingle()
      : sb().from('news_posts').update(payload).eq('id', id).select('id').maybeSingle()

    const { data, error: e, code } = await run(query)
    setSaving(false)

    if (e) {
      // 23505 is Postgres' unique-violation code. The only unique column here
      // is the slug, which is the one thing the author can fix themselves.
      setError(
        code === '23505'
          ? 'Another article already uses that web address. Change the slug.'
          : e,
      )
      return
    }
    // No row came back, and no error either: the database declined the write.
    if (!data) {
      setError(NO_PERMISSION)
      return
    }

    setPost((p) => ({ ...p, slug, status, published_at: payload.published_at }))
    setSaved(true)
    // Switch the URL to the saved row, so a refresh reopens the article
    // rather than starting a second blank one.
    if (isNew && data?.id) router.replace(`/admin/news/edit?id=${data.id}`)
  }

  if (loading) return <Loading />

  return (
    <div>
      <PageTitle
        action={
          <Link href="/admin/news" className={btnGhost}>
            ← All articles
          </Link>
        }
      >
        {isNew ? 'New article' : 'Edit article'}
      </PageTitle>

      <div className="space-y-4">
        {error && <Banner kind="error">{error}</Banner>}
        {saved && !error && (
          <Banner kind="success">
            Saved.{' '}
            {post.status === 'published' ? (
              <>
                It appears on the site within five minutes.{' '}
                <a
                  href={`/news/${post.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  View it →
                </a>
              </>
            ) : (
              'Still a draft, so it is not visible on the site.'
            )}
          </Banner>
        )}

        <Card>
          <div className="space-y-4">
            <div>
              <label htmlFor="n-title" className={label}>
                Title
              </label>
              <input
                id="n-title"
                className={field}
                value={post.title}
                onChange={(e) => {
                  const title = e.target.value
                  setPost((p) => ({
                    ...p,
                    title,
                    slug: slugTouched ? p.slug : slugify(title),
                  }))
                  setSaved(false)
                }}
              />
            </div>

            <div>
              <label htmlFor="n-slug" className={label}>
                Web address
              </label>
              <div className="flex items-center gap-2">
                <span className="shrink-0 text-sm text-slate-ink">/news/</span>
                <input
                  id="n-slug"
                  className={field}
                  value={post.slug}
                  onChange={(e) => {
                    setSlugTouched(true)
                    set('slug', e.target.value)
                  }}
                />
              </div>
              <p className="mt-1.5 text-sm text-slate-ink">
                Filled in from the title. Avoid changing it once the article is
                published — any link already shared would stop working.
              </p>
            </div>

            <div>
              <label htmlFor="n-excerpt" className={label}>
                Summary
              </label>
              <textarea
                id="n-excerpt"
                rows={2}
                className={field}
                value={post.excerpt}
                placeholder="One or two sentences. Shown on the news list and in link previews."
                onChange={(e) => set('excerpt', e.target.value)}
              />
            </div>

            <CoverImageField
              bucket="news-images"
              value={post.cover_image_url}
              onChange={(url) => set('cover_image_url', url)}
            />
          </div>
        </Card>

        <Card>
          <label htmlFor="n-body" className={label}>
            Story
          </label>
          <p className="mb-2 text-sm text-slate-ink">
            Leave a blank line between paragraphs. Plain text only — formatting
            marks are shown as typed.
          </p>
          <textarea
            id="n-body"
            rows={16}
            className={`${field} font-mono text-sm leading-relaxed`}
            value={post.body}
            onChange={(e) => set('body', e.target.value)}
          />
        </Card>

        <Card>
          <GalleryField
            bucket="news-images"
            value={post.gallery}
            onChange={(gallery) => set('gallery', gallery)}
          />
        </Card>

        <div className="sticky bottom-0 flex flex-wrap items-center gap-3 border-t border-navy/10 bg-mist/95 py-4 backdrop-blur">
          <button type="button" className={btnGhost} disabled={saving} onClick={() => void save()}>
            {saving ? 'Saving…' : 'Save'}
          </button>
          {post.status === 'published' ? (
            <button type="button" className={btn} disabled={saving} onClick={() => void save(false)}>
              Unpublish
            </button>
          ) : (
            <button type="button" className={btn} disabled={saving} onClick={() => void save(true)}>
              Publish
            </button>
          )}
          <StatusPill status={post.status} />
        </div>
      </div>
    </div>
  )
}

export default function NewsEditorPage() {
  // useSearchParams needs a boundary, because the shell around it is
  // prerendered at build time when there is no URL to read.
  return (
    <Suspense fallback={<Loading />}>
      <Editor />
    </Suspense>
  )
}
