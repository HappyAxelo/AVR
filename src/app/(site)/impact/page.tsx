import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Eyebrow, Reveal, SectionHeading } from '@/components/ui'
import { impactAreas, operatingFigures } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Impact',
  description:
    'Where Ampere Vision Rwanda’s technology reaches people: agriculture, education, public health and industry.',
}

export default function ImpactPage() {
  return (
    <>
      <section className="bg-navy pt-36 pb-20 text-white lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Eyebrow light>Impact</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-[length:var(--text-h1)] font-semibold leading-[1.05]">
            Innovation That Matters Beyond the Laboratory.
          </h1>
          <p className="measure mt-7 text-lg leading-relaxed text-white/75">
            Technology is only worth building if it changes something for someone. These are the
            four places our work reaches people, and what we can honestly say about each.
          </p>
        </div>
      </section>

      {/* Figures, each stating exactly what it measures */}
      <section className="border-b border-navy/10 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <p className="eyebrow text-electric">From our field operations</p>
          </Reveal>
          <dl className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {operatingFigures.map((f, i) => (
              <Reveal key={f.value} delay={i * 0.06}>
                <div className="border-l-2 border-lime pl-5">
                  <dd className="font-display text-4xl font-semibold text-navy">{f.value}</dd>
                  <dt className="mt-2 text-sm leading-relaxed text-slate-ink">{f.label}</dt>
                </div>
              </Reveal>
            ))}
          </dl>
          <Reveal delay={0.25}>
            <p className="mt-10 max-w-2xl text-sm leading-relaxed text-slate-ink/70">
              These describe our own drone operations to date. They are an account of what we
              have flown, not a projection of what any particular farm should expect.
            </p>
          </Reveal>
        </div>
      </section>

      {/* The four areas */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <SectionHeading eyebrow="Where it lands" title="Four areas of impact." />
          </Reveal>

          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-navy/10 md:grid-cols-2">
            {impactAreas.map((area, i) => (
              <Reveal key={area.title} delay={i * 0.06} className="h-full">
                <article className="flex h-full flex-col bg-white p-9 lg:p-11">
                  <span className="font-mono text-sm text-lime">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold text-navy">{area.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-ink">{area.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why the framing is careful */}
      <section className="bg-mist py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
              <div>
                <Eyebrow>How we talk about impact</Eyebrow>
                <h2 className="mt-5 text-[length:var(--text-h2)] font-semibold leading-[1.1] text-navy">
                  We would rather under-claim than mislead.
                </h2>
              </div>
              <div className="measure space-y-5 text-lg leading-relaxed text-slate-ink">
                <p>
                  It is easy to write that a technology is transforming a sector. It is harder,
                  and more useful, to say precisely what has been measured, under what
                  conditions, and what remains unproven.
                </p>
                <p>
                  Where a figure comes from our published research, we say so and link the paper.
                  Where it comes from our own operations, we say that instead. Where something is
                  still a research question, we label it as one rather than implying a result.
                </p>
                <p>
                  Partners, investors and ministries can check every claim on this site. That is
                  the standard we are trying to hold.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-16 flex flex-wrap gap-4 border-t border-navy/10 pt-10">
              <Link
                href="/research"
                className="group inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-semibold text-white transition hover:bg-navy-deep"
              >
                See the published research
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 rounded-full border border-navy/20 px-6 py-3 font-semibold text-navy transition hover:border-navy/50"
              >
                What we can do today
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
