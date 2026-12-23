import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Globe,
  Layers,
  Palette,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import type { ServiceIconName, ServiceItem } from '../data/services';

const iconMap: Record<ServiceIconName, typeof Code2> = {
  Code2,
  Palette,
  Globe,
  ShoppingBag,
  Layers,
  ShieldCheck,
};

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.icon];

  return (
    <article className="surface-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-5 sm:p-7 hover:-translate-y-1">
      {/* Subtle top-right hover aura */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br from-[#168BFF]/20 to-[#7B35FF]/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />

      <div className="relative flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#168BFF]/25 bg-gradient-to-br from-[#168BFF]/15 to-[#7B35FF]/15 text-[#F5F5FA] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#168BFF]/55">
          <Icon className="h-5 w-5 text-[#168BFF] transition-colors group-hover:text-[#F5F5FA]" aria-hidden="true" />
        </div>
        <span className="font-display text-xs font-medium tracking-[0.2em] text-[#969BAE]/70">
          {service.number}
        </span>
      </div>

      <h3 className="relative mt-6 font-display text-xl font-semibold text-[#F5F5FA]">
        {service.title}
      </h3>
      <p className="relative mt-3 flex-1 text-sm leading-relaxed text-[#969BAE]">
        {service.shortDescription}
      </p>

      <div className="relative mt-6 border-t border-[#F5F5FA]/[0.06] pt-5">
        <Link
          to={`/services#${service.id}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F5FA] transition-colors group-hover:text-[#168BFF]"
        >
          <span>Learn More</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
