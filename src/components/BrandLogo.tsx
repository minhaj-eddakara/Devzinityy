interface BrandLogoProps {
  className?: string;
  showTagline?: boolean;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({
  className = '',
  showTagline = false,
  iconOnly = false,
  size = 'md',
}: BrandLogoProps) {
  const iconSize =
    size === 'sm'
      ? 'h-8 w-auto'
      : size === 'lg'
        ? 'h-20 sm:h-24 w-auto'
        : 'h-8 sm:h-10 w-auto';
  const wordSize =
    size === 'sm'
      ? 'text-[14px] tracking-[0.2em]'
      : size === 'lg'
        ? 'text-xl sm:text-2xl tracking-[0.22em]'
        : 'text-[15px] sm:text-[17px] tracking-[0.2em] sm:tracking-[0.22em]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/images/devzinity-logo.png"
        alt="DEVZINITY emblem"
        width={1024}
        height={653}
        className={`${iconSize} shrink-0 object-contain drop-shadow-[0_0_14px_rgba(123,53,255,0.45)]`}
      />

      {!iconOnly && (
        <span className="flex flex-col leading-none">
          <span className={`font-display font-semibold text-[#F5F5FA] ${wordSize}`}>
            DEVZ<span className="gradient-text">I</span>NITY
          </span>
          {showTagline && (
            <span className="mt-1.5 text-[10px] font-medium tracking-[0.26em] text-[#969BAE]">
              INFINITE INNOVATION.
            </span>
          )}
        </span>
      )}
    </span>
  );
}
