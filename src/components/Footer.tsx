import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import NewsletterSignup from './NewsletterSignup'
import { company, nav, technologies } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo variant="light" />
            <p className="eyebrow mt-5 text-lime">{company.tagline}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              A research-driven African deep-technology company developing intelligent systems for
              agriculture, education, public health and industry.
            </p>
          </div>

          <nav aria-label="Pages">
            <h2 className="text-sm font-semibold text-white">Company</h2>
            <ul className="mt-4 space-y-2.5">
              {nav.slice(1).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-white/70 transition hover:text-lime">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Technology areas">
            <h2 className="text-sm font-semibold text-white">Technology</h2>
            <ul className="mt-4 space-y-2.5">
              {technologies.map((tech) => (
                <li key={tech.slug}>
                  <Link
                    href={`/technology#${tech.slug}`}
                    className="text-sm text-white/70 transition hover:text-lime"
                  >
                    {tech.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                <span>{company.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                <a href={`mailto:${company.email}`} className="transition hover:text-lime">
                  {company.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                <a href={`tel:+${company.phoneE164}`} className="transition hover:text-lime">
                  {company.phone}
                </a>
              </li>
            </ul>
            {company.linkedin && (
              <a
                href={company.linkedin}
                className="mt-4 inline-block text-sm text-white/60 underline transition hover:text-lime"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-10">
          <h2 className="text-sm font-semibold text-white">News and insights</h2>
          <div className="mt-3 max-w-md">
            <NewsletterSignup />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {process.env.BUILD_YEAR} {company.legalName}. {company.city}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms and conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
