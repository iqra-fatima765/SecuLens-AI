import React, { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Check,
  Copy,
  Info,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { RemediationStatus, Severity } from '../types/security';
import { CardCircuitAccent } from './CyberGraphics';

export function SeverityText({ severity }: { severity: Severity }) {
  const styles: Record<Severity, { text: string; iconBg: string; icon: React.ReactNode }> = {
    [Severity.Critical]: {
      text: 'text-rose-400',
      iconBg: 'bg-rose-500/15 border-rose-500/35 shadow-[0_0_12px_-3px_rgba(244,63,94,0.5)]',
      icon: <AlertOctagon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
    },
    [Severity.High]: {
      text: 'text-orange-400',
      iconBg: 'bg-orange-500/15 border-orange-500/35 shadow-[0_0_12px_-3px_rgba(249,115,22,0.45)]',
      icon: <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
    },
    [Severity.Medium]: {
      text: 'text-amber-300',
      iconBg: 'bg-amber-500/15 border-amber-500/35',
      icon: <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
    },
    [Severity.Low]: {
      text: 'text-cyan-300',
      iconBg: 'bg-cyan-500/15 border-cyan-500/35',
      icon: <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
    },
  };

  const current = styles[severity];

  return (
    <span className={`inline-flex items-center gap-2 font-semibold text-xs whitespace-nowrap shrink-0 ${current.text}`}>
      <span className={`inline-flex items-center justify-center h-6 w-6 rounded-md border ${current.iconBg}`}>
        {current.icon}
      </span>
      <span>{severity}</span>
    </span>
  );
}

export function RemediationStatusText({ status }: { status: RemediationStatus }) {
  const colorMap: Record<RemediationStatus, string> = {
    [RemediationStatus.Open]: 'text-rose-300',
    [RemediationStatus.InProgress]: 'text-cyan-300',
    [RemediationStatus.Patched]: 'text-emerald-400',
    [RemediationStatus.AcceptedRisk]: 'text-slate-400',
  };

  return (
    <span className={`text-xs font-medium whitespace-nowrap shrink-0 ${colorMap[status]}`}>
      {status}
    </span>
  );
}

export function SamplePreviewBanner({
  contextLabel,
  backendConnected,
  onOpenSettings,
}: {
  contextLabel: string;
  backendConnected: boolean;
  onOpenSettings: () => void;
}) {
  if (backendConnected) {
    return null;
  }

  return (
    <div className="relative overflow-hidden flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 py-3 rounded-xl glass-panel card-edge-sweep border border-[#168BFF]/35 text-sm">
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        viewBox="0 0 900 56"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path d="M 0 38 H 145 V 18 H 320" stroke="#168BFF" strokeOpacity="0.4" strokeWidth="1.1" />
        <path d="M 900 18 H 740 V 40 H 580" stroke="#9333FF" strokeOpacity="0.4" strokeWidth="1.1" />
        <circle cx="320" cy="18" r="1.8" fill="#00D9FF" className="animate-node-pulse" />
        <circle cx="580" cy="40" r="1.8" fill="#9333FF" className="animate-node-pulse" style={{ animationDelay: '1s' }} />
      </svg>
      <div className="flex items-start sm:items-center gap-3 min-w-0 relative z-10">
        <span className="h-7 w-7 rounded-lg bg-blue-500/15 border border-blue-400/35 flex items-center justify-center shrink-0 shadow-[0_0_12px_-3px_rgba(22,139,255,0.45)]">
          <Info className="h-4 w-4 text-cyan-300" aria-hidden="true" />
        </span>
        <p className="text-slate-300 leading-snug">
          <span className="font-semibold text-white">Demo Preview Data</span>
          <span className="text-slate-500 mx-2" aria-hidden="true">·</span>
          <span>{contextLabel}</span>
        </p>
      </div>
      <button
        type="button"
        onClick={onOpenSettings}
        className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-cyan-200 hover:text-white bg-blue-500/15 hover:bg-blue-500/25 border border-blue-400/35 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
      >
        <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Configure Backend</span>
      </button>
    </div>
  );
}

export function CodeBlock({
  code,
  fileName,
  startLine = 1,
  variant = 'neutral',
}: {
  code: string;
  fileName?: string;
  startLine?: number;
  variant?: 'vulnerable' | 'secure' | 'neutral';
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const lines = code.split('\n');
  const headerTone =
    variant === 'vulnerable'
      ? 'text-rose-300'
      : variant === 'secure'
        ? 'text-emerald-300'
        : 'text-slate-400';

  const borderTone =
    variant === 'vulnerable'
      ? 'border-rose-500/30 shadow-[0_0_24px_-12px_rgba(244,63,94,0.35)]'
      : variant === 'secure'
        ? 'border-emerald-500/30 shadow-[0_0_24px_-12px_rgba(16,185,129,0.35)]'
        : 'border-slate-800';

  return (
    <div className={`relative rounded-xl overflow-hidden bg-[#060912] border ${borderTone}`}>
      <CardCircuitAccent
        position="bottom-right"
        tone={variant === 'secure' ? 'cyan' : variant === 'vulnerable' ? 'purple' : 'blue'}
      />
      <div className="relative z-10 flex items-center justify-between gap-4 px-3.5 py-2.5 bg-[#0C1323] border-b border-slate-800/80">
        <span className={`font-mono text-xs truncate ${headerTone}`}>
          {fileName || (variant === 'vulnerable' ? 'Vulnerable Snippet' : variant === 'secure' ? 'Recommended Secure Code' : 'Source Code')}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="relative z-10 overflow-x-auto p-3.5">
        <pre className="font-mono text-xs leading-6 text-slate-200">
          {lines.map((line, index) => (
            <div key={index} className="flex">
              <span className="w-10 pr-4 text-right select-none text-slate-600 tabular-nums shrink-0">
                {startLine + index}
              </span>
              <code className="whitespace-pre">{line}</code>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
