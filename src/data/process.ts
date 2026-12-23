export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    subtitle: 'Understand the vision & audience',
    description:
      'We listen closely to understand your goals, audience, brand personality, and project requirements before making a single design decision.',
    deliverables: [
      'Project goals & scope notes',
      'Audience & reference alignment',
      'Technical feasibility review',
    ],
  },
  {
    step: '02',
    title: 'Plan',
    subtitle: 'Structure with intention',
    description:
      'We organize your sitemap, content hierarchy, user journeys, and technical architecture so every page serves a clear purpose.',
    deliverables: [
      'Sitemap & navigation structure',
      'Content & wireframe outline',
      'Milestone plan & stack setup',
    ],
  },
  {
    step: '03',
    title: 'Design',
    subtitle: 'Craft the visual identity',
    description:
      'We translate strategy into modern, high-contrast interfaces featuring refined typography, balanced spacing, and cohesive motion direction.',
    deliverables: [
      'Color, type & component system',
      'Responsive desktop & mobile layouts',
      'Interactive review checkpoints',
    ],
  },
  {
    step: '04',
    title: 'Develop',
    subtitle: 'Engineer with precision',
    description:
      'We build clean, modular, type-safe frontend code with smooth animations, accessible markup, and responsive precision across devices.',
    deliverables: [
      'Reusable React & TypeScript codebase',
      'Responsive QA & cross-browser checks',
      'SEO metadata & performance tuning',
    ],
  },
  {
    step: '05',
    title: 'Launch',
    subtitle: 'Release & continue evolving',
    description:
      'We verify every route, link, interaction, and viewport before launch — leaving you with a polished site ready for global visitors.',
    deliverables: [
      'Final pre-launch checklist review',
      'Static deployment configuration',
      'Handover notes & future roadmap',
    ],
  },
];

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
  icon: 'Sparkles' | 'Cpu' | 'MonitorSmartphone' | 'Users' | 'CheckCircle2' | 'TrendingUp';
}

export const whyChooseUs: WhyUsItem[] = [
  {
    id: 'creative-approach',
    title: 'Creative Approach',
    description:
      'Distinctive visual direction rooted in clarity and restraint rather than recycled templates.',
    icon: 'Sparkles',
  },
  {
    id: 'modern-technology',
    title: 'Modern Technology',
    description:
      'Built on React, TypeScript, Vite, Tailwind CSS, and Framer Motion for speed and longevity.',
    icon: 'Cpu',
  },
  {
    id: 'responsive-design',
    title: 'Responsive Design',
    description:
      'Fluid, mobile-first layouts tested to feel intentional across phones, tablets, laptops, and wide displays.',
    icon: 'MonitorSmartphone',
  },
  {
    id: 'user-focused',
    title: 'User-Focused Experience',
    description:
      'Clear navigation, accessible contrast, keyboard focus states, and thoughtful motion preferences.',
    icon: 'Users',
  },
  {
    id: 'quality-development',
    title: 'Quality Development',
    description:
      'Clean component structure, separated data files, and strict TypeScript typing for easy maintenance.',
    icon: 'CheckCircle2',
  },
  {
    id: 'continuous-improvement',
    title: 'Continuous Improvement',
    description:
      'A scalable frontend foundation designed to evolve smoothly as your brand and product mature.',
    icon: 'TrendingUp',
  },
];

export interface ValueItem {
  title: string;
  description: string;
}

export const brandValues: ValueItem[] = [
  {
    title: 'Clarity Over Clutter',
    description:
      'Every pixel, word, and animation exists to guide understanding — never to distract.',
  },
  {
    title: 'Craft With Purpose',
    description:
      'We pair futuristic aesthetics with solid engineering fundamentals so products look sharp and run fast.',
  },
  {
    title: 'Honest Collaboration',
    description:
      'Transparent communication, realistic expectations, and straightforward deliverables from day one.',
  },
  {
    title: 'Built For Tomorrow',
    description:
      'Modular design systems and typed architectures make future growth effortless.',
  },
];
