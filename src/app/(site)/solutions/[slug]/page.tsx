import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Eyebrow, Reveal, SectionHeading, StageBadge } from '@/components/ui'
import { getSolution, solutions } from '@/lib/solutions'
import MenyaShowcase from '@/components/MenyaShowcase'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const solution = getSolution(slug)
  if (!solution) return { title: 'Not found' }
  return {
    title: solution.sector,
    description: solution.lede,
  }
}

export default async function SolutionPage({ params }: Params) {
  const { slug } = await params
  const solution = getSolution(slug)
  if (!solution) notFound()

  const available = solution.capabilities.filter((c) => c.status === 'Commercial')
  const developing = solution.capabilities.filter((c) => c.status !== 'Commercial')

  return (
    <>
      <section className="bg-navy pt-36 pb-20 text-white lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Link
            href="/solutions"
            className="text-sm text-white/60 underline-offset-4 transition hover:text-white hover:underline"
          >
            ← All solutions
          </Link>
          <div className="mt-8">
            <Eyebrow light>{solution.sector}</Eyebrow>
            <h1 className="mt-5 max-w-4xl text-[length:var(--text-h1)] font-semibold leading-[1.05]">
              {solution.title}
            </h1>
            <p className="measure mt-7 text-lg leading-relaxed text-white/75">{solution.lede}</p>
          </div>
        </div>
      </section>

      {/* Overview, with footage where we have it */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <div
            className={`grid gap-14 ${solution.media ? 'lg:grid-cols-2 lg:gap-20' : ''}`}
          >
            <Reveal>
              <SectionHeading eyebrow="Overview" title="What this involves." />
              <div className="measure mt-7 space-y-5">
                {solution.overview.map((p, i) => (
                  <p key={i} className="text-lg leading-relaxed text-slate-ink">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>

            {solution.media && (
              <Reveal delay={0.1}>
                <div className="overflow-hidden rounded-2xl border border-navy/12">
                  <video
                    className="aspect-video w-full object-cover"
                    poster={solution.mediaPoster ?? undefined}
                    muted
                    loop
                    playsInline
                    controls
                    preload="none"
                    aria-label={solution.mediaAlt ?? undefined}
                  >
                    <source src={solution.media} type="video/mp4" />
                  </video>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Menya AI gets its own identity inside the education page */}
      {solution.slug === 'education' && <MenyaShowcase />}

      {/* Capabilities, split so a service is never confused with research */}
      <section className="bg-mist py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          {available.length > 0 && (
            <Reveal>
              <SectionHeading
                eyebrow="Available now"
                title="Services you can book."
                intro="These are in commercial operation today."
              />
              <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {available.map((c) => (
                  <article
                    key={c.name}
                    className="rounded-2xl border border-navy/10 bg-white p-7"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-semibold text-navy">{c.name}</h3>
                      <StageBadge stage={c.status} />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-ink">{c.text}</p>
                  </article>
                ))}
              </div>
            </Reveal>
          )}

          {developing.length > 0 && (
            <Reveal delay={0.1}>
              <div className={available.length > 0 ? 'mt-20' : ''}>
                <SectionHeading
                  eyebrow="In development"
                  title="Work in progress."
                  intro="Pilots, research and prototypes. These are not commercial services, and we will say so plainly if you ask about them."
                />
                <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {developing.map((c) => (
                    <article
                      key={c.name}
                      className="rounded-2xl border border-dashed border-navy/20 bg-white/60 p-7"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-semibold text-navy">{c.name}</h3>
                        <StageBadge stage={c.status} />
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-slate-ink">{c.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-navy p-10 text-white lg:flex-row lg:items-center lg:p-14">
              <div>
                <h2 className="text-2xl font-semibold lg:text-3xl">
                  Talk to us about {solution.sector.toLowerCase()}.
                </h2>
                <p className="measure mt-3 text-white/75">
                  Tell us what you are trying to do and we will tell you honestly whether we can
                  help today, or whether it is something we are still working on.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 font-semibold text-navy transition hover:brightness-105"
                >
                  Start a conversation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/technology"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold transition hover:border-white/60"
                >
                  Our technology
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
