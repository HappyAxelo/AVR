import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui'

/**
 * Menya AI showcase.
 *
 * The brief asks for Menya AI to keep its own recognisable identity rather
 * than looking like another slice of the corporate site. So this section
 * deliberately breaks the navy-and-lime system: a light surface, a warmer
 * accent and its own wordmark, presented as a product developed by AVR
 * rather than as an AVR page.
 *
 * Only what AVR has stated about the product appears here. Feature lists,
 * screenshots, supported languages and student numbers are not invented —
 * they go in once AVR supplies them.
 */

const MENYA_ACCENT = '#2F6BFF'

export default function MenyaShowcase() {
  return (
    <section
      aria-labelledby="menya-heading"
      className="border-y border-navy/10 py-24 lg:py-32"
      style={{ background: 'linear-gradient(180deg,#FFFFFF 0%,#F7F9FF 100%)' }}
    >
      <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
            <div>
              {/* Product wordmark, distinct from the AVR mark. */}
              <div className="flex items-center gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl font-display text-lg font-bold text-white"
                  style={{ background: MENYA_ACCENT }}
                  aria-hidden="true"
                >
                  M
                </span>
                <span className="font-display text-2xl font-bold tracking-tight text-navy">
                  Menya<span style={{ color: MENYA_ACCENT }}> AI</span>
                </span>
              </div>

              <h2
                id="menya-heading"
                className="mt-8 text-[length:var(--text-h2)] font-semibold leading-[1.1] text-navy"
              >
                A learning platform that answers the question a student didn&rsquo;t get to ask.
              </h2>

              <p className="measure mt-6 text-lg leading-relaxed text-slate-ink">
                Menya AI is an intelligent learning platform developed by Ampere Vision Rwanda. It
                applies the same engineering approach as the rest of our work — models built for a
                specific task, designed to run for people who do not have unlimited bandwidth or a
                tutor on call.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="https://menyaneza.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white transition hover:brightness-110"
                  style={{ background: MENYA_ACCENT }}
                >
                  Visit Menya AI
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <span className="text-sm text-slate-ink">menyaneza.com</span>
              </div>
            </div>

            {/* Abstract product frame. Replaced by real screenshots when AVR
                supplies them — an invented interface would misrepresent it. */}
            <div
              className="relative overflow-hidden rounded-2xl border p-8 lg:p-10"
              style={{ borderColor: `${MENYA_ACCENT}33`, background: '#FFFFFF' }}
              aria-hidden="true"
            >
              <div className="space-y-4">
                <div className="h-3 w-24 rounded-full" style={{ background: `${MENYA_ACCENT}33` }} />
                <div className="rounded-xl bg-mist p-5">
                  <div className="h-2.5 w-3/4 rounded-full bg-navy/15" />
                  <div className="mt-2.5 h-2.5 w-1/2 rounded-full bg-navy/10" />
                </div>
                <div
                  className="ml-10 rounded-xl p-5"
                  style={{ background: `${MENYA_ACCENT}12` }}
                >
                  <div className="h-2.5 w-5/6 rounded-full" style={{ background: `${MENYA_ACCENT}55` }} />
                  <div className="mt-2.5 h-2.5 w-2/3 rounded-full" style={{ background: `${MENYA_ACCENT}33` }} />
                  <div className="mt-2.5 h-2.5 w-3/4 rounded-full" style={{ background: `${MENYA_ACCENT}22` }} />
                </div>
                <div className="rounded-xl bg-mist p-5">
                  <div className="h-2.5 w-2/3 rounded-full bg-navy/15" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
