import type { Metadata } from 'next'
import { Eyebrow } from '@/components/ui'
import { company } from '@/lib/site'
import { intellectualProperty } from '@/lib/credentials'

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description:
    'Terms governing use of the Ampere Vision Rwanda website, including intellectual property and limits on the information published here.',
}

export default function TermsPage() {
  return (
    <>
      <section className="bg-navy pt-36 pb-16 text-white lg:pt-44">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Eyebrow light>Legal</Eyebrow>
          <h1 className="mt-5 text-[length:var(--text-h1)] font-semibold leading-[1.05]">
            Terms and Conditions
          </h1>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 lg:px-10">
          <div className="rounded-xl border border-lime/50 bg-lime/10 p-5">
            <p className="text-sm leading-relaxed text-navy">
              <strong>Draft pending legal review.</strong> Items marked{' '}
              <code className="font-mono text-xs">[CONFIRM]</code> must be completed, and the
              document reviewed by a qualified adviser, before launch.
            </p>
          </div>

          <div className="mt-12 space-y-11">
            <section>
              <h2 className="text-xl font-semibold text-navy">These terms</h2>
              <p className="mt-3 leading-relaxed text-slate-ink">
                This website is operated by {company.legalName}, {company.address}. By using it
                you accept these terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-navy">Intellectual property</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-slate-ink">
                <p>
                  The content of this website — text, design, graphics, photography, video and
                  software — belongs to {company.legalName} or is used with permission. You may
                  read and share it, but you may not reproduce it commercially, or present it as
                  your own, without written consent.
                </p>
                <p>
                  Our published research remains subject to the rights of its publisher. The IMAS
                  2025 paper is © IEEE; please cite it by DOI rather than reproducing the text.
                </p>
                <p>
                  Technical designs, drone configurations, trained models and source code
                  developed by AVR are proprietary and are not licensed by publication on this
                  site.
                </p>
              </div>

              <div className="mt-6 overflow-x-auto rounded-xl border border-navy/12">
                <table className="w-full min-w-[34rem] text-left text-sm">
                  <thead className="border-b border-navy/10 bg-mist">
                    <tr>
                      {['Type', 'Subject', 'Status', 'Reference'].map((h) => (
                        <th key={h} className="px-5 py-3 font-semibold text-navy">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {intellectualProperty.map((ip) => (
                      <tr key={ip.kind + ip.title} className="border-b border-navy/5 last:border-0">
                        <td className="px-5 py-3 font-medium text-navy">{ip.kind}</td>
                        <td className="px-5 py-3 text-slate-ink">{ip.title}</td>
                        <td className="px-5 py-3 text-slate-ink">{ip.status}</td>
                        <td className="px-5 py-3 font-mono text-xs text-slate-ink/70">
                          {ip.reference}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-slate-ink/60">
                Registered rights are listed only once the register, number and status are
                confirmed. An unsupported claim of registered IP is a legal exposure rather than
                a credential, so nothing appears above until it can be verified.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-navy">Accuracy of information</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-slate-ink">
                <p>
                  We describe technologies at different stages of development, and each is
                  labelled accordingly. A platform marked as research or prototype is not a
                  commercially available product, and nothing on this site should be read as a
                  warranty of performance.
                </p>
                <p>
                  Figures drawn from our published research are results reported under the
                  conditions described in that paper. They are not guarantees of what will be
                  achieved on any particular farm.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-navy">Services and operations</h2>
              <p className="mt-3 leading-relaxed text-slate-ink">
                Drone operations are carried out under licences issued by the Rwanda Civil
                Aviation Authority and are subject to weather, airspace and safety constraints.
                Service terms, pricing and liability are governed by a separate written agreement
                with each client, not by this website. [CONFIRM reference to standard service
                agreement]
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-navy">External links</h2>
              <p className="mt-3 leading-relaxed text-slate-ink">
                This site links to third-party resources, including IEEE Xplore and Menya AI. We
                are not responsible for their content or their terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-navy">Governing law</h2>
              <p className="mt-3 leading-relaxed text-slate-ink">
                These terms are governed by the laws of the Republic of Rwanda. [CONFIRM dispute
                resolution and jurisdiction clause]
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  )
}
