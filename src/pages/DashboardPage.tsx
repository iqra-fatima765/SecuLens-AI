import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileArchive,
  Globe,
  KeyRound,
  Lock,
  PlusCircle,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import {
  PageId,
  RemediationStatus,
  ScanRecord,
  Severity,
  VulnerabilityFinding,
} from '../types/security';
import {
  CardCircuitAccent,
  CyberRadarVisual,
  SectionCircuitOverlay,
  SecurityScoreGauge,
} from '../components/CyberGraphics';
import { SamplePreviewBanner, SeverityText } from '../components/SecurityPrimitives';

interface DashboardPageProps {
  scans: ScanRecord[];
  findings: VulnerabilityFinding[];
  backendConnected: boolean;
  onNavigate: (page: PageId) => void;
  onSelectFinding: (findingId: string) => void;
  onFilterBySeverity: (severity: Severity) => void;
}

const SEVERITY_COLORS: Record<Severity, string> = {
  [Severity.Critical]: '#F43F5E',
  [Severity.High]: '#F97316',
  [Severity.Medium]: '#F59E0B',
  [Severity.Low]: '#00D9FF',
};

export function DashboardPage({
  scans,
  findings,
  backendConnected,
  onNavigate,
  onSelectFinding,
  onFilterBySeverity,
}: DashboardPageProps) {
  const [chartMetric, setChartMetric] = useState<'findings' | 'score'>('findings');

  const totalScans = scans.length;
  const totalVulnerabilities = findings.length;
  const criticalCount = findings.filter((f) => f.severity === Severity.Critical).length;
  const openCount = findings.filter((f) => f.remediationStatus === RemediationStatus.Open).length;
  const avgSecurityScore = Math.round(
    scans.reduce((acc, s) => acc + s.securityScore, 0) / Math.max(scans.length, 1),
  );

  const donutData = useMemo(() => {
    return [
      {
        name: Severity.Critical,
        value: findings.filter((f) => f.severity === Severity.Critical).length,
        color: SEVERITY_COLORS[Severity.Critical],
      },
      {
        name: Severity.High,
        value: findings.filter((f) => f.severity === Severity.High).length,
        color: SEVERITY_COLORS[Severity.High],
      },
      {
        name: Severity.Medium,
        value: findings.filter((f) => f.severity === Severity.Medium).length,
        color: SEVERITY_COLORS[Severity.Medium],
      },
      {
        name: Severity.Low,
        value: findings.filter((f) => f.severity === Severity.Low).length,
        color: SEVERITY_COLORS[Severity.Low],
      },
    ];
  }, [findings]);

  const scanTrendData = useMemo(() => {
    return [...scans]
      .reverse()
      .map((s) => ({
        name: s.projectName.split('-')[0],
        fullName: s.projectName,
        totalFindings:
          s.counts.critical + s.counts.high + s.counts.medium + s.counts.low,
        criticalHigh: s.counts.critical + s.counts.high,
        score: s.securityScore,
        date: s.startedAt.slice(5, 10),
      }));
  }, [scans]);

  const threatVectors = useMemo(() => {
    const vectors = [
      {
        id: 'injection',
        title: 'Code & Query Injection',
        subtitle: 'CWE-89 · CWE-78 · CWE-79',
        level: 'Severe',
        intensity: 88,
        accent: 'from-rose-500 to-orange-500',
        textTone: 'text-rose-400',
        icon: Terminal,
        count: findings.filter((f) => ['CWE-89', 'CWE-78', 'CWE-79'].includes(f.cweId)).length,
      },
      {
        id: 'access',
        title: 'Broken Access & Traversal',
        subtitle: 'CWE-22 · CWE-639',
        level: 'Elevated',
        intensity: 68,
        accent: 'from-orange-500 to-amber-400',
        textTone: 'text-orange-400',
        icon: Lock,
        count: findings.filter((f) => ['CWE-22', 'CWE-639'].includes(f.cweId)).length,
      },
      {
        id: 'ssrf',
        title: 'SSRF & Egress Exposure',
        subtitle: 'CWE-918 · CWE-1321',
        level: 'Elevated',
        intensity: 62,
        accent: 'from-violet-500 to-blue-500',
        textTone: 'text-violet-300',
        icon: Globe,
        count: findings.filter((f) => ['CWE-918', 'CWE-1321'].includes(f.cweId)).length,
      },
      {
        id: 'crypto',
        title: 'Auth & Cryptographic Hygiene',
        subtitle: 'CWE-798 · CWE-327 · CWE-209',
        level: 'Moderate',
        intensity: 46,
        accent: 'from-blue-500 to-cyan-400',
        textTone: 'text-cyan-300',
        icon: KeyRound,
        count: findings.filter((f) => ['CWE-798', 'CWE-327', 'CWE-209'].includes(f.cweId)).length,
      },
    ];
    return vectors;
  }, [findings]);

  const priorityFindings = findings
    .filter((f) => f.severity === Severity.Critical || f.severity === Severity.High)
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <SamplePreviewBanner
        contextLabel="Telemetry charts, security score, and findings below are demo preview data. Connect FastAPI, Semgrep, and Gemini API for live audits."
        backendConnected={backendConnected}
        onOpenSettings={() => onNavigate(PageId.Settings)}
      />

      {/* Top Cyber Operations Hero Band: Metrics + Score Gauge + Animated Radar */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        {/* Left: Posture Summary + 4 KPI Cards */}
        <div className="xl:col-span-7 flex flex-col justify-between gap-5 p-6 rounded-2xl glass-panel card-edge-sweep border border-[#168BFF]/25">
          <SectionCircuitOverlay tone="blue" variant="compact" />
          <CardCircuitAccent position="top-right" tone="blue" />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
            <div>
              <p className="text-xs font-medium text-cyan-300">
                Application Security Operations · Demo Preview
              </p>
              <h2 className="font-display text-2xl font-bold text-white tracking-tight mt-1 text-balance">
                Source Code Threat Posture
              </h2>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate(PageId.Reports)}
                className="px-3.5 py-2 rounded-lg text-xs font-medium text-slate-200 bg-[#0B1221] hover:bg-slate-800 border border-slate-700/80 transition-colors whitespace-nowrap"
              >
                Audit Report
              </button>
              <button
                type="button"
                onClick={() => onNavigate(PageId.NewScan)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-[0_0_20px_-6px_rgba(59,130,246,0.7)] transition-all whitespace-nowrap"
              >
                <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Start Scan</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 relative z-10">
            <div className="relative overflow-hidden p-4 rounded-xl bg-gradient-to-br from-[#0B152C]/95 via-[#0B1124]/95 to-[#151232]/90 border border-[#168BFF]/35 hover:border-[#00D9FF]/65 shadow-[0_10px_28px_-14px_rgba(22,139,255,0.45)] transition-all">
              <svg className="pointer-events-none absolute right-0 bottom-0 h-14 w-20 opacity-85" viewBox="0 0 80 56" fill="none" aria-hidden="true">
                <path d="M 8 50 H 38 V 28 H 64 V 14 H 80" stroke="#168BFF" strokeOpacity="0.55" strokeWidth="1.2" />
                <path d="M 38 40 H 58 V 50" stroke="#00D9FF" strokeOpacity="0.45" strokeWidth="1" />
                <circle cx="38" cy="28" r="2.2" fill="#00D9FF" className="animate-node-pulse" />
                <circle cx="58" cy="50" r="1.8" fill="#168BFF" />
              </svg>
              <div className="flex items-center justify-between text-xs text-slate-300 relative z-10">
                <span>Total Scans</span>
                <span className="h-7 w-7 rounded-lg bg-gradient-to-br from-[#168BFF]/30 to-[#00D9FF]/20 border border-[#168BFF]/45 flex items-center justify-center shadow-[0_0_12px_-3px_rgba(22,139,255,0.6)]">
                  <Activity className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
                </span>
              </div>
              <p className="font-display text-2xl font-bold text-white mt-2 tabular-nums relative z-10">
                {totalScans}
              </p>
              <p className="text-xs text-slate-400 mt-1 relative z-10">6 sample repos</p>
            </div>

            <div className="relative overflow-hidden p-4 rounded-xl bg-gradient-to-br from-[#0B152C]/95 via-[#0E1128]/95 to-[#1D123B]/90 border border-[#9333FF]/35 hover:border-[#9333FF]/70 shadow-[0_10px_28px_-14px_rgba(147,51,255,0.45)] transition-all">
              <svg className="pointer-events-none absolute right-0 bottom-0 h-14 w-20 opacity-85" viewBox="0 0 80 56" fill="none" aria-hidden="true">
                <path d="M 10 50 V 32 H 42 V 18 H 80" stroke="#9333FF" strokeOpacity="0.55" strokeWidth="1.2" />
                <path d="M 42 32 H 62 V 44" stroke="#168BFF" strokeOpacity="0.45" strokeWidth="1" />
                <circle cx="42" cy="32" r="2.2" fill="#9333FF" className="animate-node-pulse" />
                <circle cx="62" cy="44" r="1.8" fill="#00D9FF" />
              </svg>
              <div className="flex items-center justify-between text-xs text-slate-300 relative z-10">
                <span>Vulnerabilities</span>
                <span className="h-7 w-7 rounded-lg bg-gradient-to-br from-[#9333FF]/30 to-[#168BFF]/20 border border-[#9333FF]/45 flex items-center justify-center shadow-[0_0_12px_-3px_rgba(147,51,255,0.6)]">
                  <ShieldAlert className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                </span>
              </div>
              <p className="font-display text-2xl font-bold text-white mt-2 tabular-nums relative z-10">
                {totalVulnerabilities}
              </p>
              <p className="text-xs text-[#00D9FF] mt-1 tabular-nums relative z-10">{openCount} open</p>
            </div>

            <button
              type="button"
              onClick={() => onFilterBySeverity(Severity.Critical)}
              className="relative overflow-hidden text-left p-4 rounded-xl bg-gradient-to-br from-[#190F24]/95 via-[#111126]/95 to-[#0B1124]/90 border border-rose-500/40 hover:border-rose-400/75 shadow-[0_10px_28px_-14px_rgba(244,63,94,0.45)] transition-all"
            >
              <svg className="pointer-events-none absolute right-0 bottom-0 h-14 w-20 opacity-85" viewBox="0 0 80 56" fill="none" aria-hidden="true">
                <path d="M 10 46 H 34 V 26 H 58 V 14 H 80" stroke="#F43F5E" strokeOpacity="0.55" strokeWidth="1.2" />
                <circle cx="34" cy="26" r="2.2" fill="#F43F5E" className="animate-node-pulse" />
                <circle cx="58" cy="14" r="1.8" fill="#FB923C" />
              </svg>
              <div className="flex items-center justify-between text-xs text-rose-200 relative z-10">
                <span>Critical</span>
                <span className="h-7 w-7 rounded-lg bg-gradient-to-br from-rose-500/30 to-orange-500/20 border border-rose-400/45 flex items-center justify-center shadow-[0_0_12px_-3px_rgba(244,63,94,0.6)]">
                  <AlertOctagon className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
                </span>
              </div>
              <p className="font-display text-2xl font-bold text-rose-400 mt-2 tabular-nums relative z-10">
                {criticalCount}
              </p>
              <p className="text-xs text-slate-300 mt-1 flex items-center gap-1 relative z-10">
                <span>Inspect</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </p>
            </button>

            <div className="relative overflow-hidden p-4 rounded-xl bg-gradient-to-br from-[#0A182E]/95 via-[#0B1226]/95 to-[#161233]/90 border border-[#00D9FF]/35 hover:border-[#00D9FF]/70 shadow-[0_10px_28px_-14px_rgba(0,217,255,0.45)] transition-all">
              <svg className="pointer-events-none absolute right-0 bottom-0 h-14 w-20 opacity-85" viewBox="0 0 80 56" fill="none" aria-hidden="true">
                <path d="M 12 48 H 40 V 24 H 66 V 12 H 80" stroke="#00D9FF" strokeOpacity="0.55" strokeWidth="1.2" />
                <path d="M 40 36 H 62 V 48" stroke="#9333FF" strokeOpacity="0.45" strokeWidth="1" />
                <circle cx="40" cy="24" r="2.2" fill="#00D9FF" className="animate-node-pulse" />
                <circle cx="62" cy="48" r="1.8" fill="#9333FF" />
              </svg>
              <div className="flex items-center justify-between text-xs text-slate-300 relative z-10">
                <span>Security Score</span>
                <span className="h-7 w-7 rounded-lg bg-gradient-to-br from-[#00D9FF]/30 to-[#9333FF]/25 border border-[#00D9FF]/45 flex items-center justify-center shadow-[0_0_12px_-3px_rgba(0,217,255,0.55)]">
                  <Cpu className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
                </span>
              </div>
              <p className="font-display text-2xl font-bold text-white mt-2 tabular-nums relative z-10">
                {avgSecurityScore}
                <span className="text-sm font-normal text-slate-500">/100</span>
              </p>
              <p className="text-xs text-violet-300 mt-1 relative z-10">Weighted avg</p>
            </div>
          </div>
        </div>

        {/* Right: Circular Security Score Gauge + Animated Scanning Radar */}
        <div className="xl:col-span-5 p-6 rounded-2xl glass-panel-highlight card-edge-sweep border border-[#168BFF]/35 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center relative overflow-hidden">
          <SectionCircuitOverlay tone="mixed" variant="compact" />
          <CardCircuitAccent position="bottom-left" tone="purple" />
          <CardCircuitAccent position="top-right" tone="cyan" />
          <div className="flex flex-col items-center relative z-10">
            <span className="text-xs font-medium text-slate-400 mb-1">
              Aggregate Posture Score
            </span>
            <SecurityScoreGauge score={avgSecurityScore} label="Demo Index" />
          </div>

          <div className="flex flex-col items-center border-t sm:border-t-0 sm:border-l border-slate-800/80 pt-4 sm:pt-0 sm:pl-4 relative z-10">
            <CyberRadarVisual activeNodes={scans.length} />
            <p className="text-xs font-medium text-slate-300 mt-1">
              SAST Surface Telemetry
            </p>
            <p className="text-xs text-slate-500">
              84,430 lines mapped · Sample
            </p>
          </div>
        </div>
      </section>

      {/* Row 2: Real Interactive Charts (Scan Activity Line/Area Chart + Vulnerability Donut Chart) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Scan Activity Chart */}
        <div className="lg:col-span-7 p-6 rounded-2xl glass-panel border border-[#168BFF]/25 hover:border-[#168BFF]/45 flex flex-col overflow-hidden">
          <SectionCircuitOverlay tone="cyan" variant="full" />
          <CardCircuitAccent position="top-left" tone="cyan" />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 relative z-10">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                Scan Activity &amp; Risk Trend
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Historical vulnerability detections and security scores across sample scans
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#070B14] border border-slate-800 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setChartMetric('findings')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  chartMetric === 'findings'
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Findings Volume
              </button>
              <button
                type="button"
                onClick={() => setChartMetric('score')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  chartMetric === 'score'
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Security Score
              </button>
            </div>
          </div>

          <div className="h-64 w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={scanTrendData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="blueAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.42} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="purpleAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A855F7" stopOpacity={0.42} />
                    <stop offset="95%" stopColor="#A855F7" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 4" stroke="rgba(148, 163, 184, 0.1)" vertical={false} />
                <XAxis
                  dataKey="date"
                  stroke="#64748B"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#64748B"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  domain={chartMetric === 'score' ? [50, 100] : [0, 'auto']}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(9, 14, 28, 0.96)',
                    borderColor: 'rgba(59, 130, 246, 0.35)',
                    borderRadius: '10px',
                    fontSize: '12px',
                    color: '#F8FAFC',
                  }}
                  labelFormatter={(_, payload) =>
                    payload?.[0]?.payload?.fullName || ''
                  }
                />
                {chartMetric === 'findings' ? (
                  <>
                    <Area
                      type="monotone"
                      dataKey="totalFindings"
                      name="Total Findings"
                      stroke="#38BDF8"
                      strokeWidth={2.4}
                      fillOpacity={1}
                      fill="url(#blueAreaGrad)"
                    />
                    <Area
                      type="monotone"
                      dataKey="criticalHigh"
                      name="Critical & High"
                      stroke="#A855F7"
                      strokeWidth={2.2}
                      fillOpacity={1}
                      fill="url(#purpleAreaGrad)"
                    />
                  </>
                ) : (
                  <Area
                    type="monotone"
                    dataKey="score"
                    name="Security Score"
                    stroke="#A855F7"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#purpleAreaGrad)"
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Vulnerability Distribution Donut Chart */}
        <div className="lg:col-span-5 p-6 rounded-2xl glass-panel border border-[#9333FF]/25 hover:border-[#9333FF]/45 flex flex-col justify-between overflow-hidden">
          <SectionCircuitOverlay tone="purple" variant="compact" />
          <CardCircuitAccent position="bottom-right" tone="purple" />
          <div className="flex items-center justify-between mb-2 relative z-10">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                Vulnerability Distribution
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Click any severity segment to filter findings
              </p>
            </div>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {totalVulnerabilities} total
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center my-auto relative z-10">
            <div className="h-52 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <defs>
                    <filter id="donut-glow" x="-25%" y="-25%" width="150%" height="150%">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <Pie
                    data={donutData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={54}
                    outerRadius={78}
                    paddingAngle={5}
                    stroke="rgba(5, 9, 20, 0.92)"
                    strokeWidth={2}
                    onClick={(entry) => onFilterBySeverity(entry.name as Severity)}
                    className="cursor-pointer outline-none"
                    style={{ filter: 'url(#donut-glow)' }}
                  >
                    {donutData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(9, 14, 28, 0.96)',
                      borderColor: 'rgba(147, 51, 255, 0.45)',
                      borderRadius: '10px',
                      fontSize: '12px',
                      color: '#F8FAFC',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-2xl font-bold text-white tabular-nums">
                  {totalVulnerabilities}
                </span>
                <span className="text-[11px] font-mono text-[#00D9FF]/80">FINDINGS</span>
              </div>
            </div>

            <div className="space-y-2.5">
              {donutData.map((item) => {
                const pct =
                  totalVulnerabilities > 0
                    ? Math.round((item.value / totalVulnerabilities) * 100)
                    : 0;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => onFilterBySeverity(item.name as Severity)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-[#070C1A]/85 hover:bg-[#111B36] border border-slate-800/80 hover:border-[#168BFF]/40 transition-all text-xs"
                  >
                    <span className="flex items-center gap-2.5 text-slate-200 font-medium">
                      <span
                        className="h-2.5 w-2.5 rounded-xs shrink-0"
                        style={{
                          backgroundColor: item.color,
                          boxShadow: `0 0 8px ${item.color}90`,
                        }}
                        aria-hidden="true"
                      />
                      <span>{item.name}</span>
                    </span>
                    <span className="font-mono text-slate-200 tabular-nums">
                      {item.value}{' '}
                      <span className="text-slate-500">({pct}%)</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Row 3: Visual Threat-Level Overview + Priority Triage & Recent Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Visual Threat-Level Overview */}
        <div className="lg:col-span-5 p-6 rounded-2xl glass-panel border border-[#168BFF]/25 hover:border-[#168BFF]/45 flex flex-col justify-between gap-4 overflow-hidden">
          <SectionCircuitOverlay tone="mixed" variant="compact" />
          <CardCircuitAccent position="top-right" tone="mixed" />
          <div className="relative z-10">
            <h3 className="font-display text-base font-semibold text-white">
              Threat-Level Vector Overview
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Attack surface exposure grouped by CWE vulnerability class
            </p>
          </div>

          <div className="space-y-4 relative z-10">
            {threatVectors.map((vector) => {
              const Icon = vector.icon;
              return (
                <div
                  key={vector.id}
                  className="relative overflow-hidden p-3.5 rounded-xl bg-[#080E1B]/85 border border-slate-800/80 hover:border-[#168BFF]/40 transition-colors space-y-2"
                >
                  <svg className="pointer-events-none absolute right-0 top-0 h-10 w-16 opacity-60" viewBox="0 0 64 40" fill="none" aria-hidden="true">
                    <path d="M 64 12 H 36 V 26 H 16" stroke="#168BFF" strokeOpacity="0.45" strokeWidth="1" />
                    <circle cx="16" cy="26" r="1.6" fill="#00D9FF" />
                  </svg>
                  <div className="flex items-center justify-between gap-3 relative z-10">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="h-8 w-8 rounded-lg bg-blue-500/10 border border-blue-500/25 flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white truncate">
                          {vector.title}
                        </p>
                        <p className="font-mono text-[11px] text-slate-500 truncate">
                          {vector.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className={`text-xs font-semibold ${vector.textTone}`}>
                        {vector.level}
                      </span>
                      <p className="font-mono text-[11px] text-slate-400 tabular-nums">
                        {vector.count} matches
                      </p>
                    </div>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden relative z-10">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${vector.accent}`}
                      style={{ width: `${vector.intensity}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Recent Scan Activity + Priority Findings */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex-1 rounded-2xl glass-panel border border-[#168BFF]/25 hover:border-[#168BFF]/45 overflow-hidden flex flex-col">
            <SectionCircuitOverlay tone="blue" variant="full" />
            <CardCircuitAccent position="top-right" tone="blue" />
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/80 relative z-10">
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Recent Scan Activity
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Demo repository audits ordered by timestamp
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(PageId.History)}
                className="text-xs font-medium text-cyan-400 hover:text-cyan-300 whitespace-nowrap"
              >
                Full History
              </button>
            </div>

            <div className="overflow-x-auto relative z-10">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800/80 text-xs font-medium text-slate-400">
                    <th className="py-3 px-5">Project Archive</th>
                    <th className="py-3 px-4">Language</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Severity Mix</th>
                    <th className="py-3 px-4 text-right">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-sm">
                  {scans.slice(0, 4).map((scan, idx) => (
                    <tr
                      key={scan.id}
                      onClick={() => onNavigate(PageId.History)}
                      className="hover:bg-[#168BFF]/8 cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-5">
                        <div className="flex items-center gap-3">
                          {/* Subtle Timeline Connector & Archive Icon */}
                          <div className="relative flex flex-col items-center shrink-0">
                            {idx > 0 && (
                              <span
                                className="absolute -top-4 h-4 w-0.5 animate-timeline-flow"
                                aria-hidden="true"
                              />
                            )}
                            <span className="h-7 w-7 rounded-lg bg-gradient-to-br from-[#168BFF]/25 to-[#9333FF]/25 border border-[#00D9FF]/45 shadow-[0_0_10px_-2px_rgba(0,217,255,0.45)] flex items-center justify-center">
                              <FileArchive className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
                            </span>
                            {idx < 3 && (
                              <span
                                className="absolute -bottom-4 h-4 w-0.5 animate-timeline-flow"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="font-medium text-white truncate max-w-[180px]">
                              {scan.projectName}
                            </div>
                            <div className="font-mono text-xs text-slate-500 truncate max-w-[180px]">
                              {scan.startedAt.replace(' UTC', '')}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-300 whitespace-nowrap">
                        {scan.language}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                          <span>Audited</span>
                        </span>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap font-mono text-xs tabular-nums">
                        <span className="text-rose-400">{scan.counts.critical}C</span>
                        <span className="text-slate-600 mx-1">/</span>
                        <span className="text-orange-400">{scan.counts.high}H</span>
                        <span className="text-slate-600 mx-1">/</span>
                        <span className="text-amber-400">{scan.counts.medium}M</span>
                        <span className="text-slate-600 mx-1">/</span>
                        <span className="text-[#00D9FF]">{scan.counts.low}L</span>
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-xs font-semibold text-white tabular-nums">
                        {scan.securityScore} / 100
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-5 rounded-2xl glass-panel border border-[#9333FF]/25 hover:border-[#9333FF]/45 overflow-hidden">
            <SectionCircuitOverlay tone="purple" variant="compact" />
            <CardCircuitAccent position="bottom-right" tone="purple" />
            <div className="flex items-center justify-between mb-3 relative z-10">
              <h3 className="font-display text-sm font-semibold text-white">
                High-Priority Triage Queue
              </h3>
              <button
                type="button"
                onClick={() => onNavigate(PageId.Findings)}
                className="text-xs font-medium text-cyan-400 hover:text-cyan-300 whitespace-nowrap"
              >
                Inspect All
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10">
              {priorityFindings.map((finding) => (
                <button
                  key={finding.id}
                  type="button"
                  onClick={() => onSelectFinding(finding.id)}
                  className="relative overflow-hidden text-left p-3.5 rounded-xl bg-[#080E1B]/90 hover:bg-[#0D162B] border border-slate-800/80 hover:border-[#168BFF]/50 transition-colors"
                >
                  <svg className="pointer-events-none absolute right-0 bottom-0 h-10 w-14 opacity-70" viewBox="0 0 56 40" fill="none" aria-hidden="true">
                    <path d="M 8 34 H 30 V 18 H 56" stroke="#9333FF" strokeOpacity="0.45" strokeWidth="1" />
                    <circle cx="30" cy="18" r="1.6" fill="#00D9FF" />
                  </svg>
                  <div className="flex items-center justify-between gap-2 relative z-10">
                    <SeverityText severity={finding.severity} />
                    <span className="font-mono text-xs text-slate-400">{finding.cweId}</span>
                  </div>
                  <p className="text-xs font-semibold text-white mt-2 line-clamp-1 relative z-10">
                    {finding.title}
                  </p>
                  <p className="font-mono text-[11px] text-slate-500 mt-1 truncate relative z-10">
                    {finding.filePath}:{finding.lineStart}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
