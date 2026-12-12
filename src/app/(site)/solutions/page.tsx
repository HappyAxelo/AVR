import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Eyebrow, Reveal, StageBadge } from '@/components/ui'
import { solutions } from '@/lib/solutions'

export const metadata: Metadata = {
  title: 'Solutions',
  description:
    'Solutions from Ampere Vision Rwanda across agriculture, education, industry, public health and technology training.',
}

export default function SolutionsPage() {
  return (
    <>
      <section className="bg-navy pt-36 pb-20 text-white lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Eyebrow light>Solutions</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-[length:var(--text-h1)] font-semibold leading-[1.05]">
            Five sectors, and an honest account of what we can do in each.
          </h1>
          <p className="measure mt-7 text-lg leading-relaxed text-white/75">
            Some of this is a service you can book today. Some is research. Every capability
            below says which, so you can tell them apart at a glance.
          </p>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <div className="space-y-5">
            {solutions.map((s, i) => {
              const commercial = s.capabilities.filter((c) => c.status === 'Commercial').length
              return (
                <Reveal key={s.slug} delay={i * 0.05}>
                  <Link
                    href={`/solutions/${s.slug}`}
                    className="group grid gap-6 rounded-2xl border border-navy/12 bg-white p-8 transition hover:border-navy/30 hover:shadow-xl hover:shadow-navy/5 lg:grid-cols-[14rem_1fr_auto] lg:items-center lg:gap-10 lg:p-10"
                  >
                    <div>
                      <p className="eyebrow text-electric">{s.sector}</p>
                      <p className="mt-2 text-sm text-slate-ink">
                        {commercial > 0
                          ? `${commercial} available now`
                          : 'Research and development'}
                      </p>
                    </div>

                    <div>
                      <h2 className="text-xl font-semibold leading-snug text-navy lg:text-2xl">
                        {s.title}
                      </h2>
                      <p className="measure mt-2 leading-relaxed text-slate-ink">{s.lede}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {s.capabilities.slice(0, 4).map((c) => (
                          <li key={c.name} className="flex items-center gap-1.5">
                            <span className="rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-slate-ink">
                              {c.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <ArrowRight className="hidden h-6 w-6 shrink-0 text-electric transition group-hover:translate-x-1 lg:block" />
                  </Link>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-navy/10 bg-mist p-7">
              <p className="text-sm font-semibold text-navy">How to read the labels</p>
              {(
                [
                  ['Commercial', 'a service you can book today'],
                  ['Pilot', 'running in field trials'],
                  ['Research', 'under investigation, not a product'],
                  ['Prototype', 'built, not yet proven in the field'],
                ] as const
              ).map(([stage, meaning]) => (
                <span key={stage} className="flex items-center gap-2 text-sm text-slate-ink">
                  <StageBadge stage={stage} />
                  {meaning}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
