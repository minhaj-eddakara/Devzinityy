export type ProjectCategory =
  | 'All'
  | 'Web Development'
  | 'UI/UX Design'
  | 'E-commerce'
  | 'Web Applications';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  statusLabel: 'Concept Project' | 'Demo Showcase';
  shortDescription: string;
  overview: string;
  challenge: string;
  approach: string;
  /** Optional screenshot path. When omitted, the bespoke concept visual is rendered. */
  image?: string;
  imageAlt: string;
  techStack: string[];
  highlights: string[];
  year: string;
  liveUrl?: string;
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'Web Development',
  'UI/UX Design',
  'E-commerce',
  'Web Applications',
];

export const projects: ProjectItem[] = [
  {
    id: 'aether-finance',
    title: 'Aether Finance',
    category: 'Web Applications',
    statusLabel: 'Concept Project',
    shortDescription:
      'A sleek dark-mode treasury and analytics web application concept designed for clarity across complex financial workflows.',
    overview:
      'Aether Finance is an internal concept showcasing how DEVZINITY approaches precision data presentation, restrained dark glass surfaces, and modular React application structure.',
    challenge:
      'Financial interfaces frequently overwhelm users with dense tables and competing accent colors that slow decision-making.',
    approach:
      'We structured a calm midnight-black canvas using electric blue highlights solely for active metrics and clear navigation cues across desktop and tablet screens.',
    imageAlt: 'Aether Finance dark-mode fintech dashboard concept displayed on a sleek floating glass screen',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    highlights: [
      'Calm visual hierarchy for metric-heavy views',
      'Modular dashboard card architecture',
      'Accessible keyboard focus and contrast tokens',
    ],
    year: 'Concept',
  },
  {
    id: 'lumina-audio',
    title: 'Lumina Audio',
    category: 'E-commerce',
    statusLabel: 'Demo Showcase',
    shortDescription:
      'An editorial product storefront concept built to spotlight flagship wireless audio hardware with cinematic studio visuals.',
    overview:
      'Lumina Audio demonstrates an elevated direct-to-consumer e-commerce direction that prioritizes tactile imagery, spacious typography, and effortless product exploration.',
    challenge:
      'Balancing bold product storytelling with clean navigation and rapid scannability on mobile storefronts.',
    approach:
      'Designed around high-contrast dark plinth photography, concise specification blocks, and subtle electric-blue and violet rim lighting accents.',
    imageAlt: 'Lumina Audio matte-black wireless headphones illuminated by electric blue and neon purple studio lighting',
    techStack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Editorial hero and product spotlight layout',
      'Mobile-first browsing and filter experience',
      'Lightweight optimized imagery pipeline',
    ],
    year: 'Concept',
  },
  {
    id: 'atelier-monolith',
    title: 'Atelier Monolith',
    category: 'Web Development',
    statusLabel: 'Concept Project',
    shortDescription:
      'A minimalist business website concept for a contemporary architectural studio emphasizing form, light, and spatial storytelling.',
    overview:
      'Atelier Monolith illustrates how DEVZINITY translates architectural precision into a refined, serene digital presence for high-craft service brands.',
    challenge:
      'Creating a memorable, futuristic atmosphere without distracting from portfolio photography or studio credentials.',
    approach:
      'Paired generous negative space and expressive display typography with subtle scroll-linked reveals and disciplined grid alignment.',
    imageAlt: 'Atelier Monolith minimalist brutalist concrete architectural interior with blue-violet geometric skylight',
    techStack: ['React', 'TypeScript', 'React Router', 'Framer Motion'],
    highlights: [
      'Disciplined editorial grid and spacing system',
      'Subtle reduced-motion-safe reveal transitions',
      'Clear enquiry pathway for prospective clients',
    ],
    year: 'Concept',
  },
  {
    id: 'pulse-biometrics',
    title: 'Pulse Biometrics',
    category: 'UI/UX Design',
    statusLabel: 'Demo Showcase',
    shortDescription:
      'A glassmorphic digital wellness interface concept combining translucent panels with intuitive biometric visualization.',
    overview:
      'Pulse Biometrics explores calm, futuristic UI/UX design for personal health products, replacing cluttered dashboards with focused layered cards.',
    challenge:
      'Making continuous wellness insights feel approachable and tranquil rather than clinical or noisy.',
    approach:
      'Used frosted dark navy panels, clean electric blue waveforms, and clear typographic rhythm to surface key signals effortlessly.',
    imageAlt: 'Pulse Biometrics frosted glass layered UI panels floating over midnight navy background with blue wave curves',
    techStack: ['UI Systems', 'Design Tokens', 'React', 'Framer Motion'],
    highlights: [
      'Selective glassmorphism for depth and clarity',
      'Consistent spacing and color token framework',
      'Accessible typography tuned for low-light reading',
    ],
    year: 'Concept',
  },
  {
    id: 'nexa-cloud',
    title: 'Nexa Cloud',
    category: 'Web Applications',
    statusLabel: 'Concept Project',
    shortDescription:
      'A developer platform and infrastructure web concept built around luminous node aesthetics and clean technical storytelling.',
    overview:
      'Nexa Cloud demonstrates a modern technology brand experience suited for SaaS infrastructure, API platforms, and AI-native developer tools.',
    challenge:
      'Communicating complex technical capabilities quickly to both engineering teams and business decision-makers.',
    approach:
      'Combined structured capability sections with crisp anodized visual artwork powered by electric blue and neon purple light threads.',
    imageAlt: 'Nexa Cloud dark fiber-optic glass nodes connected by glowing electric blue and neon purple light threads',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    highlights: [
      'Developer-focused layout hierarchy',
      'Reusable feature cards and modular sections',
      'Cohesive infinity-inspired lighting language',
    ],
    year: 'Concept',
  },
  {
    id: 'kronos-workspace',
    title: 'Kronos Workspace',
    category: 'UI/UX Design',
    statusLabel: 'Demo Showcase',
    shortDescription:
      'A refined executive operations portal concept pairing matte dark UI craft with cross-device responsiveness.',
    overview:
      'Kronos Workspace explores streamlined project visibility and clean multi-device ergonomics for distributed modern teams.',
    challenge:
      'Keeping operational views legible and unhurried on tablet and compact laptop viewports.',
    approach:
      'Prioritized progressive disclosure, subtle violet-blue status indicators, and spacious touch targets across every surface.',
    imageAlt: 'Kronos Workspace matte black tablet showing minimal dark operations interface with blue and violet highlights',
    techStack: ['UI/UX Design', 'React', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Tablet- and mobile-friendly touch hierarchy',
      'Clean card-based operational summaries',
      'Cohesive dark theme contrast compliance',
    ],
    year: 'Concept',
  },
];
