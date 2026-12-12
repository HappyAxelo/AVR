import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllPosts, getPostBySlug } from '@/lib/content'
import { company } from '@/lib/site'

type Params = { params: Promise<{ slug: string }> }

export const revalidate = 300

/**
 * Known articles are prerendered. An article published after the last build
 * still works: Next renders it on first request and caches it, because
 * dynamicParams defaults to true. That also means the build survives
 * Supabase being unreachable — it simply prerenders nothing.
 */
export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return { title: 'Article not found' }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.published_at ?? undefined,
      images: post.cover_image_url ? [post.cover_image_url] : undefined,
    },
    twitter: {
      card: post.cover_image_url ? 'summary_large_image' : 'summary',
      title: post.title,
      description: post.excerpt,
      images: post.cover_image_url ? [post.cover_image_url] : undefined,
    },
  }
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()

  const published = post.published_at
    ? new Date(post.published_at).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at ?? undefined,
    image: post.cover_image_url ?? undefined,
    publisher: { '@type': 'Organization', name: company.legalName },
  }

  const gallery = post.gallery ?? []

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <header className="bg-navy pt-36 pb-16 text-white lg:pt-44 lg:pb-20">
          <div className="mx-auto max-w-3xl px-5 lg:px-10">
            <Link
              href="/news"
              className="text-sm text-white/60 underline-offset-4 transition hover:text-white hover:underline"
            >
              ← All articles
            </Link>
            {published && (
              <time
                dateTime={post.published_at ?? undefined}
                className="eyebrow mt-8 block text-lime"
              >
                {published}
              </time>
            )}
            <h1 className="mt-4 text-[length:var(--text-h1)] font-semibold leading-[1.08]">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="mt-6 text-lg leading-relaxed text-white/75">{post.excerpt}</p>
            )}
          </div>
        </header>

        {post.cover_image_url && (
          <div className="mx-auto -mt-10 max-w-5xl px-5 lg:px-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.cover_image_url}
              alt=""
              className="w-full rounded-2xl border border-navy/10 shadow-xl shadow-navy/10"
            />
          </div>
        )}

        <div className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-3xl px-5 lg:px-10">
            <div className="space-y-6">
              {post.body
                .split(/\n{2,}/)
                .filter((p) => p.trim())
                .map((para, i) => (
                  <p key={i} className="text-lg leading-relaxed text-slate-ink">
                    {para}
                  </p>
                ))}
            </div>
          </div>
        </div>

        {gallery.length > 0 && (
          <section className="bg-mist py-16 lg:py-24" aria-label="Photographs">
            <div className="mx-auto max-w-5xl px-5 lg:px-10">
              <ul className="grid gap-6 sm:grid-cols-2">
                {gallery.map((image, i) => (
                  <li key={i}>
                    <figure>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image.url}
                        alt={image.caption}
                        loading="lazy"
                        className="w-full rounded-xl border border-navy/10"
                      />
                      {image.caption && (
                        <figcaption className="mt-3 text-sm leading-relaxed text-slate-ink">
                          {image.caption}
                        </figcaption>
                      )}
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </article>
    </>
  )
}
