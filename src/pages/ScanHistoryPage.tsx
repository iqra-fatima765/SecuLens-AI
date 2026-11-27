import React, { useMemo, useState } from 'react';
import { FileText, Search, ShieldAlert } from 'lucide-react';
import { CardCircuitAccent, EmptyShieldIllustration, SectionCircuitOverlay } from '../components/CyberGraphics';
import { Language, PageId, ScanRecord } from '../types/security';
import { SamplePreviewBanner } from '../components/SecurityPrimitives';

interface ScanHistoryPageProps {
  scans: ScanRecord[];
  backendConnected: boolean;
  onNavigate: (page: PageId) => void;
  onInspectScanReport: (scanId: string) => void;
}

export function ScanHistoryPage({
  scans,
  backendConnected,
  onNavigate,
  onInspectScanReport,
}: ScanHistoryPageProps) {
  const [query, setQuery] = useState('');
  const [languageFilter, setLanguageFilter] = useState<Language | 'All'>('All');

  const filteredScans = useMemo(() => {
    const q = query.trim().toLowerCase();
    return scans.filter((s) => {
      if (languageFilter !== 'All' && s.language !== languageFilter) return false;
      if (!q) return true;
      return (
        s.projectName.toLowerCase().includes(q) ||
        s.archiveName.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q)
      );
    });
  }, [scans, query, languageFilter]);

  return (
    <div className="space-y-6">
      <SamplePreviewBanner
        contextLabel="Historical scan logs below are demo preview entries. Live scans executed via FastAPI will appear here once connected."
        backendConnected={backendConnected}
        onOpenSettings={() => onNavigate(PageId.Settings)}
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white tracking-tight">
            Scan History
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Audit ledger of archived ZIP scans, Semgrep profiles, and security scores.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative sm:w-64">
            <Search
              className="h-4 w-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search repository or ZIP..."
              aria-label="Search scan history"
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0B1120] border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={languageFilter}
            onChange={(e) => setLanguageFilter(e.target.value as Language | 'All')}
            aria-label="Filter scan history by language"
            className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="All">All Languages</option>
            <option value={Language.Python}>Python</option>
            <option value={Language.TypeScript}>TypeScript</option>
            <option value={Language.JavaScript}>JavaScript</option>
          </select>
        </div>
      </div>

      {filteredScans.length === 0 ? (
        <div className="p-12 rounded-2xl glass-panel border border-[#168BFF]/25 text-center space-y-4 overflow-hidden">
          <SectionCircuitOverlay tone="mixed" variant="full" />
          <CardCircuitAccent position="top-left" tone="cyan" />
          <CardCircuitAccent position="bottom-right" tone="purple" />
          <div className="relative z-10 space-y-4">
            <EmptyShieldIllustration />
            <p className="font-display text-base font-semibold text-white">No scan records found</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setLanguageFilter('All');
              }}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl glass-panel card-edge-sweep border border-[#168BFF]/30 overflow-hidden">
          <SectionCircuitOverlay tone="blue" variant="full" />
          <CardCircuitAccent position="top-right" tone="blue" />
          <CardCircuitAccent position="bottom-left" tone="purple" />
          <div className="overflow-x-auto relative z-10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800/80 text-xs font-medium text-slate-400">
                  <th className="py-3.5 px-5">Project &amp; Archive</th>
                  <th className="py-3.5 px-4">Language</th>
                  <th className="py-3.5 px-4">Profile</th>
                  <th className="py-3.5 px-4 text-right">Files / LOC</th>
                  <th className="py-3.5 px-4">Severity Breakdown</th>
                  <th className="py-3.5 px-4 text-right">Score</th>
                  <th className="py-3.5 px-4 text-right">Duration</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {filteredScans.map((scan) => (
                  <tr key={scan.id} className="hover:bg-blue-500/5 transition-colors">
                    <td className="py-4 px-5">
                      <p className="font-medium text-white">{scan.projectName}</p>
                      <p className="font-mono text-xs text-slate-500 mt-0.5">
                        {scan.archiveName} · {scan.startedAt}
                      </p>
                    </td>
                    <td className="py-4 px-4 text-xs text-slate-300 whitespace-nowrap">
                      {scan.language}
                    </td>
                    <td className="py-4 px-4 text-xs text-slate-400 whitespace-nowrap">
                      {scan.semgrepProfile}
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-xs text-slate-300 tabular-nums whitespace-nowrap">
                      {scan.totalFiles} / {scan.linesScanned.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 font-mono text-xs tabular-nums whitespace-nowrap">
                      <span className="text-rose-400">{scan.counts.critical}C</span>
                      <span className="text-slate-600 mx-1">/</span>
                      <span className="text-orange-400">{scan.counts.high}H</span>
                      <span className="text-slate-600 mx-1">/</span>
                      <span className="text-amber-400">{scan.counts.medium}M</span>
                      <span className="text-slate-600 mx-1">/</span>
                      <span className="text-cyan-300">{scan.counts.low}L</span>
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-xs font-semibold text-white tabular-nums">
                      {scan.securityScore} / 100
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap">
                      {scan.durationSeconds}s
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onNavigate(PageId.Findings)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 transition-colors"
                        >
                          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Findings</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onInspectScanReport(scan.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-cyan-200 hover:text-white bg-blue-500/15 hover:bg-blue-600/30 border border-blue-500/30 transition-colors"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Report</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
