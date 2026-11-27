
import React, { useMemo, useState } from 'react';
import { Bot, ExternalLink, FileCode2, Search, Wrench } from 'lucide-react';

import {
  Language,
  PageId,
  Severity,
  VulnerabilityFinding,
} from '../types/security';

import {
  CardCircuitAccent,
  EmptyShieldIllustration,
  SectionCircuitOverlay,
} from '../components/CyberGraphics';

import {
  CodeBlock,
  RemediationStatusText,
  SamplePreviewBanner,
  SeverityText,
} from '../components/SecurityPrimitives';

interface FindingsPageProps {
  findings: VulnerabilityFinding[];
  selectedSeverity: Severity | 'All';
  onChangeSeverity: (severity: Severity | 'All') => void;
  selectedFindingId: string;
  onSelectFinding: (id: string) => void;
  backendConnected: boolean;
  onNavigate: (page: PageId) => void;
  onOpenInAiAnalyst: (findingId: string) => void;
  onOpenInRemediation: (findingId: string) => void;
}

const SEVERITY_FILTERS: Array<Severity | 'All'> = [
  'All',
  Severity.Critical,
  Severity.High,
  Severity.Medium,
  Severity.Low,
];

const SEVERITY_RISK_PERCENT: Record<
  Severity,
  { score: string; pct: number; gradient: string }
> = {
  [Severity.Critical]: {
    score: '9.4',
    pct: 94,
    gradient: 'from-rose-500 to-orange-500',
  },
  [Severity.High]: {
    score: '7.8',
    pct: 78,
    gradient: 'from-orange-500 to-amber-400',
  },
  [Severity.Medium]: {
    score: '5.6',
    pct: 56,
    gradient: 'from-amber-400 to-yellow-300',
  },
  [Severity.Low]: {
    score: '3.1',
    pct: 31,
    gradient: 'from-cyan-400 to-blue-500',
  },
};

