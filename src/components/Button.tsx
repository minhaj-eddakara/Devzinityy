import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[#168BFF] via-[#4F62FF] to-[#7B35FF] animate-gradient-btn text-[#F5F5FA] shadow-[0_10px_30px_-10px_rgba(22,139,255,0.6)] hover:shadow-[0_16px_38px_-10px_rgba(123,53,255,0.68)] hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-[#101426]/80 text-[#F5F5FA] border border-[#F5F5FA]/14 hover:border-[#168BFF]/55 hover:bg-[#141932] hover:-translate-y-0.5 active:translate-y-0',
  ghost:
    'text-[#969BAE] hover:text-[#F5F5FA] bg-transparent',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs font-medium tracking-wide rounded-full',
  md: 'px-6 py-3 text-sm font-medium rounded-full',
  lg: 'px-7 py-3.5 text-sm font-semibold rounded-full',
};

function getButtonClasses(variant: ButtonVariant, size: ButtonSize, className: string) {
  return [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-[#168BFF] focus-visible:outline-offset-2 disabled:opacity-60 disabled:pointer-events-none',
    variantClasses[variant],
    sizeClasses[size],
    className,
  ].join(' ');
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: SharedStyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={getButtonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: SharedStyleProps & LinkProps) {
  return (
    <Link className={getButtonClasses(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

export function ExternalButtonLink({
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  ...props
}: SharedStyleProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={getButtonClasses(variant, size, className)} {...props}>
      {children}
    </a>
  );
}
