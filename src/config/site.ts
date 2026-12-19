export interface Voyage {
  company: string;
  role: string;
  period: string;
  status: string;
  tag: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface Capability {
  id: string;
  icon: 'compass' | 'helm' | 'waves' | 'anchor';
  title: string;
  subtitle: string;
  description: string;
  points: string[];
}

export const siteConfig = {
  companyName: 'Tortuga Bytes',
  shortTag: 'TB',
  founderRole: 'Independent Software & Systems Engineer',
  locationNote: 'Independent Studio · Operating Worldwide',
  heroEyebrow: 'TORTUGA BYTES // INDEPENDENT SOFTWARE STUDIO',
  defaultSlogan: 'Safe harbor for distributed systems.',
  /**
   * Draft slogan candidates — cycle through them right in the hero UI,
   * then set `defaultSlogan` and flip `enableSloganSwitcher` to `false` once locked in.
   */
  sloganCandidates: [
    'Safe harbor for distributed systems.',
    'Charting resilient backends across uncharted digital seas.',
    'Heavy-weather infrastructure & high-throughput backends.',
    'Independent systems engineering — forged on the open net.',
    'From raw packets to production fleets.',
  ],
  enableSloganSwitcher: true,
  heroIntro:
    'A one-person software engineering studio building resilient backends, cloud-native infrastructure, and Kubernetes platforms — shaped by years at UiPath and current work powering Trakt’s backend.',
  /**
   * Placeholder contact links — update these with your real details before deploying.
   */
  contact: {
    email: 'hello@tortugabytes.dev',
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/',
  },
  navLinks: [
    { label: 'Origin', href: '#origin' },
    { label: 'Voyages', href: '#voyages' },
    { label: 'Craft', href: '#craft' },
    { label: 'Harbor', href: '#harbor' },
  ],
  manifestTelemetry: [
    { label: 'VESSEL', value: 'One-Person Engineering Studio' },
    { label: 'CURRENT PORT', value: 'Trakt — Backend Engineering' },
    { label: 'PRIOR FLEET', value: 'UiPath — Infra, K8s & Backends' },
    { label: 'ORIGIN SIGNAL', value: 'Early PCs, P2P & BitTorrent' },
  ],
  coreStack: [
    'Distributed Backends',
    'Kubernetes',
    'Cloud Infrastructure',
    'High-Throughput APIs',
    'PostgreSQL & Redis',
    'Go / Python / Ruby / TS / .NET',
    'CI/CD & Observability',
    'System Architecture',
  ],
  voyages: [
    {
      company: 'Trakt',
      role: 'Backend Engineer',
      period: 'Present',
      status: 'UNDERWAY',
      tag: 'VOYAGE 03',
      summary:
        'Building and scaling the backend services behind a global platform trusted by millions of TV and film fans to track, discover, and sync their watch history across devices and third-party apps.',
      highlights: [
        'High-throughput API design and backend service reliability at consumer scale.',
        'Performance tuning, caching strategies, and resilient data workflows.',
        'Supporting a thriving ecosystem of connected apps and integrations.',
      ],
      stack: ['Backend APIs', 'Distributed Systems', 'Data Reliability', 'Performance'],
    },
    {
      company: 'UiPath',
      role: 'Software, Backend & Cloud Infrastructure Engineer',
      period: 'Previous',
      status: 'LOGGED',
      tag: 'VOYAGE 02',
      summary:
        'Worked across a broad range of engineering initiatives at enterprise scale — moving smoothly between backend services, cloud-native infrastructure, and Kubernetes orchestration.',
      highlights: [
        'Engineered and operated production Kubernetes workloads and cloud infrastructure.',
        'Built scalable multi-service backends, automation, and delivery pipelines.',
        'Solved cross-cutting platform reliability and infrastructure challenges.',
      ],
      stack: ['Kubernetes', 'Cloud Infrastructure', 'Backends', 'Platform Engineering'],
    },
    {
      company: 'Tortuga Bytes',
      role: 'Founder & Principal Engineer',
      period: 'Ongoing',
      status: 'FLAGSHIP',
      tag: 'VOYAGE 01',
      summary:
        'An independent one-man software company created as a home for hands-on engineering, architecture consulting, and thoughtful products — uniting hacker curiosity with production discipline.',
      highlights: [
        'Direct collaboration with a single senior engineer — no handoffs or layers.',
        'Pragmatic backend architecture built to stay fast, readable, and operable.',
        'Available for select engineering partnerships and technical advisory.',
      ],
      stack: ['Architecture', 'Backends', 'Cloud-Native', 'Consulting'],
    },
  ] satisfies Voyage[],
  capabilities: [
    {
      id: 'backend',
      icon: 'compass',
      title: 'Backend Architecture & High-Scale APIs',
      subtitle: 'CLEAR COURSES UNDER HEAVY LOAD',
      description:
        'Clean, well-structured backend systems and APIs designed to handle real traffic spikes, stay observable in production, and evolve gracefully as requirements grow.',
      points: [
        'API design, migrations & third-party integrations',
        'Relational modeling, indexing & caching layers',
        'Async queues, jobs & idempotent workflows',
      ],
    },
    {
      id: 'infra',
      icon: 'helm',
      title: 'Kubernetes & Cloud-Native Infrastructure',
      subtitle: 'STEADY AT THE HELM',
      description:
        'Production-ready container orchestration, pragmatic cloud architecture, and repeatable deployment workflows that let teams ship calmly instead of fighting fires.',
      points: [
        'Kubernetes workloads, scaling & cluster hygiene',
        'Infrastructure-as-code & automated CI/CD',
        'Containerization & zero-downtime rollouts',
      ],
    },
    {
      id: 'resilience',
      icon: 'waves',
      title: 'Distributed Resilience & Performance',
      subtitle: 'BUILT FOR ROUGH WATER',
      description:
        'Hunting down latency bottlenecks, brittle couplings, and resource waste across distributed services so your systems remain fast and predictable when conditions turn rough.',
      points: [
        'Bottleneck profiling & query optimization',
        'Graceful degradation, retries & rate limiting',
        'Pragmatic telemetry, logging & alerting',
      ],
    },
    {
      id: 'execution',
      icon: 'anchor',
      title: 'Direct Principal-Level Execution',
      subtitle: 'ONE CREW, ZERO OVERHEAD',
      description:
        'As a one-person company, Tortuga Bytes keeps communication direct and accountability total — from sketching the first system diagram to shipping and hardening production code.',
      points: [
        'Hands-on delivery alongside technical direction',
        'Honest trade-offs over hype-driven complexity',
        'Clear documentation & maintainable handoffs',
      ],
    },
  ] satisfies Capability[],
} as const;
