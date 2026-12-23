export type ServiceIconName =
  | 'Code2'
  | 'Palette'
  | 'Globe'
  | 'ShoppingBag'
  | 'Layers'
  | 'ShieldCheck';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: ServiceIconName;
  highlights: string[];
  deliverables: string[];
  idealFor: string;
}

export const services: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    shortDescription:
      'Fast, scalable, and cleanly engineered websites built with modern frontend architecture for reliability and performance.',
    fullDescription:
      'We engineer bespoke websites from the ground up with clean component architecture, responsive layouts, accessible semantics, and performance-focused builds tailored to your brand goals.',
    icon: 'Code2',
    highlights: [
      'Modern React, TypeScript & responsive CSS',
      'Clean semantic HTML & SEO-ready structure',
      'Performance & Core Web Vitals awareness',
    ],
    deliverables: [
      'Responsive multi-page frontend',
      'Reusable component system',
      'On-page SEO metadata & deployment setup',
    ],
    idealFor: 'Startups, creators, and growing brands launching a flagship site.',
  },
  {
    id: 'ui-ux-design',
    number: '02',
    title: 'UI/UX Design',
    shortDescription:
      'Human-centered interfaces combining sharp visual hierarchy, intuitive user flows, and cohesive design systems.',
    fullDescription:
      'Every interaction should feel effortless. We craft wireframes, visual systems, and interactive interface concepts that balance striking modern aesthetics with clarity and usability.',
    icon: 'Palette',
    highlights: [
      'User flow mapping & wireframing',
      'Design tokens, typography & color systems',
      'Accessible contrast & keyboard-ready layouts',
    ],
    deliverables: [
      'Structured page layouts & user journeys',
      'Component style guide & design language',
      'Interactive prototypes for review',
    ],
    idealFor: 'Teams shaping a new product identity or elevating an existing interface.',
  },
  {
    id: 'business-websites',
    number: '03',
    title: 'Business Websites',
    shortDescription:
      'Polished corporate and agency websites designed to clarify your value, earn trust, and guide visitors toward enquiry.',
    fullDescription:
      'Your website is often the first impression of your business. We design structured, credible digital storefronts that articulate what you do clearly across desktop, tablet, and mobile.',
    icon: 'Globe',
    highlights: [
      'Clear messaging hierarchy & conversion paths',
      'Brand-consistent visual storytelling',
      'Lead enquiry forms with clean UX',
    ],
    deliverables: [
      'Custom corporate or agency site structure',
      'Service & capability showcase pages',
      'Validated contact and enquiry flows',
    ],
    idealFor: 'Consultancies, B2B organizations, and global service businesses.',
  },
  {
    id: 'ecommerce-websites',
    number: '04',
    title: 'E-commerce Websites',
    shortDescription:
      'Elevated digital storefronts built to present products beautifully with friction-free browsing across every screen size.',
    fullDescription:
      'We craft sleek product-led storefront interfaces focused on storytelling, intuitive filtering, responsive product displays, and smooth shopping journeys ready to pair with your commerce stack.',
    icon: 'ShoppingBag',
    highlights: [
      'Clean product presentation & gallery layouts',
      'Intuitive category filtering & navigation',
      'Mobile-first shopping ergonomics',
    ],
    deliverables: [
      'Storefront UI & product detail layouts',
      'Collection filtering & browsing patterns',
      'Integration-ready frontend architecture',
    ],
    idealFor: 'Direct-to-consumer labels and modern retail brands expanding online.',
  },
  {
    id: 'web-applications',
    number: '05',
    title: 'Web Applications',
    shortDescription:
      'Interactive, component-driven web applications tailored for complex workflows, dashboards, and digital products.',
    fullDescription:
      'From interactive client portals to data-rich interfaces, we build structured frontend web applications designed to remain fast, understandable, and easy to evolve over time.',
    icon: 'Layers',
    highlights: [
      'Typed React architecture for maintainability',
      'Interactive states, filters & modular views',
      'Scalable UI foundation for API integration',
    ],
    deliverables: [
      'Interactive frontend application views',
      'Modular state & data structure layer',
      'Responsive dashboard & workflow layouts',
    ],
    idealFor: 'Product founders and teams building modern SaaS or internal tools.',
  },
  {
    id: 'website-maintenance',
    number: '06',
    title: 'Website Maintenance',
    shortDescription:
      'Ongoing updates, visual refinements, dependency care, and usability improvements to keep your site sharp after launch.',
    fullDescription:
      'Digital products evolve continuously. We help keep your frontend healthy through content updates, responsive bug fixes, accessibility reviews, and iterative UI improvements.',
    icon: 'ShieldCheck',
    highlights: [
      'Routine UI, copy & layout refinements',
      'Dependency updates & build health checks',
      'Cross-browser & mobile QA support',
    ],
    deliverables: [
      'Periodic quality & responsiveness reviews',
      'Incremental feature & design updates',
      'Performance & metadata tune-ups',
    ],
    idealFor: 'Businesses seeking dependable long-term care for an active website.',
  },
];
