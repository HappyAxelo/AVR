import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Reveal, SectionHeading, Eyebrow, StageBadge } from '@/components/ui'
import {
  approach,
  company,
  differentiators,
  divisions,
  impactAreas,
  technologies,
} from '@/lib/site'

/* ---------------------------------------------------------------
   2 — Company credibility
   Only facts AVR has supplied. No invented customer or revenue counts.
   --------------------------------------------------------------- */
export function Credibility() {
  // Only verifiable facts. The founding year is omitted rather than guessed:
  // AVR has confirmed 2023 was the ACEIoT incubation, not incorporation.
  const facts = [
    { value: 'Kigali', label: 'Headquarters', note: 'Rwanda' },
    { value: 'IEEE', label: 'Peer-reviewed research', note: 'IMAS 2025, Nairobi' },
    { value: 'RCAA', label: 'Licensed pilots', note: 'Flying commercially' },
    { value: '107 ha', label: 'Sprayed in the field', note: 'Across Rwandan terrain' },
  ]

  return (
    <section className="border-b border-navy/10 bg-white py-10">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
        <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.06}>
              <div className="border-l-2 border-lime pl-5">
                <dd className="font-display text-2xl font-semibold text-navy">{f.value}</dd>
                <dt className="mt-1 text-sm text-slate-ink">{f.label}</dt>
                <p className="mt-0.5 text-xs text-slate-ink/60">{f.note}</p>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------
   3 — What we do: the four divisions
   --------------------------------------------------------------- */
export function WhatWeDo() {
  return (
    <section id="what-we-do" className="bg-mist py-24 lg:py-32">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title="Four Areas. One Engineering Vision."
            intro="Each division solves a different problem, but they draw on the same engineering foundation: intelligent systems built for real operating conditions."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {divisions.map((d, i) => (
            <Reveal key={d.slug} delay={i * 0.07}>
              <article className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-8 transition duration-300 hover:border-navy/25 hover:shadow-xl hover:shadow-navy/5">
                <p className="eyebrow text-electric">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-4 text-2xl font-semibold leading-snug text-navy">{d.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-ink">{d.description}</p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {d.capabilities.map((c) => (
                    <li
                      key={c}
                      className="rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-slate-ink"
                    >
                      {c}
                    </li>
                  ))}
                </ul>

                <Link
                  href={d.href}
                  className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-navy transition group-hover:gap-2.5"
                >
                  Learn more
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------
   4 — Featured technologies
   Every card carries a development stage, so a research platform can
   never be mistaken for a commercially validated product.
   --------------------------------------------------------------- */
export function FeaturedTechnologies() {
  return (
    <section id="technologies" className="bg-navy py-24 text-white lg:py-32">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Featured technologies"
            title="Turning Research Into Real-World Technology."
            intro="Each entry states its development stage. Research platforms and prototypes are labelled as such — they are not presented as commercial products."
            light
          />
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech, i) => (
            <Reveal key={tech.slug} delay={i * 0.06} className="h-full">
              <article className="flex h-full flex-col bg-navy p-8">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold leading-snug text-white">{tech.name}</h3>
                  <StageBadge stage={tech.stage} />
                </div>
                <p className="mt-4 leading-relaxed text-white/70">{tech.summary}</p>

                <ul className="mt-6 space-y-1.5">
                  {tech.capabilities.map((c) => (
                    <li key={c} className="flex gap-2.5 text-sm text-white/60">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lime" aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  {'external' in tech && tech.external ? (
                    <a
                      href={tech.external}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime"
                    >
                      Visit {tech.name}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      href={`/technology#${tech.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime"
                    >
                      Technical detail
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------
   5 — Our approach: five stages
   Horizontal on desktop, vertical timeline on mobile.
   --------------------------------------------------------------- */
export function Approach() {
  return (
    <section id="approach" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Our approach"
            title="From Scientific Ideas to Practical Impact."
          />
        </Reveal>

        <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {approach.map((stage, i) => (
            <Reveal key={stage.step} delay={i * 0.08}>
              <li className="relative lg:pr-5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-medium text-lime">{stage.step}</span>
                  <span className="h-px flex-1 bg-navy/10" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-navy">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-ink">{stage.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------
   6 — Why Ampere Vision
   --------------------------------------------------------------- */
export function WhyUs() {
  return (
    <section className="bg-mist py-24 lg:py-32">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
        <Reveal>
          <SectionHeading eyebrow="Why Ampere Vision" title="Technology Built Around Real Problems." />
        </Reveal>

        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.05}>
              <div>
                <div className="h-0.5 w-10 bg-lime" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold text-navy">{d.title}</h3>
                <p className="mt-2.5 leading-relaxed text-slate-ink">{d.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------
   7 — Impact
   --------------------------------------------------------------- */
export function Impact() {
  return (
    <section id="impact" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Our impact"
              title="Innovation That Matters Beyond the Laboratory."
              intro="Where the engineering meets people: farms, classrooms, health programmes and factory floors."
            />
            <div className="mt-10 overflow-hidden rounded-2xl border border-navy/10">
              <video
                className="aspect-video w-full object-cover"
                poster="/media/spray-demo-poster.jpg"
                muted
                loop
                playsInline
                preload="none"
                controls
                aria-label="Demonstration of AVR drone spraying"
              >
                <source src="/media/spray-demo.mp4" type="video/mp4" />
              </video>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="divide-y divide-navy/10">
              {impactAreas.map((area) => (
                <div key={area.title} className="py-7 first:pt-0">
                  <dt className="text-xl font-semibold text-navy">{area.title}</dt>
                  <dd className="mt-2 leading-relaxed text-slate-ink">{area.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------
   8 — Partnerships
   No logos are shown until AVR confirms written authorisation.
   --------------------------------------------------------------- */
export function Partnerships() {
  return (
    <section className="border-y border-navy/10 bg-mist py-20">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <Eyebrow>Partnerships</Eyebrow>
              <h2 className="mt-4 text-2xl font-semibold text-navy lg:text-3xl">
                Building Through Collaboration.
              </h2>
            </div>
            <p className="measure text-slate-ink">
              AVR works with cooperatives, research institutions and development organisations.
              We show a partner&rsquo;s name or logo only with their written authorisation, so
              nothing here implies an endorsement that has not been given.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------
   10 — Final call to action
   --------------------------------------------------------------- */
export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[30rem] w-[30rem] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #8BD52D 0%, transparent 70%)' }}
      />
      <div className="relative mx-auto max-w-[88rem] px-5 lg:px-10">
        <Reveal>
          <div className="max-w-3xl">
            <Eyebrow light>Let&rsquo;s collaborate</Eyebrow>
            <h2 className="mt-5 text-[length:var(--text-h2)] font-semibold leading-[1.08]">
              Let&rsquo;s Build Something That Matters.
            </h2>
            <p className="measure mt-6 text-lg leading-relaxed text-white/75">
              Whether you are looking for an engineering partner, exploring research collaboration
              or seeking intelligent technology solutions, Ampere Vision Rwanda is ready to explore
              what we can build together.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 font-semibold text-navy transition hover:brightness-105"
              >
                Start a Conversation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/technology"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-semibold transition hover:border-white/60 hover:bg-white/5"
              >
                Explore Our Capabilities
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
