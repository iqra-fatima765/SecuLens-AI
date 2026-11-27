
import React, { useState } from 'react';
import { CheckCircle2, RefreshCw, RotateCcw, ServerOff } from 'lucide-react';
import { CardCircuitAccent, SectionCircuitOverlay } from '../components/CyberGraphics';
import { BackendSettings, SemgrepProfile } from '../types/security';

interface SettingsPageProps {
  settings: BackendSettings;
  onUpdateSettings: (next: BackendSettings) => void;
  onResetWorkspace: () => void;
}

const PROFILES: SemgrepProfile[] = [
  'OWASP Top 10',
  'Strict Security Audit',
  'Fast Baseline',
];

const GROQ_MODEL = 'openai/gpt-oss-120b' as const;

export function SettingsPage({
  settings,
  onUpdateSettings,
  onResetWorkspace,
}: SettingsPageProps) {
  const [formState, setFormState] = useState<BackendSettings>({
    ...settings,
    groqModel: GROQ_MODEL,
  });

  const [testingConnection, setTestingConnection] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const next = {
      ...formState,
      groqModel: GROQ_MODEL,
    };

    setFormState(next);
    onUpdateSettings(next);
    setSavedFeedback('Settings saved to local workspace storage.');

    window.setTimeout(() => setSavedFeedback(null), 2500);
  };

  const handleTestConnection = async () => {
    setTestingConnection(true);
    setSavedFeedback(null);

    const cleanedUrl = formState.apiBaseUrl.trim().replace(/\/$/, '');
    const timestamp = new Date().toISOString().slice(11, 19) + ' UTC';

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 3500);

    try {
      const response = await fetch(`${cleanedUrl}/health`, {
        method: 'GET',
        signal: controller.signal,
      });

      window.clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const next: BackendSettings = {
        ...formState,
        groqModel: GROQ_MODEL,
        apiBaseUrl: cleanedUrl,
        backendConnected: true,
        lastCheckedAt: timestamp,
        lastCheckMessage: `Connected to FastAPI backend at ${cleanedUrl}/health (HTTP ${response.status}).`,
      };

      setFormState(next);
      onUpdateSettings(next);
    } catch (err) {
      window.clearTimeout(timeoutId);

      const detail =
        err instanceof Error && err.name === 'AbortError'
          ? 'Request timed out after 3.5s'
          : err instanceof Error
            ? err.message
            : 'Network error';

      const next: BackendSettings = {
        ...formState,
        groqModel: GROQ_MODEL,
        apiBaseUrl: cleanedUrl,
        backendConnected: false,
        lastCheckedAt: timestamp,
        lastCheckMessage: `Could not reach ${cleanedUrl}/health (${detail}). Demo preview mode remains active.`,
      };

      setFormState(next);
      onUpdateSettings(next);
    } finally {
      setTestingConnection(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <p className="text-xs font-medium text-cyan-300">
          Workspace &amp; Engine Configuration
        </p>

        <h2 className="font-display text-2xl font-bold text-white tracking-tight mt-0.5">
          Settings
        </h2>

        <p className="text-sm text-slate-400 mt-1">
          Configure Python FastAPI backend connectivity, Semgrep rulesets, and Groq AI analysis.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* FastAPI Backend Integration */}

        <section className="p-6 rounded-2xl glass-panel card-edge-sweep border border-[#168BFF]/30 space-y-4 overflow-hidden">
          <SectionCircuitOverlay tone="blue" variant="compact" />
          <CardCircuitAccent position="top-right" tone="blue" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 relative z-10">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                FastAPI &amp; Semgrep Backend Connection
              </h3>

              <p className="text-xs text-slate-400 mt-0.5">
                Server endpoint handling ZIP extraction, Semgrep CLI execution, and server-side Groq API calls.
              </p>
            </div>

            <span
              className={`text-xs font-semibold whitespace-nowrap ${
                formState.backendConnected
                  ? 'text-emerald-400'
                  : 'text-amber-400'
              }`}
            >
              {formState.backendConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 relative z-10">
            <input
              type="url"
              required
              value={formState.apiBaseUrl}
              onChange={(e) =>
                setFormState({
                  ...formState,
                  apiBaseUrl: e.target.value,
                })
              }
              placeholder="http://localhost:8000"
              aria-label="FastAPI Base URL"
              className="flex-1 px-3.5 py-2.5 rounded-lg bg-[#080E1B] border border-slate-800 font-mono text-xs text-white focus:outline-none focus:border-blue-500"
            />

            <button
              type="button"
              onClick={handleTestConnection}
              disabled={testingConnection}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${
                  testingConnection ? 'animate-spin' : ''
                }`}
                aria-hidden="true"
              />

              <span>
                {testingConnection ? 'Testing...' : 'Test Connection'}
              </span>
            </button>
          </div>

          <div
            className={`relative z-10 flex items-start gap-2.5 p-3 rounded-xl border text-xs ${
              formState.backendConnected
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                : 'bg-[#080E1B]/90 border-slate-800 text-slate-300'
            }`}
          >
            {formState.backendConnected ? (
              <CheckCircle2
                className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
            ) : (
              <ServerOff
                className="h-4 w-4 text-amber-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
            )}

            <div>
              <p>{formState.lastCheckMessage}</p>

              {formState.lastCheckedAt && (
                <p className="text-slate-500 font-mono mt-1">
                  Last checked at {formState.lastCheckedAt}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Analysis Engine Defaults */}

        <section className="p-6 rounded-2xl glass-panel border border-[#9333FF]/30 space-y-5 overflow-hidden">
          <SectionCircuitOverlay tone="purple" variant="compact" />
          <CardCircuitAccent position="bottom-right" tone="purple" />

          <h3 className="font-display text-base font-semibold text-white relative z-10">
            Scanner &amp; Groq Model Defaults
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
            <div>
              <label
                htmlFor="default-ruleset"
                className="block text-xs font-medium text-slate-300 mb-2"
              >
                Default Semgrep Profile
              </label>

              <select
                id="default-ruleset"
                value={formState.semgrepRuleset}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    semgrepRuleset: e.target.value as SemgrepProfile,
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#080E1B] border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
              >
                {PROFILES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="groq-model"
                className="block text-xs font-medium text-slate-300 mb-2"
              >
                Groq Analysis Model
              </label>

              <select
                id="groq-model"
                value={formState.groqModel}
                onChange={() =>
                  setFormState({
                    ...formState,
                    groqModel: GROQ_MODEL,
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#080E1B] border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
              >
                <option value="openai/gpt-oss-120b">
                  openai/gpt-oss-120b
                </option>
              </select>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-800/70 relative z-10">
            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-medium text-slate-200">
                  Auto-explain Critical &amp; High findings
                </p>

                <p className="text-xs text-slate-400">
                  Queue Groq impact analysis immediately after Semgrep finishes.
                </p>
              </div>

              <input
                type="checkbox"
                checked={formState.autoExplainCritical}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    autoExplainCritical: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded accent-blue-600"
              />
            </label>

            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-medium text-slate-200">
                  Fail audit gate on Critical CWE matches
                </p>

                <p className="text-xs text-slate-400">
                  Mark scan policy status as failed when 1 or more Critical issues are found.
                </p>
              </div>

              <input
                type="checkbox"
                checked={formState.failPipelineOnCritical}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    failPipelineOnCritical: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded accent-blue-600"
              />
            </label>
          </div>
        </section>

        {/* Workspace Identity */}

        <section className="p-6 rounded-2xl glass-panel border border-[#00D9FF]/25 space-y-4 overflow-hidden">
          <SectionCircuitOverlay tone="cyan" variant="compact" />
          <CardCircuitAccent position="top-right" tone="cyan" />

          <h3 className="font-display text-base font-semibold text-white relative z-10">
            Workspace Profile
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
            <div>
              <label
                htmlFor="workspace-name"
                className="block text-xs font-medium text-slate-300 mb-2"
              >
                Workspace Name
              </label>

              <input
                id="workspace-name"
                type="text"
                value={formState.workspaceName}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    workspaceName: e.target.value,
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#080E1B] border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="security-email"
                className="block text-xs font-medium text-slate-300 mb-2"
              >
                Security Lead Contact
              </label>

              <input
                id="security-email"
                type="email"
                value={formState.securityLeadEmail}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    securityLeadEmail: e.target.value,
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#080E1B] border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </section>

        {/* Save & Reset Controls */}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onResetWorkspace();
              setSavedFeedback(
                'Demo workspace data and settings restored to defaults.',
              );
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white glass-panel hover:bg-slate-800 border border-slate-800 transition-colors whitespace-nowrap self-start"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Demo Workspace</span>
          </button>

          <div className="flex items-center gap-4">
            {savedFeedback && (
              <span className="text-xs text-emerald-400">
                {savedFeedback}
              </span>
            )}

            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-[0_0_20px_-6px_rgba(59,130,246,0.65)] transition-all whitespace-nowrap"
            >
              Save Settings
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
