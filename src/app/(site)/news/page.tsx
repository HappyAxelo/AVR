import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Eyebrow, Reveal } from '@/components/ui'
import { getAllPosts } from '@/lib/content'

export const metadata: Metadata = {
  title: 'News & Insights',
  description:
    'Company developments, research publications, technology demonstrations and engineering stories from Ampere Vision Rwanda.',
}

// Rebuilt at most every five minutes, so publishing in the admin panel
// appears on the live site without a redeploy.
export const revalidate = 300

function formatDate(iso: string | null) {
  if (!iso) return null
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default async function NewsPage() {
  const posts = await getAllPosts()

  return (
    <>
      <section className="bg-navy pt-36 pb-20 text-white lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Eyebrow light>News &amp; insights</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-[length:var(--text-h1)] font-semibold leading-[1.05]">
            Ideas, Research and Engineering in Motion.
          </h1>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          {posts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-navy/20 p-16 text-center">
              <p className="text-lg text-slate-ink">
                No articles have been published yet.
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-ink/70">
                Articles added in the admin panel appear here automatically.
              </p>
              <Link
                href="/research"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-navy underline-offset-4 hover:underline"
              >
                Read our published research instead
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => (
                <Reveal key={post.id} delay={(i % 3) * 0.06}>
                  <article className="group h-full">
                    <Link
                      href={`/news/${post.slug}`}
                      className="flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:border-navy/25 hover:shadow-xl hover:shadow-navy/5"
                    >
                      {post.cover_image_url && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={post.cover_image_url}
                          alt=""
                          loading="lazy"
                          className="aspect-[16/9] w-full object-cover"
                        />
                      )}
                      <div className="flex flex-1 flex-col p-7">
                        {formatDate(post.published_at) && (
                          <time
                            dateTime={post.published_at ?? undefined}
                            className="eyebrow text-slate-ink/60"
                          >
                            {formatDate(post.published_at)}
                          </time>
                        )}
                        <h2 className="mt-3 text-lg font-semibold leading-snug text-navy">
                          {post.title}
                        </h2>
                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-ink">
                          {post.excerpt}
                        </p>
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-navy transition group-hover:gap-2.5">
                          Read article
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
