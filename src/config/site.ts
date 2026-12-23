export interface NavItem {
  label: string;
  to: string;
}

export interface SocialLink {
  name: string;
  href: string;
  label: string;
}

export const siteConfig = {
  brandName: 'DEVZINITY',
  tagline: 'INFINITE INNOVATION.',
  heroHeading: 'WE BUILD DIGITAL EXPERIENCES.',
  supportingLine: 'Your Vision. Our Digital Creation.',
  heroDescription:
    'We transform creative ideas into powerful digital experiences through modern design, technology, and innovation.',
  description:
    'DEVZINITY is a creative digital solutions brand crafting modern websites, UI/UX design, e-commerce experiences, and custom web applications for ambitious businesses worldwide.',
  copyrightYear: new Date().getFullYear(),

  contact: {
    /** Live business email */
    email: 'devzinity@gmail.com',
    /** Digits only with country code (e.g., 15551234567). Leave empty to keep unconfigured notice or set your real number. */
    whatsappNumber: '15550000000',
    whatsappDefaultMessage:
      'Hello DEVZINITY, I would like to discuss a new digital project.',
    locationLabel: 'Working Globally · Remote-First',
    responseNote: 'Enquiries are answered during standard business days.',
  },

  /**
   * Optional EmailJS integration (client-side delivery without a custom backend).
   * Add these values to your `.env` file to activate direct email sending:
   *   VITE_EMAILJS_SERVICE_ID=...
   *   VITE_EMAILJS_TEMPLATE_ID=...
   *   VITE_EMAILJS_PUBLIC_KEY=...
   */
  emailJs: {
    serviceId: (import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined)?.trim() ?? '',
    templateId: (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined)?.trim() ?? '',
    publicKey: (import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined)?.trim() ?? '',
  },

  nav: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'Process', to: '/process' },
    { label: 'Contact', to: '/contact' },
  ] satisfies NavItem[],

  socialLinks: [
    { name: 'LinkedIn', href: 'https://linkedin.com', label: 'DEVZINITY on LinkedIn (placeholder URL)' },
    { name: 'GitHub', href: 'https://github.com', label: 'DEVZINITY on GitHub (placeholder URL)' },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/devzinity?hvrq=MWw3azh6ajl3bXRt',
      label: 'DEVZINITY on Instagram (@devzinity)',
    },
    { name: 'X', href: 'https://x.com', label: 'DEVZINITY on X (placeholder URL)' },
  ] satisfies SocialLink[],
};

export function isEmailJsConfigured(): boolean {
  return Boolean(
    siteConfig.emailJs.serviceId &&
      siteConfig.emailJs.templateId &&
      siteConfig.emailJs.publicKey
  );
}

export function getWhatsAppHref(customMessage?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  const message = encodeURIComponent(
    customMessage ?? siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${digits}?text=${message}`;
}
