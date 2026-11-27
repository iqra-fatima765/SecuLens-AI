import React, { useMemo, useState } from 'react';
import { Download, FileCode, Printer } from 'lucide-react';
import { CardCircuitAccent, SectionCircuitOverlay, SecurityScoreGauge } from '../components/CyberGraphics';
import { PageId, ScanRecord, Severity, VulnerabilityFinding } from '../types/security';
import { SamplePreviewBanner, SeverityText } from '../components/SecurityPrimitives';

interface SecurityReportsPageProps {
  scans: ScanRecord[];
  findings: VulnerabilityFinding[];
  selectedScanId: string;
  onSelectScanId: (scanId: string) => void;
  backendConnected: boolean;
  onNavigate: (page: PageId) => void;
}

export function SecurityReportsPage({
  scans,
  findings,
  selectedScanId,
  onSelectScanId,
  backendConnected,
  onNavigate,
}: SecurityReportsPageProps) {
  const activeScan = scans.find((s) => s.id === selectedScanId) || scans[0];
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  const scanFindings = useMemo(() => {
    const matched = findings.filter((f) => f.scanId === activeScan.id);
    return matched.length > 0 ? matched : findings.slice(0, 4);
  }, [findings, activeScan.id]);

  const owaspSummary = useMemo(() => {
    const map = new Map<string, number>();
    for (const f of scanFindings) {
      map.set(f.owaspCategory, (map.get(f.owaspCategory) || 0) + 1);
    }
    return Array.from(map.entries());
  }, [scanFindings]);

  const triggerDownload = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    setExportMessage(`Downloaded ${filename} (Demo Preview Report).`);
    window.setTimeout(() => setExportMessage(null), 3000);
  };

  const handleDownloadJson = () => {
    const payload = {
      reportType: 'SecuLens AI Demo Preview Audit Report',
      generatedAt: new Date().toISOString(),
      scan: activeScan,
      findings: scanFindings,
    };
    triggerDownload(
      JSON.stringify(payload, null, 2),
      `${activeScan.projectName}-security-report.json`,
      'application/json',
    );
  };

  const handleDownloadMarkdown = () => {
    const lines = [
      `# SecuLens AI Security Audit Report — ${activeScan.projectName}`,
      '',
      `> Note: Demo Preview Data (connect FastAPI + Semgrep backend for live reports).`,
      '',
      `- **Archive**: \`${activeScan.archiveName}\``,
      `- **Language**: ${activeScan.language}`,
      `- **Semgrep Profile**: ${activeScan.semgrepProfile}`,
      `- **Security Score**: ${activeScan.securityScore} / 100`,
      `- **Scanned**: ${activeScan.startedAt}`,
      '',
      '## Findings Summary',
      ...scanFindings.map(
        (f) =>
          `- **[${f.severity}]** ${f.title} (\`${f.filePath}:${f.lineStart}\`, ${f.cweId}) — Status: ${f.remediationStatus}`,
      ),
    ];
    triggerDownload(
      lines.join('\n'),
      `${activeScan.projectName}-security-report.md`,
      'text/markdown',
    );
  };

  return (
    <div className="space-y-6">
      <div className="no-print">
        <SamplePreviewBanner
          contextLabel="Report summaries and exports below are generated from demo preview audit data."
          backendConnected={backendConnected}
          onOpenSettings={() => onNavigate(PageId.Settings)}
        />
      </div>

      {/* Report Controls */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <label htmlFor="report-scan-select" className="text-xs font-medium text-slate-400 whitespace-nowrap">
            Audit Scope:
          </label>
          <select
            id="report-scan-select"
            value={activeScan.id}
            onChange={(e) => onSelectScanId(e.target.value)}
            className="px-3.5 py-2 rounded-lg bg-[#0B1120] border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
          >
            {scans.map((scan) => (
              <option key={scan.id} value={scan.id}>
                {scan.projectName} ({scan.language}) — {scan.startedAt}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-200 glass-panel hover:bg-slate-800 border border-slate-800 transition-colors whitespace-nowrap"
          >
            <FileCode className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-200 glass-panel hover:bg-slate-800 border border-slate-800 transition-colors whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
            <span>Export Markdown</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-[0_0_20px_-6px_rgba(59,130,246,0.65)] transition-all whitespace-nowrap"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {exportMessage && (
        <p className="text-xs text-emerald-400">{exportMessage}</p>
      )}

      {/* Printable Report Document Surface */}
      <article className="p-6 sm:p-8 rounded-2xl glass-panel card-edge-sweep border border-[#168BFF]/30 space-y-8 overflow-hidden">
        <SectionCircuitOverlay tone="mixed" variant="full" />
        <CardCircuitAccent position="top-right" tone="cyan" />
        <CardCircuitAccent position="bottom-left" tone="purple" />

        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800 relative z-10">
          <div>
            <p className="text-xs font-medium text-cyan-300">
              SecuLens AI Executive &amp; Technical Security Audit · Demo Preview
            </p>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              {activeScan.projectName}
            </h2>
            <p className="font-mono text-xs text-slate-400 mt-1.5">
              Archive: {activeScan.archiveName} · {activeScan.language} · {activeScan.startedAt}
            </p>
          </div>
          <div className="shrink-0">
            <SecurityScoreGauge score={activeScan.securityScore} label={activeScan.semgrepProfile} />
          </div>
        </header>

        {/* Executive Breakdown */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10">
          <div className="relative overflow-hidden p-4 rounded-xl bg-gradient-to-br from-[#190F24]/95 to-[#0B1124]/90 border border-rose-500/35 hover:border-rose-400/65 shadow-[0_8px_24px_-12px_rgba(244,63,94,0.4)] transition-colors">
            <svg className="pointer-events-none absolute right-0 bottom-0 h-11 w-16 opacity-80" viewBox="0 0 64 44" fill="none" aria-hidden="true">
              <path d="M 10 38 H 34 V 20 H 64" stroke="#F43F5E" strokeOpacity="0.5" strokeWidth="1.2" />
              <circle cx="34" cy="20" r="2" fill="#F43F5E" className="animate-node-pulse" />
            </svg>
            <span className="text-xs text-rose-400 font-medium relative z-10">Critical</span>
            <p className="font-display text-2xl font-bold text-white mt-1 tabular-nums relative z-10">
              {activeScan.counts.critical}
            </p>
          </div>
          <div className="relative overflow-hidden p-4 rounded-xl bg-gradient-to-br from-[#1A1320]/95 to-[#0B1124]/90 border border-orange-500/35 hover:border-orange-400/65 shadow-[0_8px_24px_-12px_rgba(249,115,22,0.35)] transition-colors">
            <svg className="pointer-events-none absolute right-0 bottom-0 h-11 w-16 opacity-80" viewBox="0 0 64 44" fill="none" aria-hidden="true">
              <path d="M 10 38 H 34 V 20 H 64" stroke="#F97316" strokeOpacity="0.5" strokeWidth="1.2" />
              <circle cx="34" cy="20" r="2" fill="#F97316" className="animate-node-pulse" />
            </svg>
            <span className="text-xs text-orange-400 font-medium relative z-10">High</span>
            <p className="font-display text-2xl font-bold text-white mt-1 tabular-nums relative z-10">
              {activeScan.counts.high}
            </p>
          </div>
          <div className="relative overflow-hidden p-4 rounded-xl bg-gradient-to-br from-[#181625]/95 to-[#0B1124]/90 border border-amber-500/35 hover:border-amber-400/65 transition-colors">
            <svg className="pointer-events-none absolute right-0 bottom-0 h-11 w-16 opacity-80" viewBox="0 0 64 44" fill="none" aria-hidden="true">
              <path d="M 10 38 H 34 V 20 H 64" stroke="#F59E0B" strokeOpacity="0.5" strokeWidth="1.2" />
              <circle cx="34" cy="20" r="2" fill="#F59E0B" className="animate-node-pulse" />
            </svg>
            <span className="text-xs text-amber-300 font-medium relative z-10">Medium</span>
            <p className="font-display text-2xl font-bold text-white mt-1 tabular-nums relative z-10">
              {activeScan.counts.medium}
            </p>
          </div>
          <div className="relative overflow-hidden p-4 rounded-xl bg-gradient-to-br from-[#0B192E]/95 to-[#151232]/90 border border-[#00D9FF]/35 hover:border-[#00D9FF]/70 shadow-[0_8px_24px_-12px_rgba(0,217,255,0.35)] transition-colors">
            <svg className="pointer-events-none absolute right-0 bottom-0 h-11 w-16 opacity-80" viewBox="0 0 64 44" fill="none" aria-hidden="true">
              <path d="M 10 38 H 34 V 20 H 64" stroke="#00D9FF" strokeOpacity="0.55" strokeWidth="1.2" />
              <circle cx="34" cy="20" r="2" fill="#00D9FF" className="animate-node-pulse" />
            </svg>
            <span className="text-xs text-[#00D9FF] font-medium relative z-10">Low</span>
            <p className="font-display text-2xl font-bold text-white mt-1 tabular-nums relative z-10">
              {activeScan.counts.low}
            </p>
          </div>
        </section>

        {/* OWASP Category Coverage */}
        <section className="space-y-3 relative z-10">
          <h3 className="font-display text-base font-semibold text-white">
            OWASP Top 10 Distribution
          </h3>
          <div className="divide-y divide-slate-800/70 border border-[#168BFF]/25 rounded-xl bg-[#080E1B]/90">
            {owaspSummary.map(([category, count]) => (
              <div key={category} className="flex items-center justify-between px-4 py-3 text-sm">
                <span className="text-slate-200">{category}</span>
                <span className="font-mono text-xs text-cyan-300 tabular-nums">
                  {count} finding{count > 1 ? 's' : ''}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Findings Included in Audit */}
        <section className="space-y-3 relative z-10">
          <h3 className="font-display text-base font-semibold text-white">
            Audited Findings Register
          </h3>
          <div className="overflow-x-auto border border-[#9333FF]/25 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-[#080E1B] text-xs font-medium text-slate-400">
                  <th className="py-3 px-4">Severity</th>
                  <th className="py-3 px-4">Title</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">CWE</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs">
                {scanFindings.map((finding) => (
                  <tr key={finding.id} className="hover:bg-blue-500/5">
                    <td className="py-3 px-4">
                      <SeverityText severity={finding.severity as Severity} />
                    </td>
                    <td className="py-3 px-4 font-medium text-white">{finding.title}</td>
                    <td className="py-3 px-4 font-mono text-slate-400">
                      {finding.filePath}:{finding.lineStart}
                    </td>
                    <td className="py-3 px-4 font-mono text-cyan-300">{finding.cweId}</td>
                    <td className="py-3 px-4 text-slate-300">{finding.remediationStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </article>
    </div>
  );
}
