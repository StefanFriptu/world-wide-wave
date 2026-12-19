export const siteConfig = {
  name: 'Tortuga Bytes',
  // Placeholder slogan (TBD) — swap this line anytime.
  slogan: 'Systems engineered for open water.',
  subtitle: 'Independent software & backend engineering.',
  about: [
    'Tortuga Bytes is a one-person software company rooted in an early obsession with how computers actually work — and the thrill of discovering torrents and peer-to-peer networks, the original pirates of the internet, long before distributed systems had corporate names.',
    'Today it exists to build calm, resilient software: backend services, APIs, and cloud infrastructure designed to stay steady when the weather turns rough.',
  ],
  experience: [
    {
      company: 'Trakt',
      role: 'Backend',
      period: 'Present',
      note: 'Core backend services and high-throughput APIs at global scale.',
    },
    {
      company: 'UiPath',
      role: 'Infrastructure, Kubernetes & Backends',
      period: 'Previously',
      note: 'Cloud-native platforms, Kubernetes orchestration, and distributed systems.',
    },
  ],
  contact: {
    email: 'hello@tortugabytes.dev',
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/',
  },
} as const;
