/**
 * Verifiable achievements: publications, awards, licences, registrations and
 * intellectual property.
 *
 * Structured rather than written into page copy, so each record is stored
 * once, rendered consistently, and can be extended as AVR accumulates more.
 *
 * Rule for this file: every entry is either independently checkable (a DOI,
 * a registration number, a public award) or carries a [CONFIRM] marker. The
 * brief forbids inventing achievements, and an unverifiable claim on a page
 * aimed at investors and ministries is worse than no claim at all.
 */

export interface Publication {
  title: string
  authors: string[]
  venue: string
  venueLocation?: string
  date: string
  year: string
  doi: string
  url: string
  publisher: string
  isbn?: string[]
  pages?: string
  abstract: string
  keywords: string[]
  /** Verified against IEEE Xplore, or awaiting confirmation. */
  verified: boolean
}

/**
 * Verified directly against IEEE Xplore on 11 December 2026.
 * Note the published title lowercases "irrigation" — reproduced exactly.
 */
export const publications: Publication[] = [
  {
    title:
      'Real-Time Deep Learning-Based Aerial System for Targeted Pesticide Spraying, irrigation and Crop Disease Detection',
    authors: [
      'Muyombano Happy Axel',
      'Kagwesage Anne Marie',
      'Hanyurwimfura Damien',
      'James Rwigema',
      'Niyomugenga Grace',
      'Nshimiyimuremyi Jean Baptiste',
    ],
    venue: '2025 IEEE International Microwave and Antenna Symposium (IMAS)',
    venueLocation: 'Nairobi, Kenya',
    date: '21 October 2025',
    year: '2025',
    doi: '10.1109/IMAS66694.2025.11387712',
    url: 'https://ieeexplore.ieee.org/document/11387712',
    publisher: 'IEEE',
    isbn: ['979-8-3315-4907-7 (Electronic)', '979-8-3315-4908-4 (Print on Demand)'],
    pages: '1–6',
    abstract:
      'Agriculture remains the backbone of Rwanda’s economy, yet it faces significant challenges due to inefficient traditional practices, delayed disease detection, and excessive use of inputs like water and pesticides. This project proposes the design and development of a computer vision-based drone system aimed at transforming traditional agriculture into a more efficient, data-driven, and sustainable practice. By leveraging Artificial Intelligence, the Internet of Things and computer vision, the drone provides real-time crop monitoring, disease detection, health assessment and precision spraying. The system integrates lightweight deep learning models optimised for edge devices to allow onboard, real-time image processing and decision-making.',
    keywords: [
      'Deep learning',
      'Computer vision',
      'Convolutional Neural Networks',
      'Internet of Things',
      'Precision agriculture',
      'Real-time systems',
    ],
    verified: true,
  },
]

/**
 * Figures the paper reports for the proposed system. Stated as reported in
 * the publication — not as a field-measured operational result, which they
 * are not.
 */
export const publishedFindings = [
  {
    value: '98%',
    claim: 'detection accuracy reported for the proposed model',
    context: 'Under the conditions described in the IMAS 2025 paper',
  },
  {
    value: 'MobileNet V2',
    claim: 'among the architectures the work draws on',
    context: 'Alongside GRU networks and CNN-DFLC, chosen for edge deployment',
  },
]

export interface Award {
  name: string
  result: string
  value?: string
  year: string
  body: string
  verified: boolean
}

export const awards: Award[] = [
  {
    name: 'AYuTe Africa Challenge Rwanda',
    result: 'Second runner-up',
    value: '15,000,000 RWF',
    year: '2025',
    body: 'AYuTe Africa',
    verified: true,
  },
  {
    name: 'ACEIoT incubation — Startups Capital',
    result: 'Grant winner',
    value: 'USD 5,000',
    year: '[CONFIRM year]',
    body: 'African Centre of Excellence in Internet of Things',
    verified: true,
  },
]

export interface Registration {
  label: string
  detail: string
  authority: string
  /** Registration or licence number, where AVR has supplied one. */
  reference: string
  verified: boolean
}

/**
 * Licences, authorisations and statutory registrations.
 *
 * AVR has indicated it holds a data controller registration and registered
 * intellectual property. Reference numbers are required before any of these
 * are published: a compliance claim without a number is not checkable, and
 * both Rwandan data protection law and IP registers are public.
 */
export const registrations: Registration[] = [
  {
    label: 'Commercial drone operation',
    detail: 'Licensed pilots operating commercially',
    authority: 'Rwanda Civil Aviation Authority (RCAA)',
    reference: '[CONFIRM licence number]',
    verified: false,
  },
  {
    label: 'Beyond Visual Line of Sight (BVLOS)',
    detail: 'Authorised to operate beyond visual line of sight',
    authority: 'Rwanda Civil Aviation Authority (RCAA)',
    reference: '[CONFIRM authorisation reference and exact wording]',
    verified: false,
  },
  {
    label: 'Agricultural technology recognition',
    detail: 'Recognised for agricultural drone operations',
    authority: 'Ministry of Agriculture and Animal Resources (MINAGRI)',
    reference: '[CONFIRM nature of recognition]',
    verified: false,
  },
  {
    label: 'Data controller registration',
    detail: 'Registered as a data controller under Rwandan data protection law',
    authority: 'National Cyber Security Authority (NCSA)',
    reference: '[CONFIRM registration number and date]',
    verified: false,
  },
  {
    label: 'Company registration',
    detail: 'Registered company',
    authority: 'Rwanda Development Board (RDB)',
    reference: '[CONFIRM TIN / company code]',
    verified: false,
  },
]

export interface IntellectualProperty {
  kind: 'Patent' | 'Utility model' | 'Trademark' | 'Copyright' | 'Trade secret'
  title: string
  status: string
  authority: string
  reference: string
  year: string
}

/**
 * AVR has indicated it holds intellectual property. Nothing is published
 * here until the register, number and status are supplied: an unsupported
 * IP claim is a legal exposure, not a credential.
 */
export const intellectualProperty: IntellectualProperty[] = [
  {
    kind: 'Patent',
    title: '[CONFIRM title of filing]',
    status: '[CONFIRM — filed / pending / granted]',
    authority: 'Rwanda Development Board (RDB) — Office of the Registrar General',
    reference: '[CONFIRM application or grant number]',
    year: '[CONFIRM]',
  },
  {
    kind: 'Trademark',
    title: 'Ampere Vision Rwanda [CONFIRM — and whether Menya AI is separately registered]',
    status: '[CONFIRM]',
    authority: 'Rwanda Development Board (RDB)',
    reference: '[CONFIRM registration number]',
    year: '[CONFIRM]',
  },
]

/** Data controller details, required on the privacy policy by law. */
export const dataProtection = {
  controllerName: 'Ampere Vision Rwanda Ltd',
  /** The named individual accountable for data protection. */
  dataProtectionOfficer: '[CONFIRM name and job title]',
  contactEmail: '[CONFIRM data protection contact email]',
  registrationNumber: '[CONFIRM NCSA data controller registration number]',
  governingLaw:
    'Law No. 058/2021 of 13/10/2021 relating to the protection of personal data and privacy (Rwanda)',
} as const
