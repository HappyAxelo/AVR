/**
 * Company facts used across the site.
 *
 * RULE: nothing unconfirmed is ever rendered.
 *
 * A value AVR has not supplied is `null`, and components skip null values
 * rather than printing a placeholder. Placeholder text such as "[CONFIRM]"
 * must never reach a page — `npm run build` scans the output and fails if it
 * does (see scripts/check-no-placeholders.mjs).
 *
 * Descriptions of AVR's own divisions, technologies and approach come from
 * the company's own brief, so they are treated as supplied facts. Figures
 * come from the pitch deck or the published paper. Registration numbers,
 * partner names and anything else not yet provided stays null.
 */

/** Null means "AVR has not confirmed this" — render nothing. */
export type Unconfirmed<T> = T | null

export const company = {
  legalName: 'Ampere Vision Rwanda Ltd',
  shortName: 'Ampere Vision Rwanda',
  tagline: 'African Engineering. Intelligent Impact.',
  city: 'Kigali, Rwanda',

  /**
   * Not yet established. The brief says 2023, but AVR has confirmed 2023 was
   * the ACEIoT incubation year, and the pitch deck implies the company itself
   * came later. Left null until AVR confirms the incorporation year.
   */
  founded: null as Unconfirmed<string>,

  email: 'amperevisionrwanda@gmail.com',
  phone: '0792 437 462',
  phoneE164: '250792437462',
  address: 'Nyarugenge District, Kigali, Rwanda',

  linkedin: null as Unconfirmed<string>,
} as const

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/technology', label: 'Technology' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/research', label: 'Research & Innovation' },
  { href: '/impact', label: 'Impact' },
  { href: '/news', label: 'News & Insights' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
] as const

export const divisions = [
  {
    slug: 'agricultural-robotics',
    title: 'Agricultural Robotics & Autonomous Systems',
    short: 'Agricultural Robotics',
    description:
      'Developing intelligent aerial systems and precision agricultural technologies to improve agricultural productivity, efficiency and operational precision.',
    capabilities: [
      'Agricultural drone spraying',
      'Precision agriculture',
      'Autonomous systems',
      'Drone fabrication and assembly',
      'Agricultural mapping',
      'Crop monitoring',
      'Remote sensing',
    ],
    href: '/solutions/agriculture',
  },
  {
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence & Digital Products',
    short: 'AI & Digital Products',
    description:
      'Building intelligent digital platforms that make artificial intelligence useful, accessible and practical.',
    capabilities: [
      'Educational AI',
      'Intelligent software',
      'Machine learning',
      'Computer vision',
      'AI-powered platforms',
      'Enterprise AI applications',
    ],
    href: '/solutions/education',
  },
  {
    slug: 'research-engineering',
    title: 'Research & Advanced Engineering',
    short: 'Research & Engineering',
    description:
      'Transforming scientific research and advanced engineering into practical technology solutions.',
    capabilities: [
      'Embedded AI',
      'Edge computing',
      'Robotics',
      'IoT systems',
      'Machine vision',
      'Autonomous control systems',
      'Technology prototyping',
    ],
    href: '/research',
  },
  {
    slug: 'training',
    title: 'Technology Training & Capacity Development',
    short: 'Training & Capacity',
    description:
      'Building technical capabilities through practical learning, engineering experimentation and technology training.',
    capabilities: [
      'Drone engineering',
      'AI and machine learning',
      'Embedded systems',
      'Robotics',
      'IoT',
      'Technical capacity development',
    ],
    href: '/solutions/training',
  },
] as const

/**
 * Development stage, required on every technology card, so a research
 * platform is never mistaken for a commercial product.
 */
export type Stage = 'Commercial' | 'Pilot' | 'Research' | 'Prototype'

