import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Eyebrow, Reveal, SectionHeading, StageBadge } from '@/components/ui'
import { technologyCategories } from '@/lib/solutions'
import { technologies } from '@/lib/site'
import { publications } from '@/lib/credentials'

export const metadata: Metadata = {
  title: 'Technology',
  description:
    'Ampere Vision Rwanda’s technology portfolio: autonomous aerial systems, artificial intelligence, embedded computing, robotics, computer vision, IoT, geospatial intelligence and digital platforms.',
}

export default function TechnologyPage() {
  const paper = publications[0]

  return (
    <>
      <section className="bg-navy pt-36 pb-20 text-white lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Eyebrow light>Technology</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-[length:var(--text-h1)] font-semibold leading-[1.05]">
            What we build, and how far along each part of it is.
          </h1>
          <p className="measure mt-7 text-lg leading-relaxed text-white/75">
            Eight areas of engineering capability. Each one states its development stage, because
            a list of technology words tells you nothing about what a company can actually
            deliver today.
          </p>
        </div>
      </section>

      {/* Named technologies */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Our technologies"
              title="Named systems and platforms."
              intro="These are the specific things we have built or are building, as distinct from the general capability areas below."
            />
          </Reveal>

          <div className="mt-14 space-y-4">
            {technologies.map((tech, i) => (
              <Reveal key={tech.slug} delay={i * 0.05}>
                <article
                  id={tech.slug}
                  className="scroll-mt-28 rounded-2xl border border-navy/12 bg-white p-7 transition hover:border-navy/25 lg:p-9"
                >
                  <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-xl font-semibold text-navy lg:text-2xl">{tech.name}</h2>
                        <StageBadge stage={tech.stage} />
                      </div>
                      <p className="measure mt-3 leading-relaxed text-slate-ink">{tech.summary}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {tech.capabilities.map((c) => (
                          <li
                            key={c}
                            className="rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-slate-ink"
                          >
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {tech.external && (
                      <a
                        href={tech.external}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-navy/20 px-5 py-2.5 text-sm font-semibold text-navy transition hover:border-navy/50"
                      >
                        Visit {tech.name}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capability areas */}
      <section className="bg-mist py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Capability areas"
              title="The engineering underneath."
            />
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {technologyCategories.map((cat, i) => (
              <Reveal key={cat.slug} delay={i * 0.04}>
                <article
                  id={cat.slug}
                  className="flex h-full scroll-mt-28 flex-col rounded-2xl border border-navy/10 bg-white p-7"
                >
                  <StageBadge stage={cat.stage} />
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-navy">{cat.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-ink">{cat.overview}</p>
                  <ul className="mt-5 space-y-1.5 border-t border-navy/10 pt-5">
                    {cat.applications.map((a) => (
                      <li key={a} className="flex gap-2.5 text-sm text-slate-ink">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lime"
                          aria-hidden="true"
                        />
                        {a}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Research backing */}
      <section className="bg-navy py-24 text-white lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
              <div>
                <Eyebrow light>Published work</Eyebrow>
                <h2 className="mt-5 text-[length:var(--text-h2)] font-semibold leading-[1.1]">
                  The detection work is peer-reviewed.
                </h2>
                <p className="measure mt-6 leading-relaxed text-white/75">
                  Our computer vision and spraying research was presented at the{' '}
                  {paper.venue} and published by {paper.publisher}. The method is documented, so
                  it can be examined rather than taken on trust.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Link
                    href="/research"
                    className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-navy transition hover:brightness-105"
                  >
                    Read our research
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-white/60 underline underline-offset-4 hover:text-white"
                  >
                    DOI {paper.doi}
                  </a>
                </div>
              </div>

              <blockquote className="rounded-2xl border border-white/15 bg-navy-deep/40 p-8 lg:p-10">
                <p className="text-lg font-medium leading-snug text-white">{paper.title}</p>
                <footer className="mt-5 text-sm text-white/60">
                  {paper.authors.join(' · ')}
                  <span className="mt-2 block">
                    {paper.venue}
                    {paper.venueLocation ? ` · ${paper.venueLocation}` : ''} · {paper.date}
                  </span>
                </footer>
              </blockquote>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
