import React, { useMemo, useState } from 'react';
import { CheckSquare, Square } from 'lucide-react';
import { CardCircuitAccent, EmptyShieldIllustration, SectionCircuitOverlay } from '../components/CyberGraphics';
import {
  PageId,
  RemediationStatus,
  VulnerabilityFinding,
} from '../types/security';
import {
  CodeBlock,
  RemediationStatusText,
  SamplePreviewBanner,
  SeverityText,
} from '../components/SecurityPrimitives';

interface RemediationCenterPageProps {
  findings: VulnerabilityFinding[];
  selectedFindingId: string;
  onSelectFinding: (id: string) => void;
  onUpdateStatus: (findingId: string, status: RemediationStatus) => void;
  backendConnected: boolean;
  onNavigate: (page: PageId) => void;
}

const STATUS_FILTERS: Array<RemediationStatus | 'All'> = [
  'All',
  RemediationStatus.Open,
  RemediationStatus.InProgress,
  RemediationStatus.Patched,
  RemediationStatus.AcceptedRisk,
];

export function RemediationCenterPage({
  findings,
  selectedFindingId,
  onSelectFinding,
  onUpdateStatus,
  backendConnected,
  onNavigate,
}: RemediationCenterPageProps) {
  const [statusFilter, setStatusFilter] = useState<RemediationStatus | 'All'>('All');
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    if (statusFilter === 'All') return findings;
    return findings.filter((f) => f.remediationStatus === statusFilter);
  }, [findings, statusFilter]);

  const activeFinding = filtered.find((f) => f.id === selectedFindingId) || filtered[0] || null;
  const patchedCount = findings.filter((f) => f.remediationStatus === RemediationStatus.Patched).length;
  const progressPct = Math.round((patchedCount / Math.max(findings.length, 1)) * 100);

  const toggleChecklistStep = (findingId: string, idx: number) => {
    const key = `${findingId}-${idx}`;
    setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6">
      <SamplePreviewBanner
        contextLabel="Remediation queue and patch diffs reflect demo sample findings. Status updates are persisted locally in your browser."
        backendConnected={backendConnected}
        onOpenSettings={() => onNavigate(PageId.Settings)}
      />

      {/* Remediation Progress Summary */}
      <div className="relative overflow-hidden p-5 rounded-2xl glass-panel-highlight card-edge-sweep border border-[#168BFF]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <SectionCircuitOverlay tone="cyan" variant="full" />
        <CardCircuitAccent position="top-right" tone="cyan" />
        <div className="relative z-10">
          <h2 className="font-display text-lg font-semibold text-white">
            Guided Remediation Progress
          </h2>
          <p className="text-xs text-slate-300 mt-0.5 tabular-nums">
            {patchedCount} of {findings.length} demo findings marked Patched ({progressPct}%)
          </p>
        </div>
        <div className="w-full sm:w-64 relative z-10">
          <div className="h-2.5 w-full rounded-full bg-slate-800/90 overflow-hidden border border-slate-700/60">
            <div
              className="h-full bg-gradient-to-r from-[#9333FF] via-[#168BFF] to-[#00D9FF] shadow-[0_0_12px_rgba(0,217,255,0.6)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl glass-panel border border-slate-800/80 w-fit">
        {STATUS_FILTERS.map((status) => {
          const active = statusFilter === status;
          return (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {status}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="p-12 rounded-2xl glass-panel border border-[#168BFF]/25 text-center space-y-4 overflow-hidden">
          <SectionCircuitOverlay tone="mixed" variant="full" />
          <CardCircuitAccent position="top-left" tone="cyan" />
          <CardCircuitAccent position="bottom-right" tone="purple" />
          <div className="relative z-10 space-y-4">
            <EmptyShieldIllustration />
            <p className="font-display text-base font-semibold text-white">
              No findings in &ldquo;{statusFilter}&rdquo; state
            </p>
            <button
              type="button"
              onClick={() => setStatusFilter('All')}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-colors"
            >
              Show All Findings
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Queue List */}
          <div className="xl:col-span-4 space-y-3">
            {filtered.map((finding) => {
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
                  <svg
                    className="pointer-events-none absolute right-0 bottom-0 h-11 w-16 opacity-75"
                    viewBox="0 0 64 44"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 10 38 H 34 V 20 H 54 V 8 H 64"
                      stroke={selected ? '#00D9FF' : '#9333FF'}
                      strokeOpacity={selected ? '0.6' : '0.32'}
                      strokeWidth="1.1"
                    />
                    <circle
                      cx="34"
                      cy="20"
                      r="1.9"
                      fill={selected ? '#00D9FF' : '#168BFF'}
                      className={selected ? 'animate-node-pulse' : ''}
                    />
                  </svg>
                  <div className="flex items-center justify-between gap-2 relative z-10">
                    <SeverityText severity={finding.severity} />
                    <RemediationStatusText status={finding.remediationStatus} />
                  </div>
                  <p className="text-sm font-medium text-white mt-2.5 line-clamp-2 relative z-10">
                    {finding.title}
                  </p>
                  <p className="font-mono text-xs text-slate-400 mt-1.5 truncate relative z-10">
                    {finding.filePath}:{finding.lineStart}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Remediation Workspace */}
          {activeFinding && (
            <section className="xl:col-span-8 p-6 rounded-2xl glass-panel card-edge-sweep border border-[#168BFF]/30 space-y-6 overflow-hidden">
              <SectionCircuitOverlay tone="blue" variant="full" />
              <CardCircuitAccent position="top-right" tone="blue" />
              <CardCircuitAccent position="bottom-right" tone="purple" />
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-800/80 relative z-10">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <SeverityText severity={activeFinding.severity} />
                    <span className="text-slate-600" aria-hidden="true">·</span>
                    <span className="font-mono text-cyan-300">{activeFinding.cweId}</span>
                    <span className="text-slate-600" aria-hidden="true">·</span>
                    <span>{activeFinding.projectName}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mt-1.5">
                    {activeFinding.title}
                  </h3>
                </div>

                {/* Status Transition Selector */}
                <div className="shrink-0">
                  <label htmlFor="remediation-status" className="sr-only">
                    Update remediation status
                  </label>
                  <select
                    id="remediation-status"
                    value={activeFinding.remediationStatus}
                    onChange={(e) =>
                      onUpdateStatus(activeFinding.id, e.target.value as RemediationStatus)
                    }
                    className="px-3 py-2 rounded-lg bg-[#080E1B] border border-slate-700 text-xs font-medium text-white focus:outline-none focus:border-blue-500"
                  >
                    {Object.values(RemediationStatus).map((status) => (
                      <option key={status} value={status}>
                        Status: {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Verification Checklist */}
              <div className="space-y-3 relative z-10">
                <h4 className="text-xs font-semibold text-slate-300">
                  Engineering Verification Checklist
                </h4>
                <div className="space-y-2">
                  {activeFinding.remediationChecklist.map((item, idx) => {
                    const checked =
                      activeFinding.remediationStatus === RemediationStatus.Patched ||
                      Boolean(checkedSteps[`${activeFinding.id}-${idx}`]);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleChecklistStep(activeFinding.id, idx)}
                        className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#080E1B]/90 border border-slate-800/80 hover:border-blue-500/40 text-left transition-colors"
                      >
                        {checked ? (
                          <CheckSquare className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                        ) : (
                          <Square className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                        )}
                        <span
                          className={`text-xs ${
                            checked ? 'text-slate-400 line-through' : 'text-slate-200'
                          }`}
                        >
                          {item}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Before / After Code Comparison */}
              <div className="grid grid-cols-1 gap-4 pt-2 relative z-10">
                <CodeBlock
                  code={activeFinding.vulnerableCode}
                  fileName={`Before — ${activeFinding.filePath}:${activeFinding.lineStart}`}
                  startLine={activeFinding.lineStart}
                  variant="vulnerable"
                />
                <CodeBlock
                  code={activeFinding.secureCode}
                  fileName="After — Recommended Patch"
                  startLine={activeFinding.lineStart}
                  variant="secure"
                />
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
