export interface ExperienceLink {
  readonly label: string;
  readonly href: string;
  readonly title?: string;
}

export interface ExperienceEntry {
  readonly company: string;
  readonly href?: string;
  readonly role: string;
  readonly period: string;
  readonly note: string;
  readonly links?: ReadonlyArray<ExperienceLink>;
}

const experience: ReadonlyArray<ExperienceEntry> = [
  {
    company: 'Trakt',
    href: 'https://trakt.tv',
    role: 'Backend',
    period: 'Present',
    note: 'Core backend services and high-throughput APIs at global scale.',
  },
  {
    company: 'UiPath',
    role: 'Distributed Systems & AI',
    period: 'Previously',
    note: 'Distributed systems, big-data backend engineering, and software integrating AI as a native component.',
  },
  {
    company: 'TU Eindhoven',
    role: 'Applied ML & Binary Analysis',
    period: 'Research',
    note: 'Trained machine learning models to identify and classify white-box cryptographic functions in compiled binaries.',
    links: [
      {
        label: 'Paper: Learning white-box',
        href: 'https://research.tue.nl/p/en/studenttheses/learning-white-box',
        title:
          'Learning white-box: Applying machine learning to identify white-box related functions in binaries',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/StefanFriptu/learning-whitebox',
      },
    ],
  },
];

export const siteConfig = {
  name: 'Tortuga Bytes',
  legalName: 'Tortuga Bytes B.V.',
  url: 'https://tortugabytes.dev',
  title: 'Tortuga Bytes · Backend & AI Software Engineering',
  slogan: 'Systems engineered for open water.',
  description:
    'Tortuga Bytes is an independent software engineering practice building resilient backend services, high-throughput APIs and AI-native software.',
  ogImage: {
    path: '/og.jpg',
    width: 1200,
    height: 630,
    alt: 'A rocky island and sea stack at dusk, with surf breaking below a pale horizon.',
  },
  about: [
    'Tortuga Bytes is an independent software engineering practice shaped by an early fascination with how systems work beneath the surface.',
    'Today it builds calm, resilient backend services, high-throughput APIs, and AI-native software designed to hold steady under load.',
  ],
  experience,
  contact: {
    email: 'hello@tortugabytes.dev',
    github: 'https://github.com/StefanFriptu',
    linkedin: 'https://www.linkedin.com/in/psfriptu',
  },
} as const;
