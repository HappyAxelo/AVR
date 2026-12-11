import type { Metadata } from 'next'
import { ArrowUpRight, FileText } from 'lucide-react'
import { Eyebrow, Reveal, SectionHeading, StageBadge } from '@/components/ui'
import { awards, has, publications, publishedFindings, registrations } from '@/lib/credentials'
import { technologies } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Research & Innovation',
  description:
    'Peer-reviewed research, awards and research themes at Ampere Vision Rwanda, including published work on real-time deep learning for targeted pesticide spraying and crop disease detection.',
}

const themes = [
  { name: 'Edge AI', text: 'Models small enough to run on the aircraft, not in a data centre.' },
  { name: 'Autonomous robotics', text: 'Flight planning and control over irregular terrain.' },
  { name: 'Agricultural intelligence', text: 'Turning imagery into decisions a farmer can act on.' },
  { name: 'Machine vision', text: 'Detection and classification under field lighting conditions.' },
  { name: 'Embedded systems', text: 'Low-power computing where connectivity is intermittent.' },
  { name: 'Public health technology', text: 'Geospatial approaches to vector habitat and intervention.' },
  { name: 'IoT and geospatial intelligence', text: 'Sensing networks tied to accurate position data.' },
]

export default function ResearchPage() {
  const paper = publications[0]

  // The reference column only appears once at least one number exists, so
  // the table never shows a row of blanks.
  const showReference = registrations.some((r) => has(r.reference))
  const columns = ['Authorisation', 'Detail', 'Issuing authority', ...(showReference ? ['Reference'] : [])]

  // Scholarly markup, so the publication is machine-readable for search
  // engines and citation indexes.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: paper.title,
    author: paper.authors.map((name) => ({ '@type': 'Person', name })),
    datePublished: paper.isoDate,
    publisher: { '@type': 'Organization', name: paper.publisher },
    isPartOf: { '@type': 'PublicationEvent', name: paper.venue, location: paper.venueLocation },
    identifier: `https://doi.org/${paper.doi}`,
    url: paper.url,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-navy pt-36 pb-20 text-white lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Eyebrow light>Research &amp; innovation</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-[length:var(--text-h1)] font-semibold leading-[1.05]">
            Work that has been written down, reviewed and published.
          </h1>
          <p className="measure mt-7 text-lg leading-relaxed text-white/75">
            Engineering claims should be checkable. Our research is peer-reviewed and carries a
            DOI, so anyone can read the method rather than take the result on trust.
          </p>
        </div>
      </section>

      {/* Publication */}
      <section id="publications" className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <SectionHeading eyebrow="Publications" title="Peer-reviewed research." />
          </Reveal>

          <Reveal delay={0.08}>
            <article className="mt-12 overflow-hidden rounded-2xl border border-navy/12">
              <div className="border-b border-navy/10 bg-mist px-7 py-5 lg:px-10">
                <div className="flex flex-wrap items-center gap-3">
                  <FileText className="h-4 w-4 text-electric" aria-hidden="true" />
                  <span className="eyebrow text-electric">{paper.publisher} · Peer-reviewed</span>
                  <StageBadge stage="Research" />
                </div>
              </div>

              <div className="px-7 py-8 lg:px-10 lg:py-10">
                <h3 className="max-w-4xl text-2xl font-semibold leading-snug text-navy">
                  {paper.title}
                </h3>

                <p className="mt-4 text-slate-ink">{paper.authors.join(' · ')}</p>

                <dl className="mt-7 grid gap-5 border-y border-navy/10 py-6 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { k: 'Published in', v: paper.venue },
                    { k: 'Location', v: paper.venueLocation ?? '—' },
                    { k: 'Date', v: paper.date },
                    { k: 'Pages', v: paper.pages ?? '—' },
                  ].map((row) => (
                    <div key={row.k}>
                      <dt className="eyebrow text-slate-ink/60">{row.k}</dt>
                      <dd className="mt-1.5 text-sm font-medium text-navy">{row.v}</dd>
                    </div>
                  ))}
                </dl>

                <p className="measure mt-7 leading-relaxed text-slate-ink">{paper.abstract}</p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {paper.keywords.map((k) => (
                    <span
                      key={k}
                      className="rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-slate-ink"
                    >
                      {k}
                    </span>
                  ))}
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-deep"
                  >
                    Read on IEEE Xplore
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <p className="font-mono text-xs text-slate-ink">
                    DOI{' '}
                    <a
                      href={`https://doi.org/${paper.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:text-navy"
                    >
                      {paper.doi}
                    </a>
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Reported findings, carefully attributed. */}
          <Reveal delay={0.12}>
            <div className="mt-10 rounded-2xl border border-navy/10 bg-mist p-7 lg:p-9">
              <h3 className="text-sm font-semibold text-navy">What the paper reports</h3>
              <p className="measure mt-2 text-sm text-slate-ink">
                These are figures reported in the publication for the system as described. They
                are results from the study, not measurements from commercial field operations.
              </p>
              <dl className="mt-6 grid gap-6 sm:grid-cols-2">
                {publishedFindings.map((f) => (
                  <div key={f.value} className="border-l-2 border-lime pl-5">
                    <dt className="font-display text-xl font-semibold text-navy">{f.value}</dt>
                    <dd className="mt-1 text-sm text-slate-ink">{f.claim}</dd>
                    <dd className="mt-0.5 text-xs text-slate-ink/60">{f.context}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Recognition */}
      <section id="recognition" className="bg-navy py-24 text-white lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <SectionHeading eyebrow="Recognition" title="Awards and grants." light />
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-2">
            {awards.map((a) => (
              <div key={a.name} className="bg-navy p-8">
                <p className="eyebrow text-lime">{a.year}</p>
                <h3 className="mt-3 text-xl font-semibold">{a.name}</h3>
                <p className="mt-2 text-white/75">
                  {a.result}
                  {a.value ? ` · ${a.value}` : ''}
                </p>
                <p className="mt-1 text-sm text-white/55">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licences and registrations */}
      <section id="registrations" className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Licences and registrations"
              title="Authorisations we operate under."
              intro="Each entry names the authority that issued it."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-12 overflow-x-auto rounded-2xl border border-navy/12">
              <table className="w-full min-w-[46rem] text-left text-sm">
                <thead className="border-b border-navy/10 bg-mist">
                  <tr>
                    {columns.map((h) => (
                      <th key={h} className="px-6 py-4 font-semibold text-navy">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {registrations.map((r) => (
                    <tr key={r.label} className="border-b border-navy/5 last:border-0">
                      <td className="px-6 py-4 font-medium text-navy">{r.label}</td>
                      <td className="px-6 py-4 text-slate-ink">{r.detail}</td>
                      <td className="px-6 py-4 text-slate-ink">{r.authority}</td>
                      {showReference && (
                        <td className="px-6 py-4 font-mono text-xs text-slate-ink/70">
                          {r.reference}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Research themes */}
      <section className="bg-mist py-24 lg:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Reveal>
            <SectionHeading eyebrow="Research themes" title="Where our engineering attention goes." />
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
            {themes.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.04}>
                <div>
                  <div className="h-0.5 w-10 bg-lime" aria-hidden="true" />
                  <h3 className="mt-4 font-semibold text-navy">{t.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-ink">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <div className="mt-16 border-t border-navy/10 pt-10">
              <h3 className="text-sm font-semibold text-navy">Platforms in development</h3>
              <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {technologies
                  .filter((t) => t.stage !== 'Commercial')
                  .map((t) => (
                    <li
                      key={t.slug}
                      className="rounded-xl border border-navy/10 bg-white p-6"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-semibold text-navy">{t.name}</h4>
                        <StageBadge stage={t.stage} />
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-ink">{t.summary}</p>
                    </li>
                  ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
