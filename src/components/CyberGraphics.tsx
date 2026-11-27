import React from 'react';

export function CardCircuitAccent({
  position = 'bottom-right',
  tone = 'mixed',
}: {
  position?: 'top-right' | 'bottom-right' | 'top-left' | 'bottom-left';
  tone?: 'blue' | 'purple' | 'cyan' | 'mixed';
}) {
  const primaryColor =
    tone === 'purple' ? '#9333FF' : tone === 'cyan' ? '#00D9FF' : '#168BFF';
  const secondaryColor =
    tone === 'blue' ? '#00D9FF' : tone === 'cyan' ? '#168BFF' : '#9333FF';

  const positionClasses =
    position === 'top-right'
      ? 'top-0 right-0'
      : position === 'top-left'
        ? 'top-0 left-0 -scale-x-100'
        : position === 'bottom-left'
          ? 'bottom-0 left-0 -scale-x-100 -scale-y-100'
          : 'bottom-0 right-0 -scale-y-100';

  return (
    <svg
      className={`pointer-events-none absolute ${positionClasses} w-36 h-24 opacity-80`}
      viewBox="0 0 144 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Sharp 90-degree branching PCB traces */}
      <path
        d="M 144 16 H 104 V 40 H 64 V 22 H 32"
        stroke={primaryColor}
        strokeOpacity="0.48"
        strokeWidth="1.3"
      />
      <path
        d="M 144 34 H 118 V 64 H 78 V 82"
        stroke={secondaryColor}
        strokeOpacity="0.44"
        strokeWidth="1.2"
      />
      <path
        d="M 104 40 V 60 H 46"
        stroke={primaryColor}
        strokeOpacity="0.32"
        strokeWidth="1"
      />

      {/* Animated traveling light pulse */}
      <path
        d="M 144 16 H 104 V 40 H 64 V 22 H 32"
        stroke={secondaryColor}
        strokeOpacity="0.9"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="animate-card-trace"
      />

      {/* Glowing solder vias & technical ticks */}
      <g className="animate-node-pulse">
        <circle cx="32" cy="22" r="4.5" fill="#050914" stroke={primaryColor} strokeOpacity="0.65" strokeWidth="1" />
        <circle cx="32" cy="22" r="2" fill={primaryColor} />
      </g>
      <g className="animate-node-pulse" style={{ animationDelay: '1.1s' }}>
        <circle cx="78" cy="82" r="4.5" fill="#050914" stroke={secondaryColor} strokeOpacity="0.65" strokeWidth="1" />
        <circle cx="78" cy="82" r="2" fill={secondaryColor} />
      </g>
      <circle cx="46" cy="60" r="1.8" fill="#00D9FF" fillOpacity="0.85" />
      <circle cx="104" cy="40" r="1.8" fill={primaryColor} fillOpacity="0.85" />
    </svg>
  );
}

