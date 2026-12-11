import type { Metadata } from 'next'

// Fonts are self-hosted via Fontsource rather than fetched from Google at
// build time. next/font/google needs network access during every build,
// which makes the build fragile; these ship as npm packages, so the build is
// deterministic, visitors make no third-party request, and nothing is sent
// to Google when someone loads the site.
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/600.css'
import '@fontsource/space-grotesk/700.css'
import '@fontsource-variable/inter'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'

import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { company } from '@/lib/site'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://amperevisionrwanda.netlify.app'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${company.legalName} — ${company.tagline}`,
    template: `%s — ${company.shortName}`,
  },
  description:
    'Ampere Vision Rwanda develops intelligent technologies across artificial intelligence, autonomous systems, robotics and advanced engineering to solve real-world challenges.',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: SITE_URL,
    siteName: company.shortName,
    title: `${company.legalName} — ${company.tagline}`,
    description:
      'A research-driven African deep-technology company building intelligent systems for agriculture, education, public health and industry.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${company.legalName} — ${company.tagline}`,
    description:
      'A research-driven African deep-technology company building intelligent systems for agriculture, education, public health and industry.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
