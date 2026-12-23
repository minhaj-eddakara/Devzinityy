import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { getWhatsAppHref, siteConfig } from '../config/site';
import { services } from '../data/services';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="relative border-t border-[#F5F5FA]/[0.07] bg-[#06080F]">
      {/* Subtle top gradient hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#168BFF]/40 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 pb-[max(3.5rem,env(safe-area-inset-bottom))] pt-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-4">
            <Link to="/" aria-label="DEVZINITY Home">
              <BrandLogo size="md" showTagline />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#969BAE]">
              {siteConfig.supportingLine} Modern web design, web development, UI/UX design,
              and digital solutions crafted for global brands.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#F5F5FA]/10 bg-[#101426]/70 px-3.5 py-2 text-xs font-medium text-[#F5F5FA] transition hover:border-[#168BFF]/50"
              >
                <Mail className="h-3.5 w-3.5 text-[#168BFF]" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F5F5FA]/10 bg-[#101426]/70 px-3.5 py-2 text-xs font-medium text-[#F5F5FA] transition hover:border-[#7B35FF]/50"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#7B35FF]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="col-span-1 lg:col-span-2 lg:col-start-6">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F5FA]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#969BAE] transition-colors hover:text-[#F5F5FA]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F5FA]">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-sm text-[#969BAE] transition-colors hover:text-[#F5F5FA]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Global */}
          <div className="col-span-2 border-t border-[#F5F5FA]/[0.06] pt-8 lg:col-span-2 lg:border-t-0 lg:pt-0">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F5FA]">
              Connect
            </h3>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 lg:flex-col lg:gap-3">
              {siteConfig.socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex items-center gap-1.5 text-sm text-[#969BAE] transition-colors hover:text-[#F5F5FA]"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-[#969BAE]/80">
              {siteConfig.contact.locationLabel}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F5F5FA]/[0.07] pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#969BAE]">
            © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p className="font-display text-xs font-medium tracking-[0.22em] text-[#969BAE]">
            <span className="gradient-text">∞</span> {siteConfig.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
