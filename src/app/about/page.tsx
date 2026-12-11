import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Eyebrow, Reveal, SectionHeading } from '@/components/ui'
import { approach, company, divisions } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Ampere Vision Rwanda is a research-driven African deep-technology company in Kigali, building intelligent systems across agriculture, education, public health and industry.',
}

const values = [
  {
    title: 'Evidence over assertion',
    text: 'Claims are backed by measurement, field data or peer review. Where something is unproven, we say so.',
  },
  {
    title: 'Built for the conditions',
    text: 'Terraced ground, intermittent connectivity and tight budgets are design constraints, not excuses.',
  },
  {
    title: 'Local capability',
    text: 'Equipment is calibrated, repaired and supported in-country, and skills are transferred to the people using it.',
  },
  {
    title: 'Responsible by default',
    text: 'Safety, privacy and societal consequence are considered before deployment, not after.',
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy pt-36 pb-20 text-white lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Eyebrow light>About us</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-[length:var(--text-h1)] font-semibold leading-[1.05]">
            A Rwandan engineering company turning research into working technology.
          </h1>
          <p className="measure mt-7 text-lg leading-relaxed text-white/75">
            {company.legalName} develops and commercialises intelligent technologies that address
            real problems in agriculture, education, public health and industry. We combine
            scientific research, engineering and practical deployment.
          </p>
        </div>
      </section>

      {/* Vision and mission */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-[88rem] gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <Reveal>
            <Eyebrow>Vision</Eyebrow>
            <p className="mt-5 text-2xl font-medium leading-snug text-navy lg:text-[1.75rem]">
              To become a leading African deep-technology company developing intelligent,
              affordable and scalable technologies that improve productivity, strengthen human
              capabilities and address critical societal challenges.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <Eyebrow>Mission</Eyebrow>
            <p className="mt-5 text-2xl font-medium leading-snug text-navy lg:text-[1.75rem]">
              To develop, deploy and commercialise artificial intelligence, autonomous systems,
              robotics and digital technologies that solve real-world problems.
            </p>
          </Reveal>
        </div>
      </section>

      {/* History */}
      <section className="bg-mist py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="History"
              title="From research project to operating company."
              intro="A short record of how the company developed. Dates and milestones are editable, and anything unverified is marked for confirmation."
            />
          </Reveal>

          <ol className="mt-14 space-y-px overflow-hidden rounded-2xl border border-navy/10 bg-navy/10">
            {[
              {
                year: company.founded.split(' ')[0],
                title: 'Company established in Kigali',
                text: 'Ampere Vision Rwanda Ltd is registered. [CONFIRM founding year — the pitch deck implies 2024]',
              },
              {
                year: '2025',
                title: 'Research published by IEEE',
                text: 'A peer-reviewed paper on real-time deep learning for targeted pesticide spraying, irrigation and crop disease detection is presented at an IEEE international conference.',
              },
              {
                year: '2025',
                title: 'AYuTe Africa Challenge Rwanda',
                text: 'Placed second runner-up, with 15,000,000 RWF awarded to grow precision spraying for smallholders.',
              },
              {
                year: '[CONFIRM]',
                title: 'ACEIoT incubation',
                text: 'Selected for the ACEIoT incubation hub and awarded a Startups Capital grant. [CONFIRM date and amount]',
              },
            ].map((item) => (
              <li key={item.title} className="bg-white p-7 lg:p-9">
                <div className="grid gap-4 lg:grid-cols-[8rem_1fr] lg:gap-10">
                  <p className="font-mono text-sm text-electric">{item.year}</p>
                  <div>
                    <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
                    <p className="measure mt-2 leading-relaxed text-slate-ink">{item.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <SectionHeading eyebrow="Core values" title="How we work." />
          </Reveal>
          <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div>
                  <div className="h-0.5 w-10 bg-lime" aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-semibold text-navy">{v.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-slate-ink">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-navy py-24 text-white lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Leadership"
              title="The people building Ampere Vision Rwanda."
              intro="This section grows as the team does."
              light
            />
          </Reveal>

          <Reveal delay={0.1}>
            <article className="mt-14 grid gap-10 rounded-2xl border border-white/15 bg-navy-deep/50 p-8 lg:grid-cols-[16rem_1fr] lg:gap-14 lg:p-12">
              {/* Portrait placeholder — clearly marked, never a stock photo. */}
              <div className="flex aspect-[4/5] items-center justify-center rounded-xl border border-dashed border-white/25 bg-white/5">
                <p className="px-4 text-center font-mono text-xs text-white/50">
                  [CONFIRM]
                  <br />
                  Professional portrait
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold">Muyombano Happy Axel</h3>
                <p className="eyebrow mt-2 text-lime">Managing Director and Co-Founder</p>
                <div className="measure mt-6 space-y-4 leading-relaxed text-white/75">
                  <p>
                    Muyombano Happy Axel leads Ampere Vision Rwanda. His background is in embedded
                    computing systems and electrical and electronics engineering, and he is a
                    licensed drone pilot.
                  </p>
                  <p>
                    He is lead author of the company&rsquo;s peer-reviewed IEEE paper on real-time
                    deep learning for targeted pesticide spraying, irrigation and crop disease
                    detection.
                  </p>
                </div>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {[
                    'MSc Embedded Computing Systems',
                    'BEng Electrical & Electronics',
                    'Licensed drone pilot',
                  ].map((c) => (
                    <li
                      key={c}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Divisions + approach recap */}
      <section className="bg-mist py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <SectionHeading eyebrow="Structure" title="Four divisions, one engineering practice." />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {divisions.map((d, i) => (
              <Reveal key={d.slug} delay={i * 0.05}>
                <Link
                  href={d.href}
                  className="group flex items-center justify-between gap-6 rounded-xl border border-navy/10 bg-white p-6 transition hover:border-navy/25"
                >
                  <span>
                    <span className="block font-semibold text-navy">{d.short}</span>
                    <span className="mt-1 block text-sm text-slate-ink">{d.description}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-electric transition group-hover:translate-x-1" />
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <ol className="mt-16 grid gap-8 border-t border-navy/10 pt-10 md:grid-cols-5">
              {approach.map((s) => (
                <li key={s.step}>
                  <span className="font-mono text-sm text-lime">{s.step}</span>
                  <h3 className="mt-2 font-semibold text-navy">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-ink">{s.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
    </>
  )
}
