import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Eyebrow, Reveal, SectionHeading } from '@/components/ui'
import { company } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Work at Ampere Vision Rwanda — engineering roles in drones, artificial intelligence, embedded systems and robotics, based in Kigali.',
}

/**
 * No vacancies are listed because AVR has not supplied any.
 *
 * Inventing plausible-looking roles would waste applicants' time and
 * misrepresent the size of the company. The page instead does the one
 * honest thing available: explain the work and invite speculative
 * applications. Add roles to this array when they exist.
 */
const openRoles: { title: string; team: string; location: string; type: string }[] = []

const disciplines = [
  'Drone engineering and field operations',
  'Machine learning and computer vision',
  'Embedded systems and edge computing',
  'Robotics and control',
  'Software engineering',
  'Agronomy and farmer engagement',
]

export default function CareersPage() {
  return (
    <>
      <section className="bg-navy pt-36 pb-20 text-white lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Eyebrow light>Careers</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-[length:var(--text-h1)] font-semibold leading-[1.05]">
            Engineering with consequences you can see.
          </h1>
          <p className="measure mt-7 text-lg leading-relaxed text-white/75">
            Our work ends up on a hillside in Rwanda, not in a slide deck. If you want the thing
            you build to be used by someone whose livelihood depends on it, this is that kind of
            company.
          </p>
        </div>
      </section>

      {/* Open roles, or an honest absence of them */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <SectionHeading eyebrow="Open roles" title="What we are hiring for." />
          </Reveal>

          {openRoles.length === 0 ? (
            <Reveal delay={0.08}>
              <div className="mt-12 rounded-2xl border border-navy/12 bg-mist p-10 lg:p-14">
                <h3 className="text-xl font-semibold text-navy">
                  We have no advertised vacancies at the moment.
                </h3>
                <p className="measure mt-4 leading-relaxed text-slate-ink">
                  We would rather say that plainly than keep a list of roles we are not actually
                  recruiting for. We are a small team and we hire when the work demands it.
                </p>
                <p className="measure mt-4 leading-relaxed text-slate-ink">
                  If your work is relevant to what we do, write to us anyway. Tell us what you
                  have built and what you want to build next. We read speculative applications
                  properly, and we reply.
                </p>
                <a
                  href={`mailto:${company.email}?subject=Speculative%20application`}
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-semibold text-white transition hover:bg-navy-deep"
                >
                  Write to us
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>
          ) : (
            <div className="mt-12 space-y-4">
              {openRoles.map((role) => (
                <article
                  key={role.title}
                  className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-navy/12 bg-white p-7"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-navy">{role.title}</h3>
                    <p className="mt-1 text-sm text-slate-ink">
                      {role.team} · {role.location} · {role.type}
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    Apply
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Disciplines */}
      <section className="bg-mist py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Disciplines"
              title="The kinds of work we do."
              intro="If one of these describes you, we would like to hear from you whether or not a role is advertised."
            />
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {disciplines.map((d, i) => (
              <Reveal key={d} delay={i * 0.04}>
                <li className="rounded-xl border border-navy/10 bg-white p-6">
                  <div className="h-0.5 w-8 bg-lime" aria-hidden="true" />
                  <p className="mt-4 font-medium text-navy">{d}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* What it is like */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
              <div>
                <Eyebrow>Working here</Eyebrow>
                <h2 className="mt-5 text-[length:var(--text-h2)] font-semibold leading-[1.1] text-navy">
                  Small team, real equipment, short distance to the field.
                </h2>
              </div>
              <div className="measure space-y-5 text-lg leading-relaxed text-slate-ink">
                <p>
                  Engineering here is not abstract. A model you train affects what gets sprayed on
                  a particular hillside, and you are likely to be standing on that hillside
                  reasonably soon after.
                </p>
                <p>
                  We maintain and repair our own equipment in Kigali rather than sending it
                  abroad, which means people here learn the whole system rather than one layer of
                  it.
                </p>
                <p>
                  We publish our research. If you do work worth writing up, we want it written up
                  and reviewed.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
