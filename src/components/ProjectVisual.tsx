interface ProjectVisualProps {
  projectId: string;
  className?: string;
}

/**
 * Bespoke crisp vector & UI concept showcase artwork for each portfolio demo project.
 * Renders cleanly at any resolution with zero external image dependencies.
 */
export function ProjectVisual({ projectId, className = '' }: ProjectVisualProps) {
  switch (projectId) {
    case 'aether-finance':
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#0A0D18] ${className}`}
          aria-hidden="true"
        >
          <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#168BFF]/25 blur-3xl" />
          <div className="absolute -bottom-20 -right-10 h-60 w-60 rounded-full bg-[#7B35FF]/22 blur-3xl" />

          {/* Tilted dark glass dashboard mockup */}
          <div className="absolute inset-5 flex flex-col rounded-2xl border border-[#F5F5FA]/10 bg-[#101426]/90 p-4 shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="flex items-center justify-between border-b border-[#F5F5FA]/[0.07] pb-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#168BFF]" />
                <span className="h-2 w-2 rounded-full bg-[#7B35FF]" />
                <span className="h-2 w-2 rounded-full bg-[#F5F5FA]/20" />
              </div>
              <div className="h-2 w-20 rounded-full bg-[#F5F5FA]/12" />
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {[
                { val: '98.4%', w: 'w-10', accent: 'from-[#168BFF] to-[#4F62FF]' },
                { val: '$2.4M', w: 'w-12', accent: 'from-[#4F62FF] to-[#7B35FF]' },
                { val: '+18%', w: 'w-8', accent: 'from-[#168BFF] to-[#7B35FF]' },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#F5F5FA]/[0.06] bg-[#080A12]/70 p-2.5"
                >
                  <div className="h-1.5 w-8 rounded-full bg-[#969BAE]/30" />
                  <div className="mt-2 font-display text-xs font-semibold text-[#F5F5FA]">
                    {stat.val}
                  </div>
                  <div className={`mt-2 h-1 ${stat.w} rounded-full bg-gradient-to-r ${stat.accent}`} />
                </div>
              ))}
            </div>

            {/* Smooth area chart */}
            <div className="relative mt-3 flex-1 overflow-hidden rounded-xl border border-[#F5F5FA]/[0.06] bg-[#080A12]/75 p-2">
              <svg viewBox="0 0 320 96" className="h-full w-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="aether-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#168BFF" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#7B35FF" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="aether-line" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#168BFF" />
                    <stop offset="100%" stopColor="#7B35FF" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 72 C40 68, 60 44, 100 50 C140 56, 165 28, 210 32 C250 36, 275 16, 320 20 L320 96 L0 96 Z"
                  fill="url(#aether-fill)"
                />
                <path
                  d="M0 72 C40 68, 60 44, 100 50 C140 56, 165 28, 210 32 C250 36, 275 16, 320 20"
                  fill="none"
                  stroke="url(#aether-line)"
                  strokeWidth="2.5"
                />
                <circle cx="210" cy="32" r="4" fill="#F5F5FA" />
                <circle cx="210" cy="32" r="8" fill="#168BFF" fillOpacity="0.3" />
              </svg>
            </div>
          </div>
        </div>
      );

    case 'lumina-audio':
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#090B15] ${className}`}
          aria-hidden="true"
        >
          <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#168BFF]/30 to-[#7B35FF]/30 blur-3xl transition-transform duration-700 group-hover:scale-125" />

          {/* Studio plinth lines */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#101426] to-transparent" />
          <div className="absolute inset-x-8 bottom-9 h-px bg-gradient-to-r from-transparent via-[#168BFF]/40 to-transparent" />

          {/* Sculptural headphone silhouette */}
          <div className="relative z-10 flex h-full w-full items-center justify-center transition-transform duration-500 group-hover:scale-105">
            <svg viewBox="0 0 240 190" className="h-44 w-56">
              <defs>
                <linearGradient id="lumina-rim" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#168BFF" />
                  <stop offset="50%" stopColor="#F5F5FA" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#7B35FF" />
                </linearGradient>
                <radialGradient id="lumina-cup" cx="35%" cy="35%" r="70%">
                  <stop offset="0%" stopColor="#262F55" />
                  <stop offset="100%" stopColor="#090C18" />
                </radialGradient>
              </defs>
              {/* Headband */}
              <path
                d="M52 108 C52 44, 188 44, 188 108"
                fill="none"
                stroke="url(#lumina-rim)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M58 106 C58 52, 182 52, 182 106"
                fill="none"
                stroke="#0B0E1D"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Acoustic rings */}
              <circle cx="120" cy="112" r="56" stroke="#168BFF" strokeOpacity="0.18" strokeDasharray="3 6" fill="none" />
              <circle cx="120" cy="112" r="72" stroke="#7B35FF" strokeOpacity="0.14" fill="none" />
              {/* Left & right ear cups */}
              <rect x="38" y="96" width="32" height="58" rx="16" fill="url(#lumina-cup)" stroke="url(#lumina-rim)" strokeWidth="1.5" />
              <rect x="170" y="96" width="32" height="58" rx="16" fill="url(#lumina-cup)" stroke="url(#lumina-rim)" strokeWidth="1.5" />
              <rect x="46" y="108" width="12" height="34" rx="6" fill="#070911" />
              <rect x="182" y="108" width="12" height="34" rx="6" fill="#070911" />
            </svg>
          </div>

          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] font-medium tracking-[0.22em] text-[#969BAE]">
            <span>SERIES 04</span>
            <span className="text-[#F5F5FA]">SPATIAL EDITION</span>
          </div>
        </div>
      );

    case 'atelier-monolith':
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#0A0C16] ${className}`}
          aria-hidden="true"
        >
          {/* Architectural brutalist skylight geometry */}
          <svg
            viewBox="0 0 400 260"
            className="h-full w-full transition-transform duration-700 group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="mono-beam" x1="0.2" y1="0" x2="0.8" y2="1">
                <stop offset="0%" stopColor="#168BFF" stopOpacity="0.48" />
                <stop offset="60%" stopColor="#7B35FF" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#080A12" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="mono-wall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1B213B" />
                <stop offset="100%" stopColor="#080A12" />
              </linearGradient>
            </defs>
            <rect width="400" height="260" fill="#080A12" />
            {/* Perspective monolithic slabs */}
            <polygon points="0,0 130,0 110,260 0,260" fill="#0E1224" />
            <polygon points="270,0 400,0 400,260 290,260" fill="#0C1020" />
            <polygon points="130,0 270,0 290,260 110,260" fill="url(#mono-wall)" opacity="0.55" />
            {/* Skylight diagonal beam */}
            <polygon points="155,0 248,0 325,260 95,260" fill="url(#mono-beam)" />
            {/* Crisp architectural frame lines */}
            <line x1="130" y1="0" x2="110" y2="260" stroke="#F5F5FA" strokeOpacity="0.12" />
            <line x1="270" y1="0" x2="290" y2="260" stroke="#F5F5FA" strokeOpacity="0.12" />
            <rect x="165" y="76" width="70" height="122" fill="#080A12" fillOpacity="0.65" stroke="#168BFF" strokeOpacity="0.35" />
            <line x1="40" y1="210" x2="360" y2="210" stroke="#F5F5FA" strokeOpacity="0.08" />
          </svg>
        </div>
      );

    case 'pulse-biometrics':
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#080B16] ${className}`}
          aria-hidden="true"
        >
          <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#168BFF]/28 blur-3xl" />
          <div className="absolute -bottom-16 -left-8 h-52 w-52 rounded-full bg-[#7B35FF]/24 blur-3xl" />

          {/* Stacked translucent glass biometric panels */}
          <div className="relative flex h-full w-full items-center justify-center p-6">
            <div className="glass-panel absolute left-10 top-10 h-32 w-48 -rotate-6 rounded-2xl border-[#168BFF]/25 opacity-65 transition-transform duration-500 group-hover:-rotate-3 group-hover:-translate-x-1" />
            <div className="glass-panel relative z-10 flex w-full max-w-[260px] flex-col rounded-2xl border-[#F5F5FA]/14 p-4 shadow-2xl transition-transform duration-500 group-hover:scale-[1.04]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#168BFF]">
                  RHYTHM INDEX
                </span>
                <span className="h-2 w-2 rounded-full bg-[#168BFF] shadow-[0_0_10px_#168BFF]" />
              </div>
              <div className="mt-2 font-display text-2xl font-semibold text-[#F5F5FA]">
                92 <span className="text-xs font-normal text-[#969BAE]">/ 100</span>
              </div>
              <svg viewBox="0 0 220 60" className="mt-3 h-14 w-full">
                <defs>
                  <linearGradient id="pulse-stroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#168BFF" />
                    <stop offset="100%" stopColor="#7B35FF" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 32 Q25 32, 38 14 T74 32 T110 22 T148 36 T186 16 T220 28"
                  fill="none"
                  stroke="url(#pulse-stroke)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M0 44 Q32 24, 62 42 T124 38 T182 40 T220 34"
                  fill="none"
                  stroke="#F5F5FA"
                  strokeOpacity="0.16"
                  strokeWidth="1.4"
                />
              </svg>
            </div>
          </div>
        </div>
      );

    case 'nexa-cloud':
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#070914] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 400 260"
            className="h-full w-full transition-transform duration-700 group-hover:scale-105"
          >
            <defs>
              <radialGradient id="nexa-glow" cx="50%" cy="50%" r="45%">
                <stop offset="0%" stopColor="#7B35FF" stopOpacity="0.32" />
                <stop offset="60%" stopColor="#168BFF" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#080A12" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="nexa-link" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#168BFF" />
                <stop offset="100%" stopColor="#7B35FF" />
              </linearGradient>
            </defs>
            <rect width="400" height="260" fill="url(#nexa-glow)" />
            {/* Neural fiber connections */}
            {[
              [80, 72, 200, 130],
              [92, 188, 200, 130],
              [318, 72, 200, 130],
              [312, 192, 200, 130],
              [80, 72, 200, 48],
              [318, 72, 200, 48],
              [92, 188, 200, 214],
              [312, 192, 200, 214],
              [200, 48, 200, 130],
              [200, 130, 200, 214],
            ].map(([x1, y1, x2, y2], idx) => (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="url(#nexa-link)"
                strokeOpacity={idx < 4 ? '0.65' : '0.28'}
                strokeWidth={idx < 4 ? '1.8' : '1.1'}
              />
            ))}
            {/* Outer nodes */}
            {[
              [80, 72, 7],
              [92, 188, 6],
              [318, 72, 7],
              [312, 192, 6],
              [200, 48, 5],
              [200, 214, 5],
            ].map(([cx, cy, r], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r={r * 2.2} fill="#168BFF" fillOpacity="0.16" />
                <circle cx={cx} cy={cy} r={r} fill="#101426" stroke="url(#nexa-link)" strokeWidth="2" />
              </g>
            ))}
            {/* Center hub */}
            <circle cx="200" cy="130" r="34" fill="#7B35FF" fillOpacity="0.14" stroke="#7B35FF" strokeOpacity="0.3" strokeDasharray="4 5" />
            <circle cx="200" cy="130" r="18" fill="#101426" stroke="url(#nexa-link)" strokeWidth="2.5" />
            <circle cx="200" cy="130" r="5" fill="#F5F5FA" />
          </svg>
        </div>
      );

    case 'kronos-workspace':
    default:
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#090C18] ${className}`}
          aria-hidden="true"
        >
          <div className="absolute -bottom-16 -right-12 h-56 w-56 rounded-full bg-[#7B35FF]/24 blur-3xl" />
          <div className="absolute -left-10 top-0 h-44 w-44 rounded-full bg-[#168BFF]/18 blur-3xl" />

          {/* Minimal matte tablet workspace UI */}
          <div className="absolute inset-6 flex overflow-hidden rounded-2xl border border-[#F5F5FA]/12 bg-[#0D1122] shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]">
            {/* Sidebar */}
            <div className="flex w-14 flex-col items-center gap-3 border-r border-[#F5F5FA]/[0.07] bg-[#080A12]/80 py-4">
              <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-[#168BFF] to-[#7B35FF]" />
              <div className="mt-2 h-2 w-6 rounded-full bg-[#F5F5FA]/20" />
              <div className="h-2 w-6 rounded-full bg-[#168BFF]/50" />
              <div className="h-2 w-6 rounded-full bg-[#F5F5FA]/12" />
              <div className="h-2 w-6 rounded-full bg-[#F5F5FA]/12" />
            </div>

            {/* Main content bars */}
            <div className="flex flex-1 flex-col gap-3 p-4">
              <div className="flex items-center justify-between">
                <div className="h-2.5 w-28 rounded-full bg-[#F5F5FA]/70" />
                <div className="h-5 w-14 rounded-full bg-gradient-to-r from-[#168BFF]/30 to-[#7B35FF]/30 border border-[#168BFF]/40" />
              </div>

              <div className="mt-1 space-y-2.5">
                {[
                  { pct: 'w-[84%]', color: 'from-[#168BFF] to-[#5260FF]' },
                  { pct: 'w-[66%]', color: 'from-[#4F62FF] to-[#7B35FF]' },
                  { pct: 'w-[92%]', color: 'from-[#168BFF] to-[#7B35FF]' },
                  { pct: 'w-[54%]', color: 'from-[#7B35FF] to-[#168BFF]' },
                ].map((row, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#F5F5FA]/[0.06] bg-[#101426]/80 px-3 py-2"
                  >
                    <div className="h-2 w-12 rounded-full bg-[#969BAE]/35" />
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#080A12]">
                      <div className={`h-full ${row.pct} rounded-full bg-gradient-to-r ${row.color}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
  }
}