export function SectionCircuitOverlay({
  tone = 'mixed',
  variant = 'full',
}: {
  tone?: 'blue' | 'purple' | 'cyan' | 'mixed';
  variant?: 'full' | 'compact';
}) {
  const c1 = tone === 'purple' ? '#9333FF' : tone === 'cyan' ? '#00D9FF' : '#168BFF';
  const c2 = tone === 'blue' ? '#00D9FF' : tone === 'cyan' ? '#168BFF' : '#9333FF';

  return (
    <svg
      className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
      viewBox="0 0 800 360"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Left-side 90-degree branching bus */}
      <path
        d="M 0 54 H 64 V 118 H 128 V 84 H 196"
        stroke={c1}
        strokeOpacity="0.34"
        strokeWidth="1.2"
      />
      <path
        d="M 0 284 H 86 V 222 H 158 V 262"
        stroke={c2}
        strokeOpacity="0.3"
        strokeWidth="1.1"
      />
      <path
        d="M 0 54 H 64 V 118 H 128 V 84 H 196"
        stroke="#00D9FF"
        strokeOpacity="0.72"
        strokeWidth="1.6"
        strokeLinecap="round"
        className="animate-card-trace"
      />

      {/* Middle-zone connecting PCB bridge */}
      {variant === 'full' && (
        <>
          <path
            d="M 275 180 H 370 V 136 H 468 V 204 H 555"
            stroke={c1}
            strokeOpacity="0.22"
            strokeWidth="1.1"
          />
          <path
            d="M 332 325 V 266 H 430 V 298 H 525"
            stroke={c2}
            strokeOpacity="0.22"
            strokeWidth="1.05"
          />
          <path
            d="M 275 180 H 370 V 136 H 468 V 204 H 555"
            stroke={c2}
            strokeOpacity="0.58"
            strokeWidth="1.45"
            strokeLinecap="round"
            className="animate-card-trace"
            style={{ animationDelay: '1.8s' }}
          />
          <g className="animate-node-pulse" style={{ animationDelay: '0.6s' }}>
            <circle cx="370" cy="136" r="4" fill="#050914" stroke={c1} strokeOpacity="0.55" strokeWidth="1" />
            <circle cx="370" cy="136" r="1.8" fill="#00D9FF" />
          </g>
          <g className="animate-node-pulse" style={{ animationDelay: '1.4s' }}>
            <circle cx="468" cy="204" r="4" fill="#050914" stroke={c2} strokeOpacity="0.55" strokeWidth="1" />
            <circle cx="468" cy="204" r="1.8" fill={c2} />
          </g>
          <circle cx="525" cy="298" r="1.8" fill="#00D9FF" fillOpacity="0.7" />
        </>
      )}

      {/* Left-side glowing solder nodes */}
      <g className="animate-node-pulse">
        <circle cx="196" cy="84" r="4" fill="#050914" stroke={c1} strokeOpacity="0.6" strokeWidth="1" />
        <circle cx="196" cy="84" r="1.8" fill={c1} />
      </g>
      <g className="animate-node-pulse" style={{ animationDelay: '1s' }}>
        <circle cx="158" cy="262" r="4" fill="#050914" stroke={c2} strokeOpacity="0.6" strokeWidth="1" />
        <circle cx="158" cy="262" r="1.8" fill={c2} />
      </g>
      <circle cx="64" cy="118" r="1.6" fill="#00D9FF" fillOpacity="0.75" />
      <circle cx="86" cy="222" r="1.6" fill={c2} fillOpacity="0.75" />
    </svg>
  );
}