export const technologies = [
  {
    slug: 'agricultural-drones',
    name: 'Agricultural Autonomous Drone Systems',
    stage: 'Commercial' as Stage,
    summary:
      'Drone spraying flown by RCAA-licensed pilots, applying crop protection with roughly half the chemical input of knapsack spraying.',
    capabilities: [
      'Precision spraying',
      'Flight planning',
      'Terrain-aware operation',
      'Application reporting',
    ],
    external: null as Unconfirmed<string>,
  },
  {
    slug: 'menya-ai',
    name: 'Menya AI',
    stage: 'Commercial' as Stage,
    summary:
      'An intelligent learning platform that makes AI-assisted education accessible and practical for students.',
    capabilities: ['Educational AI', 'Intelligent software', 'AI-powered learning platform'],
    external: 'https://menyaneza.com' as Unconfirmed<string>,
  },
  {
    slug: 'rinda',
    name: 'RINDA',
    stage: 'Research' as Stage,
    summary:
      'A research-oriented geospatial platform exploring malaria vector control and precision intervention.',
    capabilities: ['Geospatial intelligence', 'Environmental monitoring', 'Precision intervention research'],
    external: null as Unconfirmed<string>,
  },
  {
    slug: 'machine-vision',
    name: 'AI-Driven Machine Vision',
    stage: 'Research' as Stage,
    summary:
      'Real-time detection models underpinning targeted spraying and crop disease identification, published and peer-reviewed by IEEE.',
    capabilities: ['Object detection', 'Crop disease detection', 'Real-time inference', 'Edge deployment'],
    external: null as Unconfirmed<string>,
  },
  {
    slug: 'embedded-iot',
    name: 'Embedded AI and IoT Systems',
    stage: 'Prototype' as Stage,
    summary:
      'Low-power embedded computing and connected sensing for environments where cloud connectivity cannot be assumed.',
    capabilities: ['Edge computing', 'Sensor networks', 'Low-power design', 'Field telemetry'],
    external: null as Unconfirmed<string>,
  },
] as const

export const approach = [
  { step: '01', title: 'Identify', text: 'Understand real-world challenges and opportunities.' },
  { step: '02', title: 'Research', text: 'Apply scientific knowledge, data and engineering principles.' },
  { step: '03', title: 'Develop', text: 'Build intelligent systems, prototypes and technologies.' },
  { step: '04', title: 'Validate', text: 'Test performance, reliability, safety and practical value.' },
  { step: '05', title: 'Deploy', text: 'Commercialise and implement solutions that deliver measurable impact.' },
] as const

export const differentiators = [
  {
    title: 'African Engineering',
    text: 'Technologies developed with a working understanding of African challenges and operating conditions.',
  },
  {
    title: 'Research-Driven Innovation',
    text: 'Foundations in scientific research and engineering, including peer-reviewed publication.',
  },
  {
    title: 'Practical Technology',
    text: 'Solutions designed for real operating environments, not laboratory conditions.',
  },
  {
    title: 'Multidisciplinary Expertise',
    text: 'Artificial intelligence, robotics, embedded systems and IoT under one engineering team.',
  },
  {
    title: 'Responsible Innovation',
    text: 'Technology developed with attention to safety, privacy and societal value.',
  },
  {
    title: 'Strategic Collaboration',
    text: 'Working alongside businesses, institutions and research organisations.',
  },
] as const

export const impactAreas = [
  {
    title: 'Agriculture',
    text: 'Improving access to precision agricultural technologies for cooperatives and smallholders.',
  },
  { title: 'Education', text: 'Expanding access to personalised, AI-assisted learning.' },
  {
    title: 'Public Health',
    text: 'Exploring intelligent technologies for environmental monitoring and disease prevention.',
  },
  { title: 'Industry', text: 'Developing affordable machine vision and automation capabilities.' },
] as const

export const enquiryTypes = [
  'Agricultural Technology',
  'Artificial Intelligence',
  'Engineering and Robotics',
  'Research Collaboration',
  'Investment and Partnerships',
  'Training',
  'General Enquiry',
] as const

/**
 * Operating figures from AVR's pitch deck. Each states what it measures, so
 * none reads as a broader claim than it is.
 */
export const operatingFigures = [
  { value: '50%', label: 'lower spray cost per hectare than knapsack spraying' },
  { value: '107 ha', label: 'sprayed across Rwandan terrain' },
  { value: '120+', label: 'flight hours logged in the field' },
  { value: '3', label: 'cooperative partners' },
] as const
