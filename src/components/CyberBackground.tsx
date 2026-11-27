import React from 'react';
import { PageId } from '../types/security';

interface CyberBackgroundProps {
  activePage: PageId;
}

type CompositionPreset = 'dashboard' | 'scan' | 'analyst' | 'findings' | 'ops';

function getPreset(page: PageId): CompositionPreset {
  switch (page) {
    case PageId.Dashboard:
      return 'dashboard';
    case PageId.NewScan:
      return 'scan';
    case PageId.AiAnalyst:
      return 'analyst';
    case PageId.Findings:
    case PageId.Remediation:
      return 'findings';
    default:
      return 'ops';
  }
}

export function CyberBackground({ activePage }: CyberBackgroundProps) {
  const preset = getPreset(activePage);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* 1. Deep Navy Layered Radial Depth Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 58% at 52% -8%, rgba(22, 139, 255, 0.14) 0%, rgba(16, 20, 48, 0.88) 44%, #050914 100%)',
        }}
      />

      {/* 2. Peripheral Technical Blueprint Accent (masked to upper-right only, never uniform full-screen grid) */}
      <div className="absolute inset-0 cyber-grid-bg opacity-65" />

      {/* 3. Subtle Diagonal Technical Drafting Lines in Corner Sectors */}
      <div
        className="absolute inset-0 cyber-diagonal-blueprint transition-opacity duration-500"
        style={{
          opacity: preset === 'scan' ? 0.7 : 0.45,
          maskImage:
            preset === 'scan'
              ? 'radial-gradient(circle at 60% 35%, black 5%, transparent 58%)'
              : 'radial-gradient(circle at 14% 88%, black 0%, transparent 44%)',
          WebkitMaskImage:
            preset === 'scan'
              ? 'radial-gradient(circle at 60% 35%, black 5%, transparent 58%)'
              : 'radial-gradient(circle at 14% 88%, black 0%, transparent 44%)',
        }}
      />

      {/* 4. Layered Radial Ambient Glows (#168BFF Electric Blue, #9333FF Vivid Purple, #00D9FF Cyan) */}
      {preset === 'dashboard' && (
        <>
          <div className="absolute -top-36 left-[20%] h-[500px] w-[620px] rounded-full bg-[#168BFF]/16 blur-[135px]" />
          <div className="absolute top-[24%] -right-24 h-[520px] w-[520px] rounded-full bg-[#9333FF]/18 blur-[145px]" />
          <div className="absolute -bottom-32 left-[38%] h-[380px] w-[540px] rounded-full bg-[#00D9FF]/12 blur-[130px]" />
        </>
      )}

      {preset === 'scan' && (
        <>
          <div className="absolute top-[8%] left-[36%] h-[460px] w-[580px] rounded-full bg-[#00D9FF]/16 blur-[135px]" />
          <div className="absolute bottom-[4%] right-[10%] h-[440px] w-[440px] rounded-full bg-[#168BFF]/18 blur-[130px]" />
          <div className="absolute top-[44%] left-[12%] h-[360px] w-[360px] rounded-full bg-[#9333FF]/14 blur-[125px]" />
        </>
      )}

      {preset === 'analyst' && (
        <>
          <div className="absolute top-[4%] right-[16%] h-[500px] w-[560px] rounded-full bg-[#9333FF]/22 blur-[145px]" />
          <div className="absolute top-[38%] left-[18%] h-[420px] w-[460px] rounded-full bg-[#168BFF]/16 blur-[130px]" />
          <div className="absolute bottom-[4%] right-[30%] h-[340px] w-[420px] rounded-full bg-[#00D9FF]/12 blur-[125px]" />
        </>
      )}

      {preset === 'findings' && (
        <>
          <div className="absolute -top-24 right-[18%] h-[440px] w-[520px] rounded-full bg-[#9333FF]/16 blur-[135px]" />
          <div className="absolute bottom-[8%] left-[18%] h-[420px] w-[480px] rounded-full bg-[#168BFF]/16 blur-[130px]" />
          <div className="absolute top-[36%] right-[10%] h-[300px] w-[300px] rounded-full bg-[#00D9FF]/10 blur-[120px]" />
        </>
      )}

      {preset === 'ops' && (
        <>
          <div className="absolute top-[10%] left-[24%] h-[420px] w-[540px] rounded-full bg-[#168BFF]/15 blur-[135px]" />
          <div className="absolute bottom-[6%] right-[16%] h-[420px] w-[480px] rounded-full bg-[#9333FF]/16 blur-[135px]" />
        </>
      )}

      {/* 5. Faint Hexagonal Honeycomb Clusters in Masked Corner Sectors */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="cyber-hex-pattern"
            width="52"
            height="90"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M26 0 L52 15 V45 L26 60 L0 45 V15 Z M26 60 L52 75 V90 M0 75 L26 60"
              fill="none"
              stroke="rgba(22, 139, 255, 0.14)"
              strokeWidth="0.85"
            />
          </pattern>

          <radialGradient id="hex-mask-tr" cx="88%" cy="18%" r="36%">
            <stop offset="0%" stopColor="white" stopOpacity="0.9" />
            <stop offset="65%" stopColor="white" stopOpacity="0.3" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="hex-mask-bl" cx="16%" cy="84%" r="32%">
            <stop offset="0%" stopColor="white" stopOpacity="0.8" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="hex-mask-mid" cx="48%" cy="48%" r="28%">
            <stop offset="0%" stopColor="white" stopOpacity="0.55" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <mask id="hex-sector-mask">
            <rect width="100%" height="100%" fill="url(#hex-mask-tr)" />
            <rect width="100%" height="100%" fill="url(#hex-mask-bl)" />
            <rect width="100%" height="100%" fill="url(#hex-mask-mid)" />
          </mask>
        </defs>

        <rect
          width="100%"
          height="100%"
          fill="url(#cyber-hex-pattern)"
          mask="url(#hex-sector-mask)"
        />
      </svg>

      {/* 6. Detailed Branching 90-Degree PCB Circuit-Board Network, Nodes & Light Pulses */}
      <svg
        viewBox="0 0 1600 960"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="pcb-blue-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#168BFF" stopOpacity="0.12" />
            <stop offset="50%" stopColor="#00D9FF" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#9333FF" stopOpacity="0.16" />
          </linearGradient>

          <linearGradient id="pcb-purple-blue" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9333FF" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#168BFF" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#00D9FF" stopOpacity="0.14" />
          </linearGradient>

          <filter id="pcb-node-glow" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Asymmetrical 90-Degree Branching Circuit-Board Trunks & Sub-Branches */}
        <g fill="none" strokeLinecap="square" strokeLinejoin="miter">
          {/* Top-Left Asymmetrical Branching Bus */}
          <path
            d="M 120 76 H 380 V 142 H 640 V 96 H 890"
            stroke="url(#pcb-blue-cyan)"
            strokeWidth="1.4"
          />
          <path
            d="M 240 76 V 192 H 430 V 256 H 545"
            stroke="#168BFF"
            strokeOpacity="0.28"
            strokeWidth="1.15"
          />
          <path
            d="M 380 142 H 310 V 225 H 210"
            stroke="#00D9FF"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          <path
            d="M 640 142 V 210 H 760 V 168"
            stroke="#9333FF"
            strokeOpacity="0.26"
            strokeWidth="1.1"
          />

          {/* Top-Right Asymmetrical Branching Bus */}
          <path
            d="M 1590 120 H 1360 V 198 H 1160 V 290 H 1045"
            stroke="url(#pcb-purple-blue)"
            strokeWidth="1.45"
          />
          <path
            d="M 1590 158 H 1410 V 242 H 1245 V 355 H 1330"
            stroke="#9333FF"
            strokeOpacity="0.3"
            strokeWidth="1.15"
          />
          <path
            d="M 1360 120 V 58 H 1210 V 112 H 1090"
            stroke="#00D9FF"
            strokeOpacity="0.26"
            strokeWidth="1.05"
          />
          <path
            d="M 1245 242 H 1120 V 185"
            stroke="#168BFF"
            strokeOpacity="0.25"
            strokeWidth="1"
          />

          {/* Left-Side Full-Height Asymmetrical PCB Spine (visible behind sidebar & left gutter) */}
          <path
            d="M 18 110 H 120 V 260 H 58 V 430 H 190 V 585 H 92 V 765 H 215"
            stroke="url(#pcb-blue-cyan)"
            strokeWidth="1.35"
          />
          <path
            d="M 120 260 H 245 V 340 H 335 V 430 H 460"
            stroke="#00D9FF"
            strokeOpacity="0.32"
            strokeWidth="1.15"
          />
          <path
            d="M 150 380 H 275 V 460 H 360 V 545 H 250"
            stroke="#168BFF"
            strokeOpacity="0.3"
            strokeWidth="1.15"
          />
          <path
            d="M 275 460 V 620 H 445 V 555 H 580"
            stroke="#9333FF"
            strokeOpacity="0.28"
            strokeWidth="1.1"
          />

          {/* Middle-Corridor 90-Degree Branching Bus Matrix */}
          <path
            d="M 480 315 H 670 V 250 H 860 V 345 H 1045 V 290"
            stroke="url(#pcb-blue-cyan)"
            strokeWidth="1.3"
          />
          <path
            d="M 520 515 H 715 V 440 H 925 V 535 H 1130 V 475 H 1265"
            stroke="url(#pcb-purple-blue)"
            strokeWidth="1.3"
          />
          <path
            d="M 670 315 V 440 M 860 345 V 440 M 715 515 V 665 H 895 V 605 H 1045"
            stroke="#168BFF"
            strokeOpacity="0.26"
            strokeWidth="1.1"
          />
          <path
            d="M 545 256 V 390 H 630 V 480 H 520"
            stroke="#9333FF"
            strokeOpacity="0.24"
            strokeWidth="1.05"
          />

          {/* Bottom-Left Asymmetrical Branching Bus */}
          <path
            d="M 140 860 H 410 V 785 H 690 V 845 H 970"
            stroke="url(#pcb-blue-cyan)"
            strokeWidth="1.45"
          />
          <path
            d="M 260 860 V 915 H 520 V 835 H 635"
            stroke="#00D9FF"
            strokeOpacity="0.28"
            strokeWidth="1.15"
          />
          <path
            d="M 410 785 V 705 H 530 V 742"
            stroke="#9333FF"
            strokeOpacity="0.26"
            strokeWidth="1.05"
          />

          {/* Bottom-Right Asymmetrical Branching Bus */}
          <path
            d="M 1585 815 H 1325 V 735 H 1095 V 795 H 995"
            stroke="url(#pcb-purple-blue)"
            strokeWidth="1.4"
          />
          <path
            d="M 1585 770 H 1390 V 675 H 1265 V 590"
            stroke="#168BFF"
            strokeOpacity="0.28"
            strokeWidth="1.1"
          />
          <path
            d="M 1325 815 V 895 H 1170 V 842"
            stroke="#00D9FF"
            strokeOpacity="0.24"
            strokeWidth="1"
          />

          {/* Page-Specific Subtle Structural Circuit Geometry */}
          {preset === 'dashboard' && (
            <g stroke="#168BFF" strokeOpacity="0.18" strokeWidth="1">
              <circle cx="1310" cy="240" r="185" strokeDasharray="3 8" />
              <circle cx="1310" cy="240" r="265" strokeDasharray="2 12" stroke="#9333FF" strokeOpacity="0.18" />
            </g>
          )}

          {preset === 'scan' && (
            <g stroke="#00D9FF" strokeOpacity="0.24" strokeWidth="1.1">
              <path d="M 390 430 H 630 V 350 H 1040" />
              <path d="M 390 505 H 590 V 585 H 1090" stroke="#9333FF" strokeOpacity="0.24" />
            </g>
          )}

          {preset === 'analyst' && (
            <g stroke="#9333FF" strokeOpacity="0.26" strokeWidth="1.1">
              <path d="M 550 220 H 740 V 155 H 980 V 245 H 1190 V 155 H 1390" />
              <path d="M 740 220 V 345 H 910 V 385 H 1110 V 245" stroke="#00D9FF" strokeOpacity="0.22" />
            </g>
          )}

          {preset === 'findings' && (
            <g stroke="#168BFF" strokeOpacity="0.22" strokeWidth="1.1">
              <path d="M 290 250 H 435 V 345 H 435 V 615 H 335" />
              <path d="M 1450 310 H 1270 V 410 H 1270 V 645" stroke="#9333FF" strokeOpacity="0.24" />
            </g>
          )}
        </g>

        {/* Animated Traveling Light Pulses along Key 90-Degree Circuit Branches */}
        <g fill="none" strokeWidth="2" strokeLinecap="round">
          <path
            d="M 120 76 H 380 V 142 H 640 V 96 H 890"
            stroke="#00D9FF"
            strokeOpacity="0.72"
            className="animate-circuit-flow"
          />
          <path
            d="M 1590 120 H 1360 V 198 H 1160 V 290 H 1045"
            stroke="#9333FF"
            strokeOpacity="0.68"
            className="animate-circuit-flow-slow"
          />
          <path
            d="M 140 860 H 410 V 785 H 690 V 845 H 970"
            stroke="#168BFF"
            strokeOpacity="0.7"
            className="animate-circuit-flow-slow"
          />
          <path
            d="M 1585 815 H 1325 V 735 H 1095 V 795 H 995"
            stroke="#00D9FF"
            strokeOpacity="0.62"
            className="animate-circuit-flow"
          />
          <path
            d="M 1585 770 H 1390 V 675 H 1265 V 590"
            stroke="#9333FF"
            strokeOpacity="0.58"
            className="animate-circuit-flow"
          />
          {/* Animated pulses across Left Spine & Middle Corridor */}
          <path
            d="M 18 110 H 120 V 260 H 58 V 430 H 190 V 585 H 92 V 765 H 215"
            stroke="#00D9FF"
            strokeOpacity="0.65"
            className="animate-circuit-flow-slow"
          />
          <path
            d="M 480 315 H 670 V 250 H 860 V 345 H 1045 V 290"
            stroke="#168BFF"
            strokeOpacity="0.68"
            className="animate-circuit-flow"
          />
          <path
            d="M 520 515 H 715 V 440 H 925 V 535 H 1130 V 475 H 1265"
            stroke="#9333FF"
            strokeOpacity="0.64"
            className="animate-circuit-flow-slow"
          />
        </g>

        {/* Glowing Connection Nodes, Solder Via Rings & Digital Micro-Dots */}
        <g>
          {[
            { cx: 120, cy: 76, color: '#00D9FF' },
            { cx: 120, cy: 260, color: '#00D9FF' },
            { cx: 190, cy: 430, color: '#168BFF' },
            { cx: 92, cy: 585, color: '#9333FF' },
            { cx: 215, cy: 765, color: '#00D9FF' },
            { cx: 335, cy: 340, color: '#168BFF' },
            { cx: 380, cy: 142, color: '#168BFF' },
            { cx: 640, cy: 96, color: '#00D9FF' },
            { cx: 890, cy: 96, color: '#9333FF' },
            { cx: 545, cy: 256, color: '#168BFF' },
            { cx: 670, cy: 315, color: '#00D9FF' },
            { cx: 860, cy: 345, color: '#9333FF' },
            { cx: 715, cy: 440, color: '#168BFF' },
            { cx: 925, cy: 535, color: '#00D9FF' },
            { cx: 895, cy: 665, color: '#9333FF' },
            { cx: 210, cy: 225, color: '#00D9FF' },
            { cx: 1360, cy: 198, color: '#9333FF' },
            { cx: 1045, cy: 290, color: '#00D9FF' },
            { cx: 1330, cy: 355, color: '#9333FF' },
            { cx: 1090, cy: 112, color: '#00D9FF' },
            { cx: 250, cy: 545, color: '#168BFF' },
            { cx: 445, cy: 620, color: '#9333FF' },
            { cx: 410, cy: 785, color: '#00D9FF' },
            { cx: 690, cy: 845, color: '#168BFF' },
            { cx: 970, cy: 845, color: '#9333FF' },
            { cx: 530, cy: 742, color: '#9333FF' },
            { cx: 1325, cy: 735, color: '#9333FF' },
            { cx: 995, cy: 795, color: '#00D9FF' },
            { cx: 1265, cy: 590, color: '#168BFF' },
          ].map((via, idx) => (
            <g key={`via-${idx}`}>
              <circle
                cx={via.cx}
                cy={via.cy}
                r="6"
                fill="#050914"
                stroke={via.color}
                strokeOpacity="0.45"
                strokeWidth="1.1"
              />
              <circle
                cx={via.cx}
                cy={via.cy}
                r="2.4"
                fill={via.color}
                fillOpacity="0.92"
                filter="url(#pcb-node-glow)"
              />
            </g>
          ))}

          {/* Small Digital Coordinate Dots & Floating Light Particles */}
          {[
            { cx: 310, cy: 190, r: 1.6, color: '#168BFF', delay: '0s' },
            { cx: 475, cy: 120, r: 1.8, color: '#00D9FF', delay: '1.2s' },
            { cx: 795, cy: 210, r: 1.7, color: '#9333FF', delay: '2.1s' },
            { cx: 1140, cy: 170, r: 1.8, color: '#00D9FF', delay: '0.7s' },
            { cx: 1435, cy: 310, r: 1.9, color: '#9333FF', delay: '2.9s' },
            { cx: 1210, cy: 485, r: 1.7, color: '#168BFF', delay: '1.6s' },
            { cx: 330, cy: 405, r: 1.8, color: '#00D9FF', delay: '3.4s' },
            { cx: 490, cy: 675, r: 1.9, color: '#9333FF', delay: '0.9s' },
            { cx: 830, cy: 790, r: 1.6, color: '#168BFF', delay: '2.5s' },
            { cx: 1180, cy: 685, r: 1.8, color: '#00D9FF', delay: '1.9s' },
          ].map((dot, idx) => (
            <circle
              key={`dot-${idx}`}
              cx={dot.cx}
              cy={dot.cy}
              r={dot.r}
              fill={dot.color}
              filter="url(#pcb-node-glow)"
              className="animate-particle-drift"
              style={{ animationDelay: dot.delay }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
