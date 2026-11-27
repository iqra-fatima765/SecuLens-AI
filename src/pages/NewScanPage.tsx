
import { useRef, useState } from 'react';
import { BackendSettings, Language, PageId } from '../types/security';

export interface ScanApiResponse {
  success: boolean;
  filename: string;
  scanned_files: number;
  total_findings: number;
  findings: Array<{
    rule_id: string;
    severity: string;
    message: string;
    file: string;
    line: number;
    end_line: number;
    category?: string;
    cwe?: string | string[];
    owasp?: string | string[];
  }>;
  truncated: boolean;
  message: string;
}

interface NewScanPageProps {
  settings: BackendSettings;
  onNavigate: (page: PageId) => void;
  onScanComplete: (result: ScanApiResponse, language: Language) => void;
}

export function NewScanPage({
  settings,
  onNavigate,
  onScanComplete,
}: NewScanPageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [archive, setArchive] = useState<File | null>(null);
  const [language, setLanguage] = useState<Language>(Language.Python);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFile = (file?: File) => {
    setError('');
    setSuccess('');

    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.zip')) {
      setArchive(null);
      setError('Please select a ZIP archive.');
      return;
    }

    if (file.size > 200 * 1024 * 1024) {
      setArchive(null);
      setError('Maximum ZIP file size is 200 MB.');
      return;
    }

    setArchive(file);
  };

  const handleStartScan = async () => {
    if (!archive) {
      setError('Please select a ZIP file first.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const formData = new FormData();
      formData.append('file', archive);

      const baseUrl = settings.apiBaseUrl.replace(/\/$/, '');

      const response = await fetch(`${baseUrl}/upload`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || data.message || `Server error: ${response.status}`
        );
      }

      if (!data.success) {
        throw new Error(data.message || 'Security scan failed.');
      }

      setSuccess(
        `Scan completed! ${data.total_findings} findings detected across ${data.scanned_files} files.`
      );

      onScanComplete(data as ScanApiResponse, language);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to the backend.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 p-6 text-white">
      <div>
        <p className="text-sm text-purple-400">SECULENS AI / SCANNER</p>
        <h1 className="mt-2 text-3xl font-bold">New Security Scan</h1>
        <p className="mt-2 text-gray-400">
          Upload a ZIP archive of your source code to scan for security
          vulnerabilities using Semgrep.
        </p>
      </div>

      <div className="max-w-3xl rounded-2xl border border-purple-500/30 bg-slate-900 p-6">
        <h2 className="mb-4 text-xl font-semibold">Upload Source Code</h2>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="w-full rounded-xl border-2 border-dashed border-purple-500/50 bg-slate-800 p-10 text-center transition hover:border-purple-400"
        >
          <div className="text-4xl">📁</div>
          <p className="mt-3 font-semibold">
            {archive ? archive.name : 'Click to select ZIP file'}
          </p>
          <p className="mt-2 text-sm text-gray-400">
            ZIP archives only · Maximum 200 MB
          </p>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".zip,application/zip"
          className="hidden"
          onChange={(event) => handleFile(event.target.files?.[0])}
        />

        {archive && (
          <div className="mt-3 flex items-center justify-between text-sm text-gray-300">
            <span>{(archive.size / (1024 * 1024)).toFixed(2)} MB</span>
            <button
              type="button"
              onClick={() => setArchive(null)}
              className="text-red-400 hover:text-red-300"
            >
              Remove file
            </button>
          </div>
        )}

        <div className="mt-6">
          <label className="mb-2 block text-sm font-medium">
            Project language (for reporting)
          </label>
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value as Language)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
          >
            <option value={Language.Python}>Python</option>
            <option value={Language.JavaScript}>JavaScript</option>
            <option value={Language.TypeScript}>TypeScript</option>
          </select>
          <p className="mt-2 text-xs text-gray-500">
            Semgrep automatically detects supported languages in the ZIP.
            This selection labels the scan results.
          </p>
        </div>

        {error && (
          <div className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
            {error}
          </div>
        )}

        {success && (
          <div className="mt-5 rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-300">
            {success}
          </div>
        )}

        <button
          type="button"
          disabled={!archive || loading}
          onClick={handleStartScan}
          className="mt-6 w-full rounded-xl bg-purple-600 px-5 py-3 font-semibold transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? 'Scanning project...' : 'Start Security Scan'}
        </button>

        <p className="mt-3 text-center text-xs text-gray-500">
          Powered by FastAPI and Semgrep
        </p>
      </div>

      <button
        type="button"
        onClick={() => onNavigate(PageId.Dashboard)}
        className="text-sm text-purple-400 hover:text-purple-300"
      >
        ← Back to Dashboard
      </button>
    </div>
  );
}
