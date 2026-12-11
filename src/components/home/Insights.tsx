import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/ui'
import { getLatestPosts } from '@/lib/content'

/**
 * Section 9 — Insights and news.
 *
 * A server component, so articles are rendered into the HTML. That is the
 * whole point of moving to Next.js: an investor or journalist sharing a link
 * gets a real preview, and search engines see the content.
 */
export default async function Insights() {
  const posts = await getLatestPosts(3)

  return (
    <section id="news" className="bg-mist py-24 lg:py-32">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="News and insights"
              title="Ideas, Research and Engineering in Motion."
            />
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline-offset-4 hover:underline"
            >
              All articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        {posts.length === 0 ? (
          <Reveal>
            <p className="mt-12 rounded-2xl border border-dashed border-navy/20 p-10 text-center text-slate-ink">
              No articles published yet. They will appear here once added in the admin panel.
            </p>
          </Reveal>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.id} delay={i * 0.07}>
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
                      {post.published_at && (
                        <time dateTime={post.published_at} className="eyebrow text-slate-ink/60">
                          {new Date(post.published_at).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </time>
                      )}
                      <h3 className="mt-3 text-lg font-semibold leading-snug text-navy">
                        {post.title}
                      </h3>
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
  )
}
