import Hero from '@/components/home/Hero'
import Insights from '@/components/home/Insights'
import {
  Approach,
  Credibility,
  FeaturedTechnologies,
  FinalCTA,
  Impact,
  Partnerships,
  WhatWeDo,
  WhyUs,
} from '@/components/home/Sections'
import { company } from '@/lib/site'

export default function HomePage() {
  // Organisation markup, so search engines and AI assistants read the company
  // correctly rather than guessing from page copy.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.legalName,
    slogan: company.tagline,
    email: company.email,
    telephone: `+${company.phoneE164}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kigali',
      addressCountry: 'RW',
      streetAddress: company.address,
    },
    description:
      'A research-driven African deep-technology company developing artificial intelligence, autonomous systems, robotics and advanced engineering solutions.',
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Credibility />
      <WhatWeDo />
      <FeaturedTechnologies />
      <Approach />
      <WhyUs />
      <Impact />
      <Partnerships />
      <Insights />
      <FinalCTA />
    </>
  )
}
