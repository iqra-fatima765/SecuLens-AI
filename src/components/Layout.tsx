import React, { useState } from 'react';
import {
  Bot,
  FileText,
  History,
  LayoutDashboard,
  Menu,
  PlusCircle,
  Settings,
  ShieldAlert,
  Wrench,
  X,
} from 'lucide-react';
import { PageId } from '../types/security';
import { CyberBackground } from './CyberBackground';
import { CardCircuitAccent } from './CyberGraphics';

interface NavItem {
  id: PageId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  count?: number;
}

interface LayoutProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  openFindingsCount: number;
  backendConnected: boolean;
  workspaceName: string;
  securityLeadEmail: string;
  children: React.ReactNode;
}

const PAGE_TITLES: Record<PageId, string> = {
  [PageId.Dashboard]: 'Dashboard',
  [PageId.NewScan]: 'New Security Scan',
  [PageId.Findings]: 'Vulnerability Findings',
  [PageId.AiAnalyst]: 'AI Security Analyst',
  [PageId.Remediation]: 'Remediation Center',
  [PageId.History]: 'Scan History',
  [PageId.Reports]: 'Security Reports',
  [PageId.Settings]: 'Settings',
};

export function Layout({
  activePage,
  onNavigate,
  openFindingsCount,
  backendConnected,
  workspaceName,
  securityLeadEmail,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const navItems: NavItem[] = [
    { id: PageId.Dashboard, label: 'Dashboard', icon: LayoutDashboard },
    { id: PageId.NewScan, label: 'New Security Scan', icon: PlusCircle },
    { id: PageId.Findings, label: 'Vulnerability Findings', icon: ShieldAlert, count: openFindingsCount },
    { id: PageId.AiAnalyst, label: 'AI Security Analyst', icon: Bot },
    { id: PageId.Remediation, label: 'Remediation Center', icon: Wrench },
    { id: PageId.History, label: 'Scan History', icon: History },
    { id: PageId.Reports, label: 'Security Reports', icon: FileText },
    { id: PageId.Settings, label: 'Settings', icon: Settings },
  ];

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const sidebarContent = (
    <div className="relative overflow-hidden flex flex-col h-full bg-gradient-to-b from-[#091125]/92 via-[#070B19]/90 to-[#0D0E26]/94 backdrop-blur-xl border-r border-[#168BFF]/30 shadow-[4px_0_32px_-12px_rgba(22,139,255,0.28)]">
      {/* Sidebar Full-Height Circuit-Board Graphics & Animated Pulses */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-85"
        viewBox="0 0 256 800"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path d="M 0 112 H 44 V 210 H 18 V 365 H 52 V 515 H 24 V 675 H 82" stroke="#168BFF" strokeOpacity="0.32" strokeWidth="1.2" />
        <path d="M 256 175 H 204 V 285 H 232 V 450 H 184 V 605 H 256" stroke="#9333FF" strokeOpacity="0.3" strokeWidth="1.15" />
        <path d="M 52 515 H 148 V 565 H 196" stroke="#00D9FF" strokeOpacity="0.28" strokeWidth="1.1" />
        <path
          d="M 0 112 H 44 V 210 H 18 V 365 H 52 V 515 H 24 V 675 H 82"
          stroke="#00D9FF"
          strokeOpacity="0.82"
          strokeWidth="1.65"
          strokeLinecap="round"
          className="animate-circuit-flow-slow"
        />
        <path
          d="M 256 175 H 204 V 285 H 232 V 450 H 184 V 605 H 256"
          stroke="#9333FF"
          strokeOpacity="0.72"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="animate-card-trace"
        />
        <g className="animate-node-pulse">
          <circle cx="44" cy="210" r="4" fill="#050914" stroke="#00D9FF" strokeOpacity="0.7" strokeWidth="1" />
          <circle cx="44" cy="210" r="1.8" fill="#00D9FF" />
        </g>
        <g className="animate-node-pulse" style={{ animationDelay: '0.9s' }}>
          <circle cx="204" cy="285" r="4" fill="#050914" stroke="#9333FF" strokeOpacity="0.7" strokeWidth="1" />
          <circle cx="204" cy="285" r="1.8" fill="#9333FF" />
        </g>
        <g className="animate-node-pulse" style={{ animationDelay: '1.5s' }}>
          <circle cx="82" cy="675" r="4" fill="#050914" stroke="#168BFF" strokeOpacity="0.7" strokeWidth="1" />
          <circle cx="82" cy="675" r="1.8" fill="#168BFF" />
        </g>
        <circle cx="196" cy="565" r="1.8" fill="#00D9FF" fillOpacity="0.8" />
      </svg>

      {/* Brand Mark */}
      <div className="relative z-10 flex items-center justify-between px-5 h-16 border-b border-[#168BFF]/25 shrink-0 card-edge-sweep">
        <button
          type="button"
          onClick={() => handleSelectPage(PageId.Dashboard)}
          className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0 drop-shadow-[0_0_8px_rgba(59,130,246,0.45)]"
          >
            <defs>
              <linearGradient id="seculens-grad" x1="2" y1="2" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop stopColor="#22D3EE" />
                <stop offset="0.5" stopColor="#3B82F6" />
                <stop offset="1" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
            <path
              d="M15 2.5L25 6.6V14.2C25 20.5 20.7 25.8 15 27.4C9.3 25.8 5 20.5 5 14.2V6.6L15 2.5Z"
              stroke="url(#seculens-grad)"
              strokeWidth="1.75"
              fill="#0E172B"
            />
            <circle cx="15" cy="14.5" r="4.6" stroke="#38BDF8" strokeWidth="1.6" />
            <circle cx="15" cy="14.5" r="1.6" fill="#A78BFA" />
          </svg>
          <span className="font-display font-bold text-base tracking-tight text-white whitespace-nowrap">
            SecuLens AI
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close navigation menu"
          className="lg:hidden p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav aria-label="Primary navigation" className="relative z-10 flex-1 overflow-y-auto px-3 py-5 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectPage(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative overflow-hidden w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 whitespace-nowrap ${
                isActive
                  ? 'card-edge-sweep bg-gradient-to-r from-[#168BFF]/25 via-indigo-600/20 to-[#9333FF]/25 text-white border border-[#168BFF]/45 shadow-[0_0_22px_-6px_rgba(22,139,255,0.55)]'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-[#111C38]/55 border border-transparent hover:border-[#168BFF]/25'
              }`}
            >
              {isActive && (
                <svg
                  className="pointer-events-none absolute right-0 bottom-0 h-8 w-14 opacity-75"
                  viewBox="0 0 56 32"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M 10 26 H 30 V 14 H 56" stroke="#00D9FF" strokeOpacity="0.6" strokeWidth="1.1" />
                  <circle cx="30" cy="14" r="1.7" fill="#00D9FF" className="animate-node-pulse" />
                </svg>
              )}
              <span className="flex items-center gap-3 min-w-0 relative z-10">
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-cyan-300 drop-shadow-[0_0_6px_rgba(34,211,238,0.6)]' : 'text-slate-500'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {typeof item.count === 'number' && item.count > 0 && (
                <span className="relative z-10 font-mono text-xs tabular-nums text-slate-400 shrink-0">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Workspace Profile Footer */}
      <div className="relative z-10 overflow-hidden p-4 border-t border-[#168BFF]/25 shrink-0 bg-[#060A17]/60">
        <CardCircuitAccent position="bottom-left" tone="purple" />
        <div className="flex items-center gap-3 relative z-10">
          {!avatarError ? (
            <img
              src="/src/assets/images/avatar_security_lead_1795710990407.jpg"
              alt="Security Architect profile avatar"
              referrerPolicy="no-referrer"
              onError={() => setAvatarError(true)}
              className="h-9 w-9 rounded-lg object-cover border border-blue-400/30 shadow-[0_0_12px_-3px_rgba(59,130,246,0.4)] shrink-0"
            />
          ) : (
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-600/30 to-violet-600/30 border border-indigo-500/30 flex items-center justify-center text-xs font-semibold text-white shrink-0">
              SL
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white truncate">{workspaceName}</p>
            <p className="text-xs text-slate-400 truncate">{securityLeadEmail}</p>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-slate-800/70 flex items-center justify-between text-xs text-slate-400 relative z-10">
          <span>{backendConnected ? 'Backend Connected' : 'Sample Demo Data'}</span>
          <button
            type="button"
            onClick={() => handleSelectPage(PageId.Settings)}
            className="text-cyan-400 hover:text-cyan-300 font-medium whitespace-nowrap"
          >
            {backendConnected ? 'Manage' : 'Connect'}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#050914] text-slate-200 relative overflow-x-clip">
      {/* Multi-Layered Cybersecurity Command Center Background */}
      <CyberBackground activePage={activePage} />

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen z-20">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col relative z-10">
        {/* Clean 3-Zone Top Bar */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 lg:px-8 bg-[#050914]/80 backdrop-blur-xl border-b border-[#168BFF]/25 flex items-center justify-between gap-8 overflow-hidden">
          <svg
            className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
            viewBox="0 0 1200 64"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path d="M 180 64 V 44 H 390 V 24 H 540" stroke="#168BFF" strokeOpacity="0.32" strokeWidth="1" />
            <path d="M 760 0 V 22 H 920 V 44 H 1080" stroke="#9333FF" strokeOpacity="0.3" strokeWidth="1" />
            <circle cx="390" cy="24" r="1.8" fill="#00D9FF" className="animate-node-pulse" />
            <circle cx="920" cy="44" r="1.8" fill="#9333FF" className="animate-node-pulse" style={{ animationDelay: '1.2s' }} />
          </svg>
          <div className="flex items-center gap-3 min-w-0 relative z-10">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-slate-500 hidden sm:inline whitespace-nowrap">SecuLens AI</span>
              <span className="text-slate-600 hidden sm:inline" aria-hidden="true">/</span>
              <h1 className="font-display font-semibold text-white truncate">
                {PAGE_TITLES[activePage]}
              </h1>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 whitespace-nowrap shrink-0 relative z-10">
            <span>{backendConnected ? 'FastAPI + Semgrep Connected' : 'Demo Preview Data'}</span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>{backendConnected ? 'Live Gemini Ready' : 'Backend Disconnected'}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0 relative z-10">
            {activePage !== PageId.NewScan ? (
              <button
                type="button"
                onClick={() => onNavigate(PageId.NewScan)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-[0_0_20px_-6px_rgba(59,130,246,0.65)] transition-all whitespace-nowrap shrink-0"
              >
                New Security Scan
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate(PageId.Settings)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-200 bg-[#111A2E] hover:bg-slate-800 border border-slate-700/80 transition-colors whitespace-nowrap shrink-0"
              >
                Backend Settings
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