export function FindingsPage({
  findings,
  selectedSeverity,
  onChangeSeverity,
  selectedFindingId,
  onSelectFinding,
  backendConnected,
  onNavigate,
  onOpenInAiAnalyst,
  onOpenInRemediation,
}: FindingsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [languageFilter, setLanguageFilter] = useState<Language | 'All'>('All');

  const isDemoData = findings.some(
    (finding) => finding.isSamplePreview === true
  );

  const counts = useMemo(() => {
    return {
      All: findings.length,
      [Severity.Critical]: findings.filter(
        (f) => f.severity === Severity.Critical
      ).length,
      [Severity.High]: findings.filter(
        (f) => f.severity === Severity.High
      ).length,
      [Severity.Medium]: findings.filter(
        (f) => f.severity === Severity.Medium
      ).length,
      [Severity.Low]: findings.filter(
        (f) => f.severity === Severity.Low
      ).length,
    };
  }, [findings]);

  const filteredFindings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return findings.filter((f) => {
      if (
        selectedSeverity !== 'All' &&
        f.severity !== selectedSeverity
      ) {
        return false;
      }

      if (
        languageFilter !== 'All' &&
        f.language !== languageFilter
      ) {
        return false;
      }

      if (!q) return true;

      return (
        f.title.toLowerCase().includes(q) ||
        f.filePath.toLowerCase().includes(q) ||
        f.cweId.toLowerCase().includes(q) ||
        f.projectName.toLowerCase().includes(q) ||
        f.semgrepRuleId.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q)
      );
    });
  }, [findings, selectedSeverity, languageFilter, searchQuery]);

  const activeFinding =
    filteredFindings.find((f) => f.id === selectedFindingId) ||
    filteredFindings[0] ||
    null;

  const resetFilters = () => {
    onChangeSeverity('All');
    setLanguageFilter('All');
    setSearchQuery('');
  };

  return (
    <div className="space-y-5">

      {/* Demo Banner */}
      {isDemoData && (
        <SamplePreviewBanner
          contextLabel="These are demo preview records, not results from your latest live Semgrep scan."
          backendConnected={backendConnected}
          onOpenSettings={() => onNavigate(PageId.Settings)}
        />
      )}

      {/* Live Scan Status */}
      {!isDemoData && findings.length > 0 && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
          <p className="text-sm font-medium text-emerald-300">
            Live Semgrep Scan Results
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {findings.length} findings received from the uploaded project.
          </p>
        </div>
      )}

      {/* Severity Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[
          {
            sev: Severity.Critical,
            label: 'Critical Exposure',
            color: 'text-rose-400',
            bar: 'from-rose-500 to-orange-500',
            stroke: '#F43F5E',
            border: 'border-rose-500/35 hover:border-rose-400/70',
          },
          {
            sev: Severity.High,
            label: 'High Risk',
            color: 'text-orange-400',
            bar: 'from-orange-500 to-amber-400',
            stroke: '#F97316',
            border: 'border-orange-500/35 hover:border-orange-400/70',
          },
          {
            sev: Severity.Medium,
            label: 'Medium Risk',
            color: 'text-amber-300',
            bar: 'from-amber-400 to-yellow-300',
            stroke: '#F59E0B',
            border: 'border-amber-500/30 hover:border-amber-400/65',
          },
          {
            sev: Severity.Low,
            label: 'Low Severity',
            color: 'text-cyan-300',
            bar: 'from-cyan-400 to-blue-500',
            stroke: '#00D9FF',
            border: 'border-[#00D9FF]/35 hover:border-[#00D9FF]/70',
          },
        ].map((tier) => {
          const active = selectedSeverity === tier.sev;
          const pct = Math.round(
            (counts[tier.sev] / Math.max(counts.All, 1)) * 100
          );

          return (
            <button
              key={tier.sev}
              type="button"
              onClick={() =>
                onChangeSeverity(active ? 'All' : tier.sev)
              }
              className={`relative overflow-hidden text-left p-4 rounded-xl glass-panel border transition-all ${
                active
                  ? 'card-edge-sweep border-[#168BFF]/70 shadow-[0_0_26px_-8px_rgba(22,139,255,0.55)]'
                  : tier.border
              }`}
            >
              <svg
                className="pointer-events-none absolute right-0 top-0 h-12 w-20 opacity-75"
                viewBox="0 0 80 48"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 80 12 H 48 V 28 H 20"
                  stroke={tier.stroke}
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <circle
                  cx="20"
                  cy="28"
                  r="2"
                  fill={tier.stroke}
                />
              </svg>

              <div className="flex items-center justify-between text-xs relative z-10">
                <span className={`font-semibold ${tier.color}`}>
                  {tier.label}
                </span>
                <span className="font-mono text-slate-400">
                  {pct}%
                </span>
              </div>

              <p className="font-display text-2xl font-bold text-white mt-1.5 relative z-10">
                {counts[tier.sev]}
              </p>

              <div className="mt-2.5 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden relative z-10">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${tier.bar}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl glass-panel border border-slate-800/80">
          {SEVERITY_FILTERS.map((sev) => {
            const active = selectedSeverity === sev;

            return (
              <button
                key={sev}
                type="button"
                onClick={() => onChangeSeverity(sev)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {sev} ({counts[sev]})
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="h-4 w-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, file, CWE..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0B1120] border border-slate-800 text-xs text-white"
            />
          </div>

          <select
            value={languageFilter}
            onChange={(e) =>
              setLanguageFilter(e.target.value as Language | 'All')
            }
            className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-800 text-xs text-slate-200"
          >
            <option value="All">All Languages</option>
            <option value={Language.Python}>Python</option>
            <option value={Language.TypeScript}>TypeScript</option>
            <option value={Language.JavaScript}>JavaScript</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>
          Showing {filteredFindings.length} of {findings.length} findings
        </span>
        {(selectedSeverity !== 'All' ||
          languageFilter !== 'All' ||
          searchQuery !== '') && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-cyan-300 hover:text-cyan-200"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Empty Results */}
      {filteredFindings.length === 0 ? (
        <div className="p-12 rounded-2xl glass-panel border border-[#168BFF]/25 text-center space-y-4 overflow-hidden">
          <SectionCircuitOverlay tone="mixed" variant="full" />
          <CardCircuitAccent position="top-left" tone="cyan" />
          <CardCircuitAccent position="bottom-right" tone="purple" />

          <div className="relative z-10 space-y-4">
            <EmptyShieldIllustration />

            <div>
              <p className="font-display text-base font-semibold text-white">
                {findings.length === 0
                  ? 'No vulnerabilities detected'
                  : 'No vulnerabilities match your active filters'}
              </p>

              <p className="text-xs text-slate-400 mt-1">
                {findings.length === 0
                  ? 'The latest scan returned zero findings. Try another test project or inspect the backend scan response.'
                  : 'Adjust severity, language or search filters to inspect findings.'}
              </p>
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600"
            >
              Reset All Filters
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">

          {/* Findings List */}
          <div className="xl:col-span-5 space-y-3">
            {filteredFindings.map((finding) => {
              const selected = activeFinding?.id === finding.id;

              return (
                <button
                  key={finding.id}
                  type="button"
                  onClick={() => onSelectFinding(finding.id)}
                  className={`relative overflow-hidden w-full text-left p-4 rounded-xl border transition-all ${
                    selected
                      ? 'glass-panel-highlight card-edge-sweep border-[#168BFF]/60'
                      : 'glass-panel border-slate-800/80 hover:border-[#168BFF]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 relative z-10">
                    <SeverityText severity={finding.severity} />

                    <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                      <span>{finding.cweId}</span>
                      <RemediationStatusText status={finding.remediationStatus} />
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-white mt-2.5">
                    {finding.title}
                  </p>

                  <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-slate-400 font-mono">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <FileCode2 className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        {finding.filePath}:{finding.lineStart}-{finding.lineEnd}
                      </span>
                    </span>

                    <span className="font-sans shrink-0">
                      {finding.language}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Finding Details */}
          {activeFinding && (
            <section className="xl:col-span-7 p-6 rounded-2xl glass-panel card-edge-sweep border border-[#168BFF]/30 space-y-6 overflow-hidden">
              <SectionCircuitOverlay tone="cyan" variant="full" />
              <CardCircuitAccent position="top-right" tone="cyan" />

              <div className="space-y-3 pb-5 border-b border-slate-800/80 relative z-10">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <SeverityText severity={activeFinding.severity} />
                  <span className="font-mono text-cyan-300">
                    {activeFinding.cweId}
                  </span>
                  <span className="text-slate-400">
                    {activeFinding.owaspCategory}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white">
                  {activeFinding.title}
                </h3>

                <div className="space-y-2 text-xs text-slate-400">
                  <p>
                    Project:{' '}
                    <strong className="text-slate-200">
                      {activeFinding.projectName}
                    </strong>
                  </p>

                  <p className="break-all font-mono text-cyan-300">
                    File: {activeFinding.filePath}
                  </p>

                  <p className="font-mono text-slate-300">
                    Lines: {activeFinding.lineStart}–{activeFinding.lineEnd}
                  </p>
                </div>
              </div>

              {/* Risk Meter */}
              <div className="p-4 rounded-xl bg-[#080E1B]/90 border border-[#168BFF]/25 space-y-2 relative z-10">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-300">
                    Estimated Risk Exposure
                  </span>
                  <span className="font-mono font-semibold text-white">
                    {SEVERITY_RISK_PERCENT[activeFinding.severity].score} / 10.0
                  </span>
                </div>

                <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${SEVERITY_RISK_PERCENT[activeFinding.severity].gradient}`}
                    style={{
                      width: `${SEVERITY_RISK_PERCENT[activeFinding.severity].pct}%`,
                    }}
                  />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2 relative z-10">
                <h4 className="text-xs font-semibold text-slate-300">
                  Security Description
                </h4>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeFinding.description || 'No description available.'}
                </p>
              </div>

              {/* CWE and Rule */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-3.5 px-4 rounded-xl bg-[#080E1B]/90 border border-[#9333FF]/25 text-xs relative z-10">
                <div>
                  <span className="text-slate-500 block">
                    CWE Reference
                  </span>

                  {activeFinding.cweId.match(/CWE-(\d+)/) ? (
                    <a
                      href={`https://cwe.mitre.org/data/definitions/${activeFinding.cweId.match(/CWE-(\d+)/)?.[1]}.html`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1 font-mono text-cyan-300"
                    >
                      {activeFinding.cweId}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="mt-1 block text-slate-300">
                      {activeFinding.cweId}
                    </span>
                  )}
                </div>

                <div>
                  <span className="text-slate-500 block">
                    Semgrep Rule Identifier
                  </span>

                  <span className="mt-1 block font-mono text-slate-200 break-all">
                    {activeFinding.semgrepRuleId}
                  </span>
                </div>
              </div>

              {/* Code */}
              <div className="space-y-2 relative z-10">
                <h4 className="text-xs font-semibold text-slate-300">
                  Flagged Source Code
                </h4>

                {activeFinding.vulnerableCode ? (
                  <CodeBlock
                    code={activeFinding.vulnerableCode}
                    fileName={`${activeFinding.filePath}:${activeFinding.lineStart}`}
                    startLine={activeFinding.lineStart}
                    variant="vulnerable"
                  />
                ) : (
                  <div className="rounded-lg border border-slate-800 bg-[#080E1B] p-4 text-xs text-slate-400">
                    Source code snippet is not yet available. The file path
                    and line number above identify the location of this finding.
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800/80 relative z-10">
                <button
                  type="button"
                  onClick={() => onOpenInAiAnalyst(activeFinding.id)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600"
                >
                  <Bot className="h-3.5 w-3.5" />
                  Explain in AI Security Analyst
                </button>

                <button
                  type="button"
                  onClick={() => onOpenInRemediation(activeFinding.id)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium text-slate-200 bg-[#111A2E] border border-slate-700/80"
                >
                  <Wrench className="h-3.5 w-3.5" />
                  Open Remediation Plan
                </button>
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
