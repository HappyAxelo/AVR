/**
 * Verifiable achievements: publications, awards, licences and registrations,
 * intellectual property and data protection particulars.
 *
 * RULE: nothing unconfirmed is ever rendered.
 *
 * Unsupplied values are `null` and unsupplied records are simply absent from
 * their array, so a page renders what exists and silently omits the rest.
 * Placeholder text must never reach the site — the build fails if it does.
 *
 * Why this matters more here than elsewhere: a licence number, a data
 * controller registration and an IP filing are all matters of public record.
 * Publishing one without a reference is an unverifiable assertion, and for
 * intellectual property it is a legal exposure rather than a credential.
 */

export type Unconfirmed<T> = T | null

export interface Publication {
  title: string
  authors: string[]
  venue: string
  venueLocation: Unconfirmed<string>
  date: string
  isoDate: string
  doi: string
  url: string
  publisher: string
  pages: Unconfirmed<string>
  abstract: string
  keywords: string[]
}

/** Verified directly against IEEE Xplore. */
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
    isoDate: '2025-10-21',
    doi: '10.1109/IMAS66694.2025.11387712',
    url: 'https://ieeexplore.ieee.org/document/11387712',
    publisher: 'IEEE',
    pages: '1–6',
    abstract:
      'Agriculture remains the backbone of Rwanda’s economy, yet it faces significant challenges due to inefficient traditional practices, delayed disease detection, and excessive use of inputs like water and pesticides. This work proposes the design and development of a computer vision-based drone system aimed at transforming traditional agriculture into a more efficient, data-driven and sustainable practice. By combining artificial intelligence, the Internet of Things and computer vision, the system provides real-time crop monitoring, disease detection, health assessment and precision spraying, using lightweight deep learning models optimised for edge devices so that image processing and decision-making happen onboard.',
    keywords: [
      'Deep learning',
      'Computer vision',
      'Convolutional Neural Networks',
      'Internet of Things',
      'Precision agriculture',
      'Real-time systems',
    ],
  },
]

/**
 * Figures the paper reports for the system it proposes. Framed as study
 * results rather than operational outcomes, because that is what they are.
 */
export const publishedFindings = [
  {
    value: '98%',
    claim: 'detection accuracy reported for the proposed model',
    context: 'Under the conditions described in the IMAS 2025 paper',
  },
  {
    value: 'MobileNet V2',
    claim: 'among the architectures the work builds on',
    context: 'Alongside GRU networks and CNN-DFLC, chosen for edge deployment',
  },
]

export interface Award {
  name: string
  result: string
  value: Unconfirmed<string>
  year: string
  body: string
}

export const awards: Award[] = [
  {
    name: 'AYuTe Africa Challenge Rwanda',
    result: 'Second runner-up',
    value: '15,000,000 RWF',
    year: '2025',
    body: 'AYuTe Africa',
  },
  {
    name: 'ACEIoT incubation — Startups Capital',
    result: 'Grant winner',
    value: 'USD 5,000',
    year: '2023',
    body: 'African Centre of Excellence in Internet of Things',
  },
]

export interface Registration {
  label: string
  detail: string
  authority: string
  /** Shown only once AVR supplies it. */
  reference: Unconfirmed<string>
}

/**
 * Authorisations AVR has stated it holds. The authorisation and the issuing
 * authority are published; the reference number appears only when supplied,
 * and the table hides that column entirely until at least one exists.
 */
export const registrations: Registration[] = [
  {
    label: 'Commercial drone operation',
    detail: 'Licensed pilots operating commercially',
    authority: 'Rwanda Civil Aviation Authority (RCAA)',
    reference: null,
  },
  {
    label: 'Beyond Visual Line of Sight (BVLOS)',
    detail: 'Authorised to operate beyond visual line of sight',
    authority: 'Rwanda Civil Aviation Authority (RCAA)',
    reference: null,
  },
  {
    label: 'Agricultural technology recognition',
    detail: 'Recognised for agricultural drone operations',
    authority: 'Ministry of Agriculture and Animal Resources (MINAGRI)',
    reference: null,
  },
]

export interface IntellectualProperty {
  kind: 'Patent' | 'Utility model' | 'Trademark' | 'Copyright'
  title: string
  status: string
  authority: string
  reference: string
  year: string
}

/**
 * Empty until AVR supplies register, number, status and date for each
 * filing. The terms page omits the IP table entirely while this is empty.
 */
export const intellectualProperty: IntellectualProperty[] = []

/** Data controller particulars for the privacy policy. */
export const dataProtection = {
  controllerName: 'Ampere Vision Rwanda Ltd',
  /** Falls back to the general company address while unset. */
  contactEmail: 'amperevisionrwanda@gmail.com',
  dataProtectionOfficer: null as Unconfirmed<string>,
  registrationNumber: null as Unconfirmed<string>,
  governingLaw:
    'Law No. 058/2021 of 13/10/2021 relating to the protection of personal data and privacy (Rwanda)',
  supervisoryAuthority: 'National Cyber Security Authority (NCSA)',
} as const

/** True when a value exists and is safe to render. */
export function has<T>(value: Unconfirmed<T> | undefined): value is T {
  return value !== null && value !== undefined && String(value).trim() !== ''
}
