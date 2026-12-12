/**
 * Solution areas and technology categories.
 *
 * Content comes from AVR's own brief, so it is treated as supplied. Each
 * capability carries a status, because the brief is explicit that
 * established services must be distinguishable from work still in
 * development — a visitor should never have to guess which is which.
 */

import type { Stage } from './site'

export interface Capability {
  name: string
  text: string
  status: Stage
}

export interface Solution {
  slug: string
  sector: string
  title: string
  lede: string
  overview: string[]
  capabilities: Capability[]
  /** Clip in /public/media, shown if present. */
  media: string | null
  mediaPoster: string | null
  mediaAlt: string | null
}

export const solutions: Solution[] = [
  {
    slug: 'agriculture',
    sector: 'Agriculture',
    title: 'Precision agriculture, flown and supported in Rwanda',
    lede: 'Drone spraying and agricultural intelligence for cooperatives, estates and smallholders.',
    overview: [
      'Knapsack spraying loses a large share of every tank to drift, and on terraced ground it is slow, physically punishing and hard to apply evenly. Aerial application puts the product on the crop instead of the air, and covers steep land at a pace a walking team cannot match.',
      'We bring the aircraft, the licensed pilots and the maintenance. The cooperative or farm brings the land and chooses the product. Each flight is planned against a mapped plot and recorded, so there is a written account of what was applied and where.',
    ],
    capabilities: [
      {
        name: 'Drone spraying',
        text: 'Targeted application of crop protection products, calibrated to the crop and the target pest.',
        status: 'Commercial',
      },
      {
        name: 'Fertiliser and biopesticide application',
        text: 'Even coverage across terraced and flat ground.',
        status: 'Commercial',
      },
      {
        name: 'Larviciding',
        text: 'Treatment of standing water and breeding sites that are difficult to reach on foot.',
        status: 'Commercial',
      },
      {
        name: 'Agricultural mapping',
        text: 'GPS-mapped plots and flight paths planned around terrain.',
        status: 'Commercial',
      },
      {
        name: 'Crop monitoring and remote sensing',
        text: 'Aerial survey of crop condition across a holding.',
        status: 'Pilot',
      },
      {
        name: 'Agricultural data intelligence',
        text: 'Turning survey imagery into decisions a farm manager can act on.',
        status: 'Research',
      },
      {
        name: 'Drone integration and maintenance',
        text: 'Aircraft calibrated, repaired and supported in-country rather than air-freighted abroad.',
        status: 'Commercial',
      },
    ],
    media: '/media/spray-demo.mp4',
    mediaPoster: '/media/spray-demo-poster.jpg',
    mediaAlt: 'An AVR drone spraying a field in Rwanda',
  },
  {
    slug: 'education',
    sector: 'Education',
    title: 'Making artificial intelligence useful in a classroom',
    lede: 'Intelligent learning technology, built for students who do not have a tutor on call.',
    overview: [
      'Access to good teaching is uneven. Software cannot replace a teacher, but it can give a student somewhere to ask the question they were too slow or too shy to ask in class, and it can do that at any hour and at no marginal cost.',
      'Menya AI is our educational platform. It is a product in its own right, developed and maintained by Ampere Vision Rwanda.',
    ],
    capabilities: [
      { name: 'Educational AI', text: 'Learning support that adapts to the student.', status: 'Commercial' },
      { name: 'Intelligent software', text: 'Practical applications rather than demonstrations.', status: 'Commercial' },
      { name: 'Machine learning', text: 'Models trained for the task at hand.', status: 'Commercial' },
      { name: 'AI-powered platforms', text: 'Hosted services that institutions can adopt.', status: 'Pilot' },
    ],
    media: null,
    mediaPoster: null,
    mediaAlt: null,
  },
  {
    slug: 'industry',
    sector: 'Industry',
    title: 'Machine vision and automation that a local manufacturer can afford',
    lede: 'Inspection and embedded intelligence built for real production lines.',
    overview: [
      'Industrial vision systems are usually priced for factories far larger than most in the region. The underlying techniques — detection, classification, measurement from a camera feed — do not have to be expensive, particularly when the model runs on an embedded board rather than a workstation.',
      'We build inspection and automation around the equipment a plant already has, rather than requiring it to be replaced.',
    ],
    capabilities: [
      { name: 'Machine vision', text: 'Detection and classification from camera feeds.', status: 'Research' },
      { name: 'Automated quality inspection', text: 'Catching defects without stopping the line.', status: 'Research' },
      { name: 'Industrial AI', text: 'Models applied to production and process data.', status: 'Research' },
      { name: 'Embedded intelligence', text: 'Inference on low-power hardware at the point of work.', status: 'Prototype' },
    ],
    media: null,
    mediaPoster: null,
    mediaAlt: null,
  },
  {
    slug: 'public-health',
    sector: 'Public Health & Environment',
    title: 'Geospatial intelligence for environmental and public health work',
    lede: 'Research into where to intervene, and how to reach it.',
    overview: [
      'Mosquito breeding sites are often in places a ground team cannot easily reach or systematically find. Treating them well depends first on knowing where they are, which is a mapping problem before it is a spraying one.',
      'This is research work. RINDA, our geospatial platform for malaria vector control, is under development and is not a commercial service.',
    ],
    capabilities: [
      { name: 'Geospatial intelligence', text: 'Mapping habitat and intervention areas.', status: 'Research' },
      { name: 'Environmental monitoring', text: 'Aerial survey of standing water and land condition.', status: 'Research' },
      { name: 'Research-oriented drone applications', text: 'Flights designed to answer a research question.', status: 'Research' },
      { name: 'Precision intervention research', text: 'Studying where targeted treatment is most effective.', status: 'Research' },
    ],
    media: null,
    mediaPoster: null,
    mediaAlt: null,
  },
  {
    slug: 'training',
    sector: 'Training',
    title: 'Building the engineering skills the work depends on',
    lede: 'Practical training in drones, embedded systems and applied AI.',
    overview: [
      'Equipment supported in-country needs engineers in-country. Training is not a side activity for us: it is how the capability to maintain and extend this technology gets built where it is used.',
      'Programmes are hands-on, run on working equipment rather than simulations.',
    ],
    capabilities: [
      { name: 'Drone engineering', text: 'Assembly, calibration, maintenance and safe operation.', status: 'Commercial' },
      { name: 'AI and machine learning', text: 'Applied model development, not theory alone.', status: 'Commercial' },
      { name: 'Embedded systems', text: 'Working with constrained hardware.', status: 'Commercial' },
      { name: 'Robotics and IoT', text: 'Control systems and connected sensing.', status: 'Commercial' },
    ],
    media: '/media/drone-intro.mp4',
    mediaPoster: '/media/drone-intro-poster.jpg',
    mediaAlt: 'AVR engineers working with drone equipment',
  },
]

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug)
}

