import type { Metadata } from 'next'
import { Eyebrow } from '@/components/ui'
import { company } from '@/lib/site'
import { dataProtection } from '@/lib/credentials'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Ampere Vision Rwanda Ltd collects, uses and protects personal data, and who to contact about it.',
  robots: { index: true, follow: true },
}

/**
 * Drafted to the structure Rwandan data protection law expects, with the
 * company-specific particulars left as [CONFIRM]. This is a working draft,
 * not legal advice: AVR should have it reviewed before launch, and the
 * banner at the top says so rather than hiding it.
 */
export default function PrivacyPage() {
  const sections = [
    {
      heading: 'Who we are',
      body: [
        `${dataProtection.controllerName} ("AVR", "we") is the data controller for personal data collected through this website. We are registered in Rwanda and based at ${company.address}.`,
        `Data controller registration: ${dataProtection.registrationNumber}`,
        `Data protection contact: ${dataProtection.dataProtectionOfficer}, ${dataProtection.contactEmail}`,
      ],
    },
    {
      heading: 'The law we work under',
      body: [
        `We process personal data in accordance with ${dataProtection.governingLaw}.`,
      ],
    },
    {
      heading: 'What we collect',
      body: [
        'When you submit an enquiry we collect the name, organisation, email address, telephone number, subject and message you provide, together with the enquiry category you select.',
        'When you subscribe to our newsletter we collect your email address.',
        'For agricultural enquiries we may also collect the location, crop type and area of land you tell us about.',
        'We do not collect special categories of personal data through this website, and we ask that you do not send them to us.',
      ],
    },
    {
      heading: 'Why we collect it',
      body: [
        'To respond to your enquiry and, where relevant, to plan and deliver services you have asked about.',
        'To send you our newsletter, where you have confirmed that you want it.',
        'To keep records of our business correspondence.',
      ],
    },
    {
      heading: 'Our lawful basis',
      body: [
        'For enquiries: your consent in submitting the form, and our legitimate interest in replying to you.',
        'For the newsletter: your consent, confirmed by clicking the link in the confirmation email. We do not add anyone to our mailing list without that confirmation.',
      ],
    },
    {
      heading: 'Who else processes it',
      body: [
        'Supabase, which hosts our database and stores enquiries and subscriptions.',
        'Resend, which delivers our email.',
        'Netlify, which hosts this website.',
        'These providers process data on our instructions. We do not sell personal data, and we do not share it for advertising. [CONFIRM whether any provider stores data outside Rwanda and whether a transfer mechanism is required]',
      ],
    },
    {
      heading: 'How long we keep it',
      body: [
        'Enquiries are retained for [CONFIRM retention period] and then deleted.',
        'Newsletter subscriptions are retained until you unsubscribe. Every newsletter contains a one-click unsubscribe link, and unsubscribing takes effect immediately.',
      ],
    },
    {
      heading: 'Your rights',
      body: [
        'You may ask us for a copy of the personal data we hold about you, ask us to correct it if it is wrong, ask us to delete it, or object to how we are using it.',
        `To exercise any of these rights, contact ${dataProtection.contactEmail}. We will respond within the period the law requires.`,
        'If you believe we have handled your data improperly, you may complain to the National Cyber Security Authority.',
      ],
    },
    {
      heading: 'Cookies and analytics',
      body: [
        'This website sets no advertising or tracking cookies. Fonts are served from our own domain rather than a third party, so loading a page sends nothing to an external font provider.',
        '[CONFIRM before launch: whether analytics will be added. If so, this section must say which tool, what it stores, and how to opt out.]',
      ],
    },
    {
      heading: 'Drone operations and imagery',
      body: [
        'Our field operations capture aerial imagery of agricultural land. Where imagery could identify a person or a private dwelling, we handle it as personal data under the law above.',
        '[CONFIRM operational detail: imagery retention, who it is shared with, and how landowner consent is recorded]',
      ],
    },
    {
      heading: 'Changes',
      body: ['We will update this page when our practices change, and will note the date of the change here.'],
    },
  ]

  return (
    <>
      <section className="bg-navy pt-36 pb-16 text-white lg:pt-44">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <Eyebrow light>Legal</Eyebrow>
          <h1 className="mt-5 text-[length:var(--text-h1)] font-semibold leading-[1.05]">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 lg:px-10">
          <div className="rounded-xl border border-lime/50 bg-lime/10 p-5">
            <p className="text-sm leading-relaxed text-navy">
              <strong>Draft pending legal review.</strong> This policy follows the structure
              Rwandan data protection law requires, but the particulars marked{' '}
              <code className="font-mono text-xs">[CONFIRM]</code> must be completed and the whole
              document reviewed by a qualified adviser before launch. It is not legal advice.
            </p>
          </div>

          <div className="mt-12 space-y-11">
            {sections.map((s) => (
              <section key={s.heading}>
                <h2 className="text-xl font-semibold text-navy">{s.heading}</h2>
                <div className="mt-3 space-y-3">
                  {s.body.map((p, i) => (
                    <p key={i} className="leading-relaxed text-slate-ink">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