export function SecurityScoreGauge({
  score,
  label = 'Sample Index',
}: {
  score: number;
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(100, score));
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const arcFraction = 0.78;
  const arcLength = circumference * arcFraction;
  const filledLength = arcLength * (clamped / 100);

  const ratingLabel =
    clamped >= 85 ? 'Hardened' : clamped >= 70 ? 'Moderate Risk' : 'Elevated Exposure';
  const ratingColor =
    clamped >= 85 ? 'text-[#00D9FF]' : clamped >= 70 ? 'text-[#60A5FA]' : 'text-amber-300';

  const tickAngles = [-135, -108, -81, -54, -27, 0, 27, 54, 81, 108, 135];

  return (
    <div className="relative flex flex-col items-center justify-center py-2">
      <svg
        width="184"
        height="164"
        viewBox="0 0 184 164"
        className="overflow-visible"
        role="img"
        aria-label={`Security score gauge showing ${clamped} out of 100`}
      >
        <defs>
          <linearGradient id="score-arc-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9333FF" />
            <stop offset="52%" stopColor="#168BFF" />
            <stop offset="100%" stopColor="#00D9FF" />
          </linearGradient>
          <radialGradient id="score-center-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#168BFF" stopOpacity="0.3" />
            <stop offset="65%" stopColor="#9333FF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#050914" stopOpacity="0" />
          </radialGradient>
          <filter id="score-glow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Animated Breathing Inner Depth Halo */}
        <circle cx="92" cy="88" r="58" fill="url(#score-center-halo)" className="animate-glow-breathe" />

        {/* Outer Calibration Ring & Ticks */}
        <circle
          cx="92"
          cy="88"
          r="78"
          fill="none"
          stroke="rgba(22, 139, 255, 0.28)"
          strokeWidth="1"
          strokeDasharray="2 6"
        />
        {tickAngles.map((deg) => (
          <line
            key={deg}
            x1="92"
            y1="8"
            x2="92"
            y2="13"
            stroke="rgba(0, 217, 255, 0.55)"
            strokeWidth="1.2"
            transform={`rotate(${deg} 92 88)`}
          />
        ))}

        {/* Track Arc */}
        <circle
          cx="92"
          cy="88"
          r={radius}
          fill="none"
          stroke="rgba(24, 36, 68, 0.9)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${arcLength} ${circumference}`}
          transform="rotate(130 92 88)"
        />

        {/* Active Gradient Arc */}
        <circle
          cx="92"
          cy="88"
          r={radius}
          fill="none"
          stroke="url(#score-arc-grad)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${filledLength} ${circumference}`}
          transform="rotate(130 92 88)"
          filter="url(#score-glow)"
          style={{ transition: 'stroke-dasharray 700ms cubic-bezier(0.16, 1, 0.3, 1)' }}
        />

        {/* Center Readout */}
        <text
          x="92"
          y="86"
          textAnchor="middle"
          className="fill-white font-display font-bold tabular-nums drop-shadow-[0_0_14px_rgba(22,139,255,0.55)]"
          style={{ fontSize: '36px' }}
        >
          {clamped}
        </text>
        <text
          x="92"
          y="107"
          textAnchor="middle"
          className="fill-[#00D9FF]/85 font-mono"
          style={{ fontSize: '10.5px', letterSpacing: '0.08em' }}
        >
          / 100 INDEX
        </text>
      </svg>

      <div className="flex items-center gap-2 text-xs -mt-1">
        <span className={`font-semibold ${ratingColor}`}>{ratingLabel}</span>
        <span className="text-slate-600" aria-hidden="true">·</span>
        <span className="text-slate-400">{label}</span>
      </div>
    </div>
  );
}

export function CyberRadarVisual({
  activeNodes = 6,
  scanning = false,
}: {
  activeNodes?: number;
  scanning?: boolean;
}) {
  return (
    <div className="relative flex items-center justify-center select-none">
      <svg
        width="220"
        height="220"
        viewBox="0 0 220 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-44 h-44 sm:w-48 sm:h-48"
      >
        <defs>
          <radialGradient id="radar-ambient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#8B5CF6" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="radar-sweep-grad" x1="110" y1="110" x2="195" y2="55" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="shield-stroke-grad" x1="88" y1="78" x2="132" y2="142" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
        </defs>

        <circle cx="110" cy="110" r="106" fill="url(#radar-ambient)" className="animate-glow-breathe" />

        {/* Concentric telemetry rings */}
        <circle cx="110" cy="110" r="96" stroke="rgba(59, 130, 246, 0.22)" strokeWidth="1" strokeDasharray="3 5" />
        <circle cx="110" cy="110" r="72" stroke="rgba(139, 92, 246, 0.24)" strokeWidth="1" />
        <circle cx="110" cy="110" r="46" stroke="rgba(34, 211, 238, 0.25)" strokeWidth="1" />

        {/* Crosshair axes */}
        <line x1="14" y1="110" x2="206" y2="110" stroke="rgba(148, 163, 184, 0.12)" strokeWidth="1" />
        <line x1="110" y1="14" x2="110" y2="206" stroke="rgba(148, 163, 184, 0.12)" strokeWidth="1" />

        {/* Rotating Radar Sweep Wedge */}
        <g className={scanning ? 'animate-radar-spin' : 'animate-radar-spin'} style={{ animationDuration: scanning ? '3.5s' : '10s' }}>
          <path
            d="M110 110 L110 14 A96 96 0 0 1 193 62 Z"
            fill="url(#radar-sweep-grad)"
          />
          <line x1="110" y1="110" x2="110" y2="14" stroke="#22D3EE" strokeOpacity="0.65" strokeWidth="1.5" />
        </g>

        {/* Circuit Node Connections */}
        <path d="M52 68 L84 94 M168 70 L136 94 M56 154 L86 128 M164 152 L134 128" stroke="rgba(96, 165, 250, 0.34)" strokeWidth="1" />
        <circle cx="52" cy="68" r="3.5" fill="#22D3EE" fillOpacity="0.9" className="animate-node-pulse" />
        <circle cx="168" cy="70" r="3.5" fill="#A78BFA" fillOpacity="0.9" className="animate-node-pulse" style={{ animationDelay: '0.8s' }} />
        <circle cx="56" cy="154" r="3" fill="#3B82F6" fillOpacity="0.85" />
        <circle cx="164" cy="152" r="3.5" fill="#F43F5E" fillOpacity="0.9" className="animate-node-pulse" style={{ animationDelay: '1.4s' }} />
        {activeNodes > 4 && (
          <>
            <circle cx="110" cy="26" r="2.5" fill="#38BDF8" fillOpacity="0.85" />
            <circle cx="192" cy="110" r="2.5" fill="#A78BFA" fillOpacity="0.85" />
          </>
        )}

        {/* Central Geometric Shield */}
        <path
          d="M110 78L134 87.5V106.5C134 122 123.5 135 110 140C96.5 135 86 122 86 106.5V87.5L110 78Z"
          fill="#0B1325"
          stroke="url(#shield-stroke-grad)"
          strokeWidth="2"
        />
        <circle cx="110" cy="108" r="9" stroke="#60A5FA" strokeWidth="1.5" />
        <circle cx="110" cy="108" r="3" fill="#22D3EE" />
      </svg>
    </div>
  );
}

