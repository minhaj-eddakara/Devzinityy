import { ArrowUpRight, Globe2, Instagram, Mail, MessageCircle } from 'lucide-react';
import { getWhatsAppHref, siteConfig } from '../config/site';
import { ContactForm } from '../components/ContactForm';
import {
  PageTransition,
  Reveal,
  SectionHeader,
} from '../components/MotionPrimitives';
import { PageMeta } from '../components/PageMeta';

export function Contact() {
  const instagramLink = siteConfig.socialLinks.find((s) => s.name === 'Instagram');

  return (
    <PageTransition>
      <PageMeta
        title="Contact — DEVZINITY | Let's Build Something Amazing"
        description="Start a project enquiry with DEVZINITY via our validated enquiry form, direct email, or WhatsApp."
      />

      <section className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-24">
        <div
          className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_20%,transparent_100%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 top-16 h-96 w-96 rounded-full bg-[#168BFF]/14 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-[#7B35FF]/14 blur-[130px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Contact DEVZINITY"
                title="LET'S BUILD SOMETHING"
                highlight="AMAZING."
                description="Tell us about your project, goals, and preferred timeline. We welcome enquiries from startups, entrepreneurs, and teams worldwide."
              />

              <Reveal delay={0.1} className="mt-9 space-y-4">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="surface-card flex items-center justify-between gap-4 rounded-2xl p-5"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#168BFF]/30 bg-[#168BFF]/12">
                      <Mail className="h-5 w-5 text-[#168BFF]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#969BAE]">
                        Email
                      </p>
                      <p className="mt-1 break-all font-display text-sm font-semibold text-[#F5F5FA] sm:break-normal sm:truncate">
                        {siteConfig.contact.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#969BAE]" aria-hidden="true" />
                </a>

                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card flex items-center justify-between gap-4 rounded-2xl p-5"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#7B35FF]/30 bg-[#7B35FF]/12">
                      <MessageCircle className="h-5 w-5 text-[#7B35FF]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#969BAE]">
                        WhatsApp
                      </p>
                      <p className="mt-1 font-display text-sm font-semibold text-[#F5F5FA]">
                        Message on WhatsApp
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#969BAE]" aria-hidden="true" />
                </a>

                {instagramLink && (
                  <a
                    href={instagramLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card flex items-center justify-between gap-4 rounded-2xl p-5"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#7B35FF]/30 bg-gradient-to-br from-[#168BFF]/12 to-[#7B35FF]/18">
                        <Instagram className="h-5 w-5 text-[#F5F5FA]" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#969BAE]">
                          Instagram
                        </p>
                        <p className="mt-1 font-display text-sm font-semibold text-[#F5F5FA]">
                          @devzinity
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#969BAE]" aria-hidden="true" />
                  </a>
                )}

                <div className="surface-card rounded-2xl p-5">
                  <div className="flex items-center gap-3 text-sm font-semibold text-[#F5F5FA]">
                    <Globe2 className="h-4 w-4 text-[#168BFF]" aria-hidden="true" />
                    <span>{siteConfig.contact.locationLabel}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#969BAE]">
                    {siteConfig.contact.responseNote} Contact links and optional EmailJS
                    delivery credentials can be updated in{' '}
                    <code className="rounded bg-[#080A12] px-1.5 py-0.5 text-[11px] text-[#F5F5FA]">
                      src/config/site.ts
                    </code>
                    .
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.12}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
