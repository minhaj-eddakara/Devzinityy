import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { getWhatsAppHref, siteConfig } from '../config/site';
import { services } from '../data/services';
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { processSteps, whyChooseUs, type WhyUsItem } from '../data/process';
import { ButtonLink } from '../components/Button';
import { ContactForm } from '../components/ContactForm';
import { InfinityHeroVisual } from '../components/InfinityHeroVisual';
import {
  PageTransition,
  Reveal,
  SectionHeader,
} from '../components/MotionPrimitives';
import { PageMeta } from '../components/PageMeta';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { ServiceCard } from '../components/ServiceCard';

const whyIconMap: Record<WhyUsItem['icon'], typeof Sparkles> = {
  Sparkles,
  Cpu,
  MonitorSmartphone,
  Users,
  CheckCircle2,
  TrendingUp,
};

export function Home() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const prefersReduced = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <PageTransition>
      <PageMeta
        title="DEVZINITY — Infinite Innovation | Digital Experiences & Web Solutions"
        description={siteConfig.description}
      />

      {/* ─────────────────── HERO SECTION ─────────────────── */}
      <section className="relative overflow-hidden pb-14 pt-6 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20">
        {/* Subtle grid & ambient aurora */}
        <div
          className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_25%,transparent_100%)]"
          aria-hidden="true"
        />
        <div
          className="animate-orb-a pointer-events-none absolute -left-40 top-8 h-[460px] w-[460px] rounded-full bg-[#168BFF]/16 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="animate-orb-b pointer-events-none absolute -right-32 top-24 h-[440px] w-[440px] rounded-full bg-[#7B35FF]/16 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="text-center lg:col-span-6 lg:text-left">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#F5F5FA]/12 bg-[#101426]/70 px-3.5 py-1.5 backdrop-blur-md sm:px-4"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#168BFF] shadow-[0_0_10px_#168BFF]" />
                <span className="font-display text-[10px] font-semibold tracking-[0.22em] text-[#F5F5FA] sm:text-[11px] sm:tracking-[0.24em]">
                  {siteConfig.tagline}
                </span>
              </motion.div>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 font-display text-[clamp(2.15rem,9vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F5F5FA] sm:mt-7"
              >
                WE BUILD{' '}
                <span className="gradient-text">DIGITAL</span>{' '}
                <br className="hidden sm:block" />
                EXPERIENCES.
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#969BAE] sm:mt-6 sm:text-lg lg:mx-0"
              >
                {siteConfig.heroDescription}
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-4 lg:justify-start"
              >
                <ButtonLink to="/portfolio" size="lg" className="min-h-[48px] w-full sm:w-auto">
                  <span>Explore Our Work</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink to="/contact" variant="secondary" size="lg" className="min-h-[48px] w-full sm:w-auto">
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </motion.div>

              {/* Quiet capability ribbon */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.36 }}
                className="mt-9 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 border-t border-[#F5F5FA]/[0.08] pt-5 text-[10px] font-medium tracking-[0.14em] text-[#969BAE] sm:mt-12 sm:gap-x-6 sm:pt-6 sm:text-xs sm:tracking-[0.12em] lg:justify-start"
              >
                <span>WEB DESIGN</span>
                <span className="h-1 w-1 rounded-full bg-[#168BFF]" aria-hidden="true" />
                <span>DEVELOPMENT</span>
                <span className="h-1 w-1 rounded-full bg-[#7B35FF]" aria-hidden="true" />
                <span>UI/UX SYSTEMS</span>
                <span className="h-1 w-1 rounded-full bg-[#168BFF]" aria-hidden="true" />
                <span>DIGITAL SOLUTIONS</span>
              </motion.div>
            </div>

            {/* Right 3D Infinity-inspired Visual */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <InfinityHeroVisual />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────── ABOUT SECTION ─────────────────── */}
      <section className="relative border-t border-[#F5F5FA]/[0.06] bg-[#0B0E1A]/60 py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="About DEVZINITY"
                title="Beyond Digital."
                highlight="Beyond Limits."
                description="DEVZINITY is a creative digital solutions brand focused on building modern, user-friendly, and innovative digital experiences for startups, entrepreneurs, and growing businesses around the world."
              />
              <Reveal delay={0.12} className="mt-7">
                <p className="max-w-xl text-sm leading-relaxed text-[#969BAE] sm:text-base">
                  We believe great digital products unite thoughtful visual design with
                  dependable frontend engineering. Every interface is crafted to communicate
                  clearly, move smoothly across every screen size, and give your brand room to
                  scale with confidence.
                </p>
                <div className="mt-8">
                  <ButtonLink to="/about" variant="secondary">
                    <span>Discover Our Story</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1} className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: '01',
                    title: 'Vision First',
                    body: 'We begin with your business intent and audience before shaping a single visual layer.',
                  },
                  {
                    label: '02',
                    title: 'Restrained Craft',
                    body: 'Premium dark-mode clarity, disciplined typography, and purposeful blue-violet accents.',
                  },
                  {
                    label: '03',
                    title: 'Global Mindset',
                    body: 'English-first communication, modern web standards, and responsive layouts built for every device.',
                  },
                  {
                    label: '04',
                    title: 'Maintainable Code',
                    body: 'Typed React architecture and modular data files make future expansion effortless.',
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="surface-card rounded-2xl p-6"
                  >
                    <span className="font-display text-xs font-semibold tracking-[0.22em] gradient-text">
                      {item.label}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold text-[#F5F5FA]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#969BAE]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────── SERVICES SECTION ─────────────────── */}
      <section className="relative border-t border-[#F5F5FA]/[0.06] py-16 sm:py-24 lg:py-28">
        <div
          className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#7B35FF]/10 blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Capabilities"
              title="Digital Solutions Built"
              highlight="To Perform."
              description="From crisp brand websites to interactive web applications, every service is structured around clarity, responsiveness, and lasting code quality."
            />
            <Reveal delay={0.1}>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F5FA] transition hover:text-[#168BFF]"
              >
                <span>View all service details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.05}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────── PORTFOLIO SECTION ─────────────────── */}
      <section className="relative border-t border-[#F5F5FA]/[0.06] bg-[#0B0E1A]/60 py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Selected Concepts"
              title="Explore Our"
              highlight="Concept Showcase."
              description="Realistic demo and concept projects demonstrating DEVZINITY's visual direction and frontend craftsmanship while client case studies are curated."
            />
            <Reveal delay={0.1}>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F5FA] transition hover:text-[#168BFF]"
              >
                <span>Open full portfolio</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          {/* Category Filter Pills — smooth horizontal swipe strip on mobile */}
          <Reveal delay={0.08} className="mt-8 sm:mt-10">
            <div className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {projectCategories.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all active:scale-95 ${
                      active
                        ? 'bg-gradient-to-r from-[#168BFF] to-[#7B35FF] text-[#F5F5FA] shadow-[0_8px_24px_-8px_rgba(22,139,255,0.6)]'
                        : 'border border-[#F5F5FA]/10 bg-[#101426]/70 text-[#969BAE] hover:border-[#168BFF]/40 hover:text-[#F5F5FA]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Cards Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.05}>
                <ProjectCard project={project} onSelect={setSelectedProject} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────── WHY CHOOSE US ─────────────────── */}
      <section className="relative border-t border-[#F5F5FA]/[0.06] py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Why Choose DEVZINITY"
            title="Designed With Rigor."
            highlight="Built For Clarity."
            description="Six core principles guiding how we approach every digital experience from initial sketch to final launch."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item, idx) => {
              const Icon = whyIconMap[item.icon];
              return (
                <Reveal key={item.id} delay={idx * 0.05}>
                  <div className="surface-card flex h-full flex-col rounded-2xl p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#7B35FF]/25 bg-gradient-to-br from-[#168BFF]/12 to-[#7B35FF]/16">
                      <Icon className="h-5 w-5 text-[#168BFF]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-[#F5F5FA]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#969BAE]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────── PROCESS TIMELINE ─────────────────── */}
      <section className="relative border-t border-[#F5F5FA]/[0.06] bg-[#0B0E1A]/60 py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Development Process"
              title="Five Clear Stages"
              highlight="To Launch."
              description="A calm, transparent workflow taking your vision smoothly from discovery through launch."
            />
            <Reveal delay={0.1}>
              <Link
                to="/process"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F5FA] transition hover:text-[#168BFF]"
              >
                <span>See full process breakdown</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="relative mt-14">
            {/* Horizontal connecting gradient rail on desktop */}
            <div
              className="pointer-events-none absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-[#168BFF]/10 via-[#4F62FF]/45 to-[#7B35FF]/10 lg:block"
              aria-hidden="true"
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {processSteps.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 0.06}>
                  <div className="surface-card relative flex h-full flex-col rounded-2xl p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#168BFF]/40 bg-[#080A12] font-display text-sm font-semibold gradient-text shadow-[0_0_24px_-6px_rgba(22,139,255,0.5)]">
                      {item.step}
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-[#F5F5FA]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#168BFF]">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#969BAE]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────── CONTACT SECTION ─────────────────── */}
      <section className="relative overflow-hidden border-t border-[#F5F5FA]/[0.06] py-16 sm:py-24 lg:py-28">
        <div
          className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[#168BFF]/12 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#7B35FF]/12 blur-[130px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Start a Conversation"
                title="LET'S BUILD SOMETHING"
                highlight="AMAZING."
                description="Have a new website, redesign, or digital product in mind? Share a few details and we will outline the clearest path forward."
              />

              <Reveal delay={0.1} className="mt-9 space-y-4">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="surface-card flex items-center gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#168BFF]/30 bg-[#168BFF]/12">
                    <Mail className="h-5 w-5 text-[#168BFF]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#969BAE]">
                      Email Direct
                    </p>
                    <p className="mt-1 truncate font-display text-sm font-semibold text-[#F5F5FA]">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card flex items-center gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#7B35FF]/30 bg-[#7B35FF]/12">
                    <MessageCircle className="h-5 w-5 text-[#7B35FF]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#969BAE]">
                      WhatsApp
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-[#F5F5FA]">
                      Start a quick chat
                    </p>
                  </div>
                </a>

                <p className="pt-2 text-xs leading-relaxed text-[#969BAE]">
                  {siteConfig.contact.locationLabel} · {siteConfig.contact.responseNote}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.12}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </PageTransition>
  );
}
