import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, Menu, MessageCircle, X } from 'lucide-react';
import { getWhatsAppHref, siteConfig } from '../config/site';
import { BrandLogo } from './BrandLogo';
import { ButtonLink } from './Button';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full pt-[env(safe-area-inset-top)] transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#F5F5FA]/[0.08] bg-[#080A12]/90 backdrop-blur-xl'
          : 'border-b border-transparent bg-[#080A12]/45 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-8 lg:px-10">
        <Link
          to="/"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#168BFF]"
          aria-label="DEVZINITY Home"
        >
          <BrandLogo size="md" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#F5F5FA]'
                    : 'text-[#969BAE] hover:text-[#F5F5FA]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full border border-[#168BFF]/30 bg-gradient-to-r from-[#168BFF]/15 to-[#7B35FF]/15"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink to="/contact" size="sm">
            <span>Get Started</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5F5FA]/14 bg-[#101426]/85 text-[#F5F5FA] transition active:scale-95 hover:border-[#168BFF]/50 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[#F5F5FA]/[0.08] bg-[#080A12]/98 backdrop-blur-2xl lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 sm:px-8"
            >
              {siteConfig.nav.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: prefersReduced ? 0 : idx * 0.03 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-[48px] items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors active:scale-[0.99] ${
                        isActive
                          ? 'border border-[#168BFF]/35 bg-gradient-to-r from-[#168BFF]/15 to-[#7B35FF]/12 text-[#F5F5FA]'
                          : 'text-[#969BAE] hover:bg-[#101426]/60 hover:text-[#F5F5FA]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-55" aria-hidden="true" />
                  </NavLink>
                </motion.div>
              ))}

              <div className="mt-4 space-y-3 border-t border-[#F5F5FA]/[0.08] pt-4">
                <ButtonLink to="/contact" className="min-h-[48px] w-full" size="md">
                  <span>Get Started</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#F5F5FA]/10 bg-[#101426]/80 px-3 text-xs font-medium text-[#F5F5FA] transition active:scale-95"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#168BFF]" aria-hidden="true" />
                    <span>Email Us</span>
                  </a>
                  <a
                    href={getWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#F5F5FA]/10 bg-[#101426]/80 px-3 text-xs font-medium text-[#F5F5FA] transition active:scale-95"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#7B35FF]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
