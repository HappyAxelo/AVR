import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import ContactForm from '@/components/ContactForm'
import { Eyebrow } from '@/components/ui'
import { company } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Speak to Ampere Vision Rwanda about agricultural technology, artificial intelligence, engineering, research collaboration, investment or training.',
}

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy pt-36 pb-20 text-white lg:pt-44">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Eyebrow light>Contact</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-[length:var(--text-h1)] font-semibold leading-[1.05]">
            Tell Us What You Are Building.
          </h1>
          <p className="measure mt-6 text-lg leading-relaxed text-white/75">
            Whether you represent a cooperative, an institution, a research group or an investor,
            we would like to hear what you are working on.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-[88rem] gap-14 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10">
          <div>
            <h2 className="text-xl font-semibold text-navy">{company.legalName}</h2>
            <dl className="mt-8 space-y-6">
              <div className="flex gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
                <div>
                  <dt className="text-sm font-medium text-navy">Headquarters</dt>
                  <dd className="mt-1 text-slate-ink">{company.address}</dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
                <div>
                  <dt className="text-sm font-medium text-navy">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${company.email}`}
                      className="text-slate-ink underline-offset-4 hover:text-navy hover:underline"
                    >
                      {company.email}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
                <div>
                  <dt className="text-sm font-medium text-navy">Telephone</dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:+${company.phoneE164}`}
                      className="text-slate-ink underline-offset-4 hover:text-navy hover:underline"
                    >
                      {company.phone}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <p className="mt-10 border-t border-navy/10 pt-6 font-mono text-xs text-slate-ink/60">
              {company.linkedin}
            </p>
          </div>

          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
