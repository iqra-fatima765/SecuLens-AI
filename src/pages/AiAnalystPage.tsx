
import React, { useState } from 'react';
import { CheckCircle2, Send, ServerOff, ShieldCheck } from 'lucide-react';
import { AiNeuralOrb, CardCircuitAccent, SectionCircuitOverlay } from '../components/CyberGraphics';
import { BackendSettings, PageId, VulnerabilityFinding } from '../types/security';
import { CodeBlock, SamplePreviewBanner, SeverityText } from '../components/SecurityPrimitives';

interface AiAnalystPageProps {
  findings: VulnerabilityFinding[];
  selectedFindingId: string;
  onSelectFinding: (id: string) => void;
  settings: BackendSettings;
  onNavigate: (page: PageId) => void;
}

const QUICK_PROMPTS = [
  'Explain exploit chain and blast radius',
  'Show input validation pattern for this framework',
  'Suggest unit test to prevent regression',
];

const GROQ_MODEL = 'openai/gpt-oss-120b';

export function AiAnalystPage({
  findings,
  selectedFindingId,
  onSelectFinding,
  settings,
  onNavigate,
}: AiAnalystPageProps) {
  const activeFinding = findings.find((f) => f.id === selectedFindingId) || findings[0];

  const [customQuestion, setCustomQuestion] = useState('');
  const [liveStatusMessage, setLiveStatusMessage] = useState<string | null>(null);
  const [liveAnalysis, setLiveAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [codeTab, setCodeTab] = useState<'secure' | 'vulnerable'>('secure');

  const handleRequestLiveAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!activeFinding) {
      setLiveStatusMessage('Please select a vulnerability first.');
      return;
    }

    setLiveStatusMessage(null);
    setLiveAnalysis(null);
    setIsAnalyzing(true);

    try {
      const apiUrl = (settings.apiBaseUrl || 'http://127.0.0.1:8000').replace(/\/$/, '');

      const response = await fetch(`${apiUrl}/api/ai/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          finding_id: activeFinding.id,
          model: GROQ_MODEL,
          question: customQuestion.trim() ||
            'Explain this vulnerability, its security impact, and recommend a secure fix.',
          severity: activeFinding.severity,
          message: activeFinding.title,
          file: activeFinding.filePath,
          line: activeFinding.lineStart,
          cwe: activeFinding.cweId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || `HTTP ${response.status}`);
      }

      if (!data.analysis) {
        throw new Error('The AI returned an empty analysis.');
      }

      setLiveAnalysis(data.analysis);
      setLiveStatusMessage('Groq AI analysis completed successfully.');
    } catch (err) {
      setLiveStatusMessage(
        err instanceof Error
          ? `Analysis failed: ${err.message}`
          : 'Could not connect to the Groq AI backend.',
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (!activeFinding) {
    return (
      <div className="p-6 rounded-2xl glass-panel text-center text-slate-300">
        No vulnerability findings available. Upload and scan a project first.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SamplePreviewBanner
        contextLabel="Preview content is sample data. Use Run Live Groq Analysis to generate AI analysis from your Semgrep finding metadata."
        backendConnected={settings.backendConnected}
        onOpenSettings={() => onNavigate(PageId.Settings)}
      />

      <div className="relative overflow-hidden p-5 sm:p-6 rounded-2xl glass-panel-highlight card-edge-sweep border border-[#9333FF]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <SectionCircuitOverlay tone="purple" variant="full" />
        <CardCircuitAccent position="top-right" tone="purple" />
        <CardCircuitAccent position="bottom-left" tone="cyan" />

        <div className="flex items-center gap-4 relative z-10">
          <AiNeuralOrb active />
          <div>
            <p className="text-xs font-medium text-[#00D9FF]">
              Groq AI · {GROQ_MODEL}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5">
              AI Security Analyst
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Contextual vulnerability analysis and remediation guidance powered by Groq AI.
            </p>
          </div>
        </div>

        <div className="text-left sm:text-right shrink-0 relative z-10">
          <span className="text-xs text-slate-400 block">Target Model</span>
          <span className="font-mono text-sm font-semibold text-violet-300">
            {GROQ_MODEL}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <aside className="xl:col-span-4 space-y-4">
          <div className="p-4 rounded-2xl glass-panel border border-[#168BFF]/30 space-y-3 overflow-hidden">
            <SectionCircuitOverlay tone="blue" variant="compact" />
            <CardCircuitAccent position="bottom-right" tone="blue" />

            <div className="flex items-center justify-between relative z-10">
              <h3 className="font-display text-sm font-semibold text-white">
                Finding Context
              </h3>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {findings.length} items
              </span>
            </div>

            <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1 relative z-10">
              {findings.map((finding) => {
                const selected = finding.id === activeFinding.id;

                return (
                  <button
                    key={finding.id}
                    type="button"
                    onClick={() => {
                      onSelectFinding(finding.id);
                      setLiveStatusMessage(null);
                      setLiveAnalysis(null);
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      selected
                        ? 'bg-gradient-to-r from-[#132145] to-[#1A163D] border-[#168BFF]/55 shadow-[0_0_20px_-6px_rgba(22,139,255,0.5)]'
                        : 'bg-[#080E1B]/80 border-slate-800/80 hover:border-[#168BFF]/35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <SeverityText severity={finding.severity} />
                      <span className="font-mono text-xs text-slate-400">
                        {finding.cweId}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-slate-100 mt-2 line-clamp-2">
                      {finding.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <form
            onSubmit={handleRequestLiveAnalysis}
            className="p-4 rounded-2xl glass-panel card-edge-sweep border border-[#9333FF]/35 space-y-3 overflow-hidden"
          >
            <SectionCircuitOverlay tone="purple" variant="compact" />
            <CardCircuitAccent position="top-right" tone="purple" />

            <label
              htmlFor="ai-question"
              className="block text-xs font-semibold text-slate-200 relative z-10"
            >
              Ask Groq About This Vulnerability
            </label>

            <div className="flex flex-wrap gap-1.5 relative z-10">
              {QUICK_PROMPTS.map((promptText) => (
                <button
                  key={promptText}
                  type="button"
                  onClick={() => setCustomQuestion(promptText)}
                  className="px-2.5 py-1 rounded-md text-[11px] text-cyan-200 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/25 transition-colors text-left"
                >
                  {promptText}
                </button>
              ))}
            </div>

            <textarea
              id="ai-question"
              rows={3}
              value={customQuestion}
              onChange={(e) => setCustomQuestion(e.target.value)}
              placeholder="Ask about exploitability or remediation..."
              className="relative z-10 w-full px-3 py-2.5 rounded-lg bg-[#080E1B] border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 resize-none"
            />

            <button
              type="submit"
              disabled={isAnalyzing}
              className="relative z-10 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_0_20px_-6px_rgba(59,130,246,0.65)] transition-all"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isAnalyzing ? 'Analyzing...' : 'Run Live Groq Analysis'}</span>
            </button>

            {liveStatusMessage && (
              <div className="relative z-10 flex items-start gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
                <ServerOff className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{liveStatusMessage}</span>
              </div>
            )}
          </form>
        </aside>

        <section
          aria-label="Groq security analysis view"
          className="xl:col-span-8 p-6 rounded-2xl glass-panel card-edge-sweep border border-[#168BFF]/30 space-y-6 overflow-hidden"
        >
          <SectionCircuitOverlay tone="mixed" variant="full" />
          <CardCircuitAccent position="top-right" tone="cyan" />
          <CardCircuitAccent position="bottom-right" tone="purple" />

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-800/80 relative z-10">
            <div>
              <p className="text-xs font-medium text-indigo-300">
                {liveAnalysis ? 'Live Groq AI Analysis' : 'Finding Preview'}
              </p>
              <h3 className="font-display text-xl font-bold text-white mt-1">
                {activeFinding.title}
              </h3>
              <p className="font-mono text-xs text-slate-400 mt-1">
                {activeFinding.filePath}:{activeFinding.lineStart} · {activeFinding.cweId} · {activeFinding.language}
              </p>
            </div>
            <SeverityText severity={activeFinding.severity} />
          </div>

          {isAnalyzing && (
            <div className="relative z-10 p-4 rounded-xl bg-blue-500/10 border border-blue-500/30 text-sm text-blue-200">
              Groq is analyzing the selected vulnerability. Please wait...
            </div>
          )}

          {liveAnalysis ? (
            <div className="relative z-10 p-5 rounded-xl bg-[#080E1B]/90 border border-emerald-500/30 space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                <h4 className="font-display text-sm font-semibold text-emerald-300">
                  Live AI Security Analysis
                </h4>
              </div>
              <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                {liveAnalysis}
              </div>
            </div>
          ) : (
            <>
              <div className="relative z-10 p-4 rounded-xl bg-[#080E1B]/85 border border-[#00D9FF]/25 space-y-2">
                <h4 className="font-display text-sm font-semibold text-cyan-300">
                  01. Vulnerability Impact &amp; Exploitability
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeFinding.aiImpactSummary}
                </p>
              </div>

              <div className="relative z-10 p-4 rounded-xl bg-[#080E1B]/85 border border-[#9333FF]/25 space-y-3">
                <h4 className="font-display text-sm font-semibold text-violet-300">
                  02. Recommended Remediation Strategy
                </h4>
                <ul className="space-y-2.5">
                  {activeFinding.aiRemediationSteps.map((step, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          <div className="space-y-3 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <h4 className="font-display text-sm font-semibold text-white">
                  03. Secure Code Example
                </h4>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#080E1B] border border-slate-800 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setCodeTab('secure')}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap ${
                    codeTab === 'secure'
                      ? 'bg-emerald-600/25 text-emerald-300'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Secure Fix
                </button>
                <button
                  type="button"
                  onClick={() => setCodeTab('vulnerable')}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap ${
                    codeTab === 'vulnerable'
                      ? 'bg-rose-600/25 text-rose-300'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Vulnerable Code
                </button>
              </div>
            </div>

            {codeTab === 'secure' ? (
              <CodeBlock
                code={activeFinding.secureCode}
                fileName={`${activeFinding.filePath} (Hardened Implementation)`}
                startLine={activeFinding.lineStart}
                variant="secure"
              />
            ) : (
              <CodeBlock
                code={activeFinding.vulnerableCode}
                fileName={`${activeFinding.filePath} (Flagged Lines)`}
                startLine={activeFinding.lineStart}
                variant="vulnerable"
              />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