export function AiNeuralOrb({ active = true }: { active?: boolean }) {
  return (
    <div className="relative flex items-center justify-center shrink-0">
      <svg
        width="88"
        height="88"
        viewBox="0 0 88 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="ai-orb-core" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="45%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#7C3AED" />
          </radialGradient>
          <radialGradient id="ai-orb-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.38" />
            <stop offset="70%" stopColor="#06B6D4" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
          </radialGradient>
          <filter id="ai-orb-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="44" cy="44" r="42" fill="url(#ai-orb-halo)" className="animate-glow-breathe" />

        <g className={active ? 'animate-radar-spin' : ''}>
          <ellipse
            cx="44"
            cy="44"
            rx="34"
            ry="15"
            transform="rotate(-24 44 44)"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <circle cx="14" cy="57" r="2.5" fill="#22D3EE" />
        </g>

        <g className={active ? 'animate-orbit-reverse' : ''}>
          <ellipse
            cx="44"
            cy="44"
            rx="34"
            ry="15"
            transform="rotate(34 44 44)"
            stroke="#A78BFA"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <circle cx="72" cy="63" r="2.5" fill="#C084FC" />
        </g>

        <circle
          cx="44"
          cy="44"
          r="16"
          fill="url(#ai-orb-core)"
          filter="url(#ai-orb-glow)"
        />
        <circle cx="39" cy="39" r="4" fill="#FFFFFF" fillOpacity="0.45" />
      </svg>
    </div>
  );
}

export function EmptyShieldIllustration() {
  return (
    <svg
      width="120"
      height="104"
      viewBox="0 0 120 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="mx-auto animate-subtle-float"
    >
      <defs>
        <linearGradient id="empty-shield-grad" x1="34" y1="16" x2="86" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <path d="M10 52H34M86 52H110M24 28L38 40M96 28L82 40" stroke="rgba(96, 165, 250, 0.3)" strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="10" cy="52" r="2.5" fill="#22D3EE" fillOpacity="0.65" />
      <circle cx="110" cy="52" r="2.5" fill="#A78BFA" fillOpacity="0.65" />
      <circle cx="24" cy="28" r="2" fill="#3B82F6" fillOpacity="0.6" />
      <circle cx="96" cy="28" r="2" fill="#8B5CF6" fillOpacity="0.6" />
      <path
        d="M60 16L86 26.5V48.5C86 67 74.5 82.5 60 88C45.5 82.5 34 67 34 48.5V26.5L60 16Z"
        fill="#0D1528"
        stroke="url(#empty-shield-grad)"
        strokeWidth="1.8"
      />
      <path
        d="M50 51L57 58L71 43"
        stroke="#22D3EE"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
