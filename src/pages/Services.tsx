import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Globe,
  Layers,
  Palette,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { services, type ServiceIconName } from '../data/services';
import { ButtonLink } from '../components/Button';
import {
  PageTransition,
  Reveal,
  SectionHeader,
} from '../components/MotionPrimitives';
import { PageMeta } from '../components/PageMeta';

const iconMap: Record<ServiceIconName, typeof Code2> = {
  Code2,
  Palette,
  Globe,
  ShoppingBag,
  Layers,
  ShieldCheck,
};

export function Services() {
  return (
    <PageTransition>
      <PageMeta
        title="Services — DEVZINITY | Web Development, UI/UX & Digital Solutions"
        description="Explore DEVZINITY services: website development, UI/UX design, business websites, e-commerce websites, web applications, and website maintenance."
      />

      {/* Header */}
      <section className="relative overflow-hidden pb-12 pt-12 sm:pb-16 sm:pt-24">
        <div
          className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_20%,transparent_100%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#168BFF]/15 blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Our Services"
            title="Capabilities Engineered For"
            highlight="Modern Brands."
            description="Focused, maintainable digital services tailored for startups, creators, and global businesses seeking refined design and reliable frontend execution."
          />

          {/* Quick jump links — horizontal swipe on mobile */}
          <Reveal delay={0.1} className="mt-8 sm:mt-10">
            <div className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {services.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="shrink-0 rounded-full border border-[#F5F5FA]/10 bg-[#101426]/70 px-4 py-2 text-xs font-medium text-[#969BAE] transition active:scale-95 hover:border-[#168BFF]/50 hover:text-[#F5F5FA]"
                >
                  <span className="mr-1.5 text-[#168BFF]">{s.number}</span>
                  {s.title}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Detailed Service Rows */}
      <section className="border-t border-[#F5F5FA]/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:space-y-8 sm:px-8 lg:px-10">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal key={service.id} delay={idx * 0.04}>
                <article
                  id={service.id}
                  className="surface-card scroll-mt-24 rounded-2xl p-5 sm:scroll-mt-28 sm:rounded-3xl sm:p-10"
                >
                  <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Left heading */}
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-4">
                        <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-[#168BFF]/30 bg-gradient-to-br from-[#168BFF]/15 to-[#7B35FF]/15">
                          <Icon className="h-6 w-6 text-[#168BFF]" aria-hidden="true" />
                        </div>
                        <span className="font-display text-xs font-semibold tracking-[0.24em] text-[#969BAE]">
                          SERVICE {service.number}
                        </span>
                      </div>
                      <h2 className="mt-6 font-display text-2xl font-semibold text-[#F5F5FA] sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#969BAE] sm:text-base">
                        {service.fullDescription}
                      </p>
                      <p className="mt-5 text-xs leading-relaxed text-[#969BAE]">
                        <span className="font-semibold uppercase tracking-[0.14em] text-[#F5F5FA]">
                          Ideal for:{' '}
                        </span>
                        {service.idealFor}
                      </p>
                    </div>

                    {/* Right deliverables & highlights */}
                    <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                      <div className="rounded-2xl border border-[#F5F5FA]/[0.06] bg-[#080A12]/65 p-5">
                        <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#168BFF]">
                          Focus Areas
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {service.highlights.map((item) => (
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

                      <div className="flex flex-col justify-between rounded-2xl border border-[#F5F5FA]/[0.06] bg-[#080A12]/65 p-5">
                        <div>
                          <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#7B35FF]">
                            Deliverables
                          </h3>
                          <ul className="mt-4 space-y-3">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-[#F5F5FA]/90"
                              >
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#168BFF] to-[#7B35FF]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 pt-2">
                          <ButtonLink to="/contact" variant="secondary" size="sm" className="w-full">
                            <span>Enquire About This Service</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </ButtonLink>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
}
