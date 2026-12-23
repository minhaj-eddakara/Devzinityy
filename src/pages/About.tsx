import { ArrowRight, Compass, Eye, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/site';
import { brandValues } from '../data/process';
import { BrandLogo } from '../components/BrandLogo';
import { ButtonLink } from '../components/Button';
import {
  PageTransition,
  Reveal,
  SectionHeader,
} from '../components/MotionPrimitives';
import { PageMeta } from '../components/PageMeta';

export function About() {
  return (
    <PageTransition>
      <PageMeta
        title="About — DEVZINITY | Infinite Innovation"
        description="Learn about DEVZINITY's digital design philosophy, mission, vision, and commitment to modern, user-focused web creation."
      />

      {/* Page Hero */}
      <section className="relative overflow-hidden pb-14 pt-12 sm:pb-20 sm:pt-24">
        <div
          className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_20%,transparent_100%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#7B35FF]/14 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="About DEVZINITY"
                title="Beyond Digital."
                highlight="Beyond Limits."
                description="DEVZINITY is a creative digital brand dedicated to crafting modern websites, thoughtful interfaces, and scalable frontend experiences for ambitious clients worldwide."
              />
              <Reveal delay={0.12} className="mt-6 space-y-4 text-base leading-relaxed text-[#969BAE]">
                <p>
                  We believe the best digital presence feels effortless: clear in its message,
                  distinctive in its visual identity, and dependable across every device your
                  audience uses.
                </p>
                <p>
                  By combining minimalist infinity-inspired design direction with clean modern
                  frontend engineering, we help startups, entrepreneurs, and growing businesses
                  turn ideas into refined digital storefronts and interactive products.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <div className="surface-card relative flex flex-col items-center justify-center overflow-hidden rounded-3xl px-8 py-14 text-center">
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#168BFF]/12 via-transparent to-[#7B35FF]/12"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <BrandLogo size="lg" showTagline className="flex-col text-center" />
                    <p className="mt-6 max-w-xs text-sm leading-relaxed text-[#969BAE]">
                      {siteConfig.supportingLine}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-t border-[#F5F5FA]/[0.06] bg-[#0B0E1A]/60 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="surface-card h-full rounded-3xl p-8 sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#168BFF]/30 bg-[#168BFF]/12">
                  <Compass className="h-5 w-5 text-[#168BFF]" aria-hidden="true" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-semibold text-[#F5F5FA]">
                  Our Mission
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#969BAE]">
                  To translate creative ideas into clear, high-performing digital experiences
                  through purposeful design, modern web technology, and honest collaboration.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="surface-card h-full rounded-3xl p-8 sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#7B35FF]/30 bg-[#7B35FF]/12">
                  <Eye className="h-5 w-5 text-[#7B35FF]" aria-hidden="true" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-semibold text-[#F5F5FA]">
                  Our Vision
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#969BAE]">
                  To build a recognizable global digital brand known for refined craftsmanship,
                  dependable execution, and continuous innovation — without clutter or hype.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-t border-[#F5F5FA]/[0.06] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Core Values"
            title="Principles Behind"
            highlight="Every Pixel."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {brandValues.map((value, idx) => (
              <Reveal key={value.title} delay={idx * 0.06}>
                <div className="surface-card flex h-full flex-col rounded-2xl p-6">
                  <Sparkles className="h-5 w-5 text-[#168BFF]" aria-hidden="true" />
                  <h3 className="mt-5 font-display text-lg font-semibold text-[#F5F5FA]">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#969BAE]">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach & CTA */}
      <section className="border-t border-[#F5F5FA]/[0.06] bg-[#0B0E1A]/60 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="surface-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
              <div
                className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#168BFF]/20 to-[#7B35FF]/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative mx-auto max-w-2xl">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-[#168BFF]">
                  Let&apos;s Collaborate
                </p>
                <h2 className="mt-4 font-display text-3xl font-semibold text-[#F5F5FA] sm:text-4xl">
                  Ready to shape your next digital experience?
                </h2>
                <p className="mt-4 text-base text-[#969BAE]">
                  Explore our services or reach out directly to discuss what you are building.
                </p>
                <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <ButtonLink to="/contact" size="lg" className="min-h-[48px] w-full sm:w-auto">
                    <span>Start a Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                  <ButtonLink to="/services" variant="secondary" size="lg" className="min-h-[48px] w-full sm:w-auto">
                    <span>View Services</span>
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
