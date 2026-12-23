import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { processSteps } from '../data/process';
import { ButtonLink } from '../components/Button';
import {
  PageTransition,
  Reveal,
  SectionHeader,
} from '../components/MotionPrimitives';
import { PageMeta } from '../components/PageMeta';

export function Process() {
  return (
    <PageTransition>
      <PageMeta
        title="Process — DEVZINITY | From Discovery to Launch"
        description="Discover DEVZINITY's five-stage digital development workflow: Discover, Plan, Design, Develop, and Launch."
      />

      <section className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-24">
        <div
          className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_20%,transparent_100%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#168BFF]/14 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Our Process"
            title="Five Stages From"
            highlight="Concept To Launch."
            description="A transparent, collaborative workflow designed to minimize guesswork and deliver clean, reliable digital experiences."
          />

          {/* Vertical Timeline */}
          <div className="relative mt-16">
            {/* Vertical glowing line */}
            <div
              className="pointer-events-none absolute bottom-6 left-7 top-6 hidden w-px bg-gradient-to-b from-[#168BFF] via-[#4F62FF] to-[#7B35FF] opacity-40 sm:block"
              aria-hidden="true"
            />

            <div className="space-y-8">
              {processSteps.map((step, idx) => (
                <Reveal key={step.step} delay={idx * 0.06}>
                  <div className="relative grid gap-6 sm:pl-24">
                    {/* Node marker */}
                    <div
                      className="hidden h-14 w-14 items-center justify-center rounded-full border border-[#168BFF]/45 bg-[#080A12] font-display text-sm font-semibold gradient-text shadow-[0_0_28px_-6px_rgba(22,139,255,0.55)] sm:absolute sm:left-0 sm:top-6 sm:flex"
                      aria-hidden="true"
                    >
                      {step.step}
                    </div>

                    <article className="surface-card rounded-2xl p-5 sm:rounded-3xl sm:p-9">
                      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                        <div className="lg:col-span-7">
                          <span className="font-display text-xs font-semibold tracking-[0.24em] text-[#168BFF] sm:hidden">
                            STAGE {step.step}
                          </span>
                          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#7B35FF] sm:mt-0">
                            {step.subtitle}
                          </p>
                          <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F5FA] sm:text-3xl">
                            {step.step} — {step.title}
                          </h2>
                          <p className="mt-3 text-sm leading-relaxed text-[#969BAE] sm:text-base">
                            {step.description}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-[#F5F5FA]/[0.07] bg-[#080A12]/70 p-5 lg:col-span-5">
                          <h3 className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5F5FA]">
                            Typical Outputs
                          </h3>
                          <ul className="mt-3.5 space-y-2.5">
                            {step.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-[#969BAE]"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#168BFF]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </article>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* CTA */}
          <Reveal delay={0.1} className="mt-16 text-center">
            <p className="text-sm text-[#969BAE]">
              Ready to begin Stage 01 — Discover?
            </p>
            <div className="mt-5">
              <ButtonLink to="/contact" size="lg">
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
