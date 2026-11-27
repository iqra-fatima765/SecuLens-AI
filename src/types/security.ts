
export enum PageId {
  Dashboard = 'dashboard',
  NewScan = 'new-scan',
  Findings = 'findings',
  AiAnalyst = 'ai-analyst',
  Remediation = 'remediation',
  History = 'history',
  Reports = 'reports',
  Settings = 'settings',
}

export enum Severity {
  Critical = 'Critical',
  High = 'High',
  Medium = 'Medium',
  Low = 'Low',
}

export enum Language {
  Python = 'Python',
  JavaScript = 'JavaScript',
  TypeScript = 'TypeScript',
}

export enum RemediationStatus {
  Open = 'Open',
  InProgress = 'In Progress',
  Patched = 'Patched',
  AcceptedRisk = 'Accepted Risk',
}

export type SemgrepProfile =
  | 'OWASP Top 10'
  | 'Strict Security Audit'
  | 'Fast Baseline';

export interface SeverityCounts {
  critical: number;
  high: number;
  medium: number;
  low: number;
}

export interface ScanRecord {
  id: string;
  projectName: string;
  archiveName: string;
  language: Language;
  startedAt: string;
  durationSeconds: number;
  totalFiles: number;
  linesScanned: number;
  securityScore: number;
  counts: SeverityCounts;
  semgrepProfile: SemgrepProfile;
  isSamplePreview: true;
}

export interface VulnerabilityFinding {
  id: string;
  scanId: string;
  projectName: string;
  title: string;
  severity: Severity;
  language: Language;
  filePath: string;
  lineStart: number;
  lineEnd: number;
  cweId: string;
  cweName: string;
  owaspCategory: string;
  semgrepRuleId: string;
  description: string;
  vulnerableCode: string;
  secureCode: string;
  aiImpactSummary: string;
  aiRemediationSteps: string[];
  remediationChecklist: string[];
  remediationStatus: RemediationStatus;
  detectedAt: string;
  isSamplePreview: boolean;
}

export interface BackendSettings {
  apiBaseUrl: string;
  semgrepRuleset: SemgrepProfile;
  groqModel: 'openai/gpt-oss-120b';
  autoExplainCritical: boolean;
  failPipelineOnCritical: boolean;
  workspaceName: string;
  securityLeadEmail: string;
  backendConnected: boolean;
  lastCheckedAt: string | null;
  lastCheckMessage: string;
}