/** Technology categories for the Technology page. */
export const technologyCategories = [
  {
    slug: 'autonomous-aerial-systems',
    name: 'Autonomous Aerial Systems',
    overview:
      'Multirotor aircraft configured for agricultural payloads, flown under RCAA licence over terrain that is rarely flat.',
    applications: ['Crop protection spraying', 'Fertiliser application', 'Larviciding', 'Aerial survey'],
    stage: 'Commercial' as Stage,
  },
  {
    slug: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    overview:
      'Models built for specific decisions — what to spray, where a disease has taken hold, what a student has not yet understood.',
    applications: ['Crop disease detection', 'Educational AI', 'Decision support'],
    stage: 'Commercial' as Stage,
  },
  {
    slug: 'embedded-computing',
    name: 'Embedded Computing',
    overview:
      'Computing that runs on the aircraft or the device, so a decision does not wait on a network connection that may not exist.',
    applications: ['Onboard inference', 'Flight control integration', 'Field telemetry'],
    stage: 'Prototype' as Stage,
  },
  {
    slug: 'robotics',
    name: 'Robotics',
    overview:
      'Control systems for machines that must operate predictably outdoors, where conditions change between one pass and the next.',
    applications: ['Autonomous control', 'Payload actuation', 'Flight path execution'],
    stage: 'Pilot' as Stage,
  },
  {
    slug: 'computer-vision',
    name: 'Computer Vision',
    overview:
      'Detection and classification under field lighting, from a moving platform — the conditions a laboratory dataset rarely represents.',
    applications: ['Disease identification', 'Target detection for spraying', 'Quality inspection'],
    stage: 'Research' as Stage,
  },
  {
    slug: 'internet-of-things',
    name: 'Internet of Things',
    overview:
      'Sensing networks for environments with intermittent power and connectivity.',
    applications: ['Environmental sensing', 'Equipment telemetry', 'Remote monitoring'],
    stage: 'Prototype' as Stage,
  },
  {
    slug: 'geospatial-intelligence',
    name: 'Geospatial Intelligence',
    overview:
      'Tying observation to accurate position, so a result can be returned to the exact place it came from.',
    applications: ['Plot mapping', 'Flight planning', 'Vector habitat analysis'],
    stage: 'Research' as Stage,
  },
  {
    slug: 'digital-platforms',
    name: 'Digital Platforms',
    overview:
      'The software people actually use: booking, reporting, and the learning platform behind Menya AI.',
    applications: ['Menya AI', 'Operations and reporting', 'Client-facing services'],
    stage: 'Commercial' as Stage,
  },
] as const
