import type { Metadata } from 'next'
import { Eyebrow } from '@/components/ui'
import { company } from '@/lib/site'
import { dataProtection, has } from '@/lib/credentials'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Ampere Vision Rwanda Ltd collects, uses and protects personal data, and who to contact about it.',
}

/**
 * Written so every sentence is either true today or absent.
 *
 * Where AVR has not supplied a particular — the data protection officer's
 * name, the NCSA registration number, a retention period — the sentence is
 * omitted rather than shown with a placeholder. A privacy policy is a legal
 * statement: an unfinished one is worse than a shorter accurate one.
 */
export default function PrivacyPage() {
  const sections: { heading: string; body: string[] }[] = [
    {
      heading: 'Who we are',
      body: [
        `${dataProtection.controllerName} ("AVR", "we") is the data controller for personal data collected through this website. We are based at ${company.address}.`,
        ...(has(dataProtection.registrationNumber)
          ? [`Our data controller registration number is ${dataProtection.registrationNumber}.`]
          : []),
        ...(has(dataProtection.dataProtectionOfficer)
          ? [`Our data protection officer is ${dataProtection.dataProtectionOfficer}.`]
          : []),
        `For any question about your personal data, contact us at ${dataProtection.contactEmail}.`,
      ],
    },
    {
      heading: 'The law we work under',
      body: [`We process personal data in accordance with ${dataProtection.governingLaw}.`],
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
        'To respond to your enquiry and, where relevant, to plan and deliver the services you have asked about.',
        'To send you our newsletter, where you have confirmed that you want it.',
        'To keep a record of our business correspondence.',
      ],
    },
    {
      heading: 'Our lawful basis',
      body: [
        'For enquiries: your consent in submitting the form, together with our legitimate interest in replying to you.',
        'For the newsletter: your consent, confirmed by clicking the link in the confirmation email. We do not add anyone to our mailing list without that confirmation.',
      ],
    },
    {
      heading: 'Who else processes it',
      body: [
        'Supabase hosts our database and stores enquiries and newsletter subscriptions. Resend delivers our email. Netlify hosts this website.',
        'These providers process data on our instructions and for no other purpose. We do not sell personal data, and we do not share it for advertising.',
      ],
    },
    {
      heading: 'How long we keep it',
      body: [
        'We keep enquiries for as long as needed to deal with them and to maintain a record of our correspondence, and no longer.',
        'Newsletter subscriptions are kept until you unsubscribe. Every newsletter carries a one-click unsubscribe link, and unsubscribing takes effect immediately.',
      ],
    },
    {
      heading: 'Your rights',
      body: [
        'You may ask us for a copy of the personal data we hold about you, ask us to correct it if it is wrong, ask us to delete it, or object to how we are using it.',
        `To exercise any of these rights, contact ${dataProtection.contactEmail}. We will respond within the period the law requires.`,
        `If you believe we have handled your data improperly, you may complain to the ${dataProtection.supervisoryAuthority}.`,
      ],
    },
    {
      heading: 'Cookies and tracking',
      body: [
        'This website sets no advertising or tracking cookies.',
        'Our fonts are served from our own domain rather than a third party, so loading a page sends nothing to an external font provider.',
      ],
    },
    {
      heading: 'Drone operations and imagery',
      body: [
        'Our field operations capture aerial imagery of agricultural land. Where that imagery could identify a person or a private dwelling, we treat it as personal data under the law above.',
        'We fly under licences issued by the Rwanda Civil Aviation Authority and operate with the agreement of the landowner or cooperative whose land is being treated.',
      ],
    },
    {
      heading: 'Changes to this policy',
      body: [
        'We will update this page when our practices change, and will note the date of the change here.',
      ],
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
          <div className="space-y-11">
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
