# DEVZINITY — Infinite Innovation.

A premium, futuristic, fully responsive frontend website for **DEVZINITY**, built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, React Router DOM, and Lucide React.

## Tech Stack

- **React 19 + Vite 6** — fast component-driven frontend tooling
- **TypeScript** — strict typing across components and data modules
- **Tailwind CSS v4** — utility-first responsive design with custom brand tokens
- **Framer Motion** — smooth page transitions and scroll reveals respecting `prefers-reduced-motion`
- **React Router DOM** — client-side routing across all six pages
- **Lucide React** — consistent crisp iconography

## Pages

- `/` — Home (Hero with interactive 3D infinity-loop canvas visual, About preview, Services, Portfolio with filters, Why Choose Us, Development Process timeline, Contact section)
- `/about` — Brand story, Mission, Vision, and Core Values
- `/services` — Detailed breakdown of all 6 digital services
- `/portfolio` — Filterable demo/concept showcase with interactive project detail modals
- `/process` — Five-stage workflow timeline (`01 Discover` → `05 Launch`)
- `/contact` — Validated enquiry form with configurable email & WhatsApp links and honest `mailto:` fallback

## Project Structure

```
devzinity/
├── public/
│   ├── favicon.svg          # Infinity-X brand favicon
│   ├── _redirects           # SPA rewrite rule for Netlify
│   └── images/og-cover.svg  # Open Graph social card
├── src/
│   ├── components/          # Reusable UI (Navbar, Footer, BrandLogo, InfinityHeroVisual, ContactForm, etc.)
│   ├── config/site.ts       # Central brand copy, contact links, nav, and optional EmailJS config
│   ├── data/
│   │   ├── services.ts      # Update services easily
│   │   ├── projects.ts      # Update portfolio projects easily
│   │   └── process.ts       # Process stages, Why Choose Us, and values
│   ├── pages/               # Route views (Home, About, Services, Portfolio, Process, Contact, NotFound)
│   └── styles/index.css     # Brand design tokens, glass/glow utilities, reduced motion support
├── vercel.json              # SPA rewrite rule for Vercel
└── package.json
```

## Getting Started

```bash
npm install
npm run dev
```

## Build & Preview

```bash
npm run build
npm run preview
```

## Customization Before Launch

1. **Email, WhatsApp & Social Links**: Update `src/config/site.ts` with your real email address, WhatsApp number (digits only with country code), and social profile URLs.
2. **Optional EmailJS Integration**: Copy `.env.example` to `.env` and fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`. When omitted, the contact form honestly prepares a pre-filled `mailto:` draft instead of claiming delivery.
3. **Portfolio Projects**: All entries in `src/data/projects.ts` are clearly marked as **Demo/Concept Projects**. Replace them with real client case studies once available.
