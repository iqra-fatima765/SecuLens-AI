
import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';

import {
  DEFAULT_BACKEND_SETTINGS,
  SAMPLE_FINDINGS,
  SAMPLE_SCANS,
} from './data/sampleSecurityData';

import { AiAnalystPage } from './pages/AiAnalystPage';
import { DashboardPage } from './pages/DashboardPage';
import { FindingsPage } from './pages/FindingsPage';
import { NewScanPage, type ScanApiResponse } from './pages/NewScanPage';
import { RemediationCenterPage } from './pages/RemediationCenterPage';
import { ScanHistoryPage } from './pages/ScanHistoryPage';
import { SecurityReportsPage } from './pages/SecurityReportsPage';
import { SettingsPage } from './pages/SettingsPage';

import {
  BackendSettings,
  PageId,
  RemediationStatus,
  Severity,
  VulnerabilityFinding,
  Language,
} from './types/security';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(PageId.Dashboard);

  const [settings, setSettings] = useState<BackendSettings>(() => {
    try {
      const saved = localStorage.getItem('seculens-settings');
      return saved
        ? { ...DEFAULT_BACKEND_SETTINGS, ...JSON.parse(saved) }
        : DEFAULT_BACKEND_SETTINGS;
    } catch {
      return DEFAULT_BACKEND_SETTINGS;
    }
  });

  const [findings, setFindings] = useState<VulnerabilityFinding[]>(() => {
    try {
      const saved = localStorage.getItem('seculens-findings');
      return saved ? JSON.parse(saved) : SAMPLE_FINDINGS;
    } catch {
      return SAMPLE_FINDINGS;
    }
  });

  const [selectedSeverity, setSelectedSeverity] =
    useState<Severity | 'All'>('All');

  const [selectedFindingId, setSelectedFindingId] = useState(
    SAMPLE_FINDINGS[0]?.id || ''
  );

  const [selectedReportScanId, setSelectedReportScanId] = useState('');

  // Persist settings
  useEffect(() => {
    localStorage.setItem('seculens-settings', JSON.stringify(settings));
  }, [settings]);

  // Persist findings
  useEffect(() => {
    localStorage.setItem('seculens-findings', JSON.stringify(findings));
  }, [findings]);

  // Convert actual Semgrep results into application findings
  const handleScanComplete = (
    result: ScanApiResponse,
    language: Language
  ) => {
    const scanId = `scan-${Date.now()}`;

    const newFindings: VulnerabilityFinding[] = result.findings.map(
      (item, index) => {
        const rawSeverity = String(item.severity).toUpperCase();

        let severity: Severity;

        if (rawSeverity === 'CRITICAL') {
          severity = Severity.Critical;
        } else if (rawSeverity === 'HIGH' || rawSeverity === 'ERROR') {
          severity = Severity.High;
        } else if (rawSeverity === 'MEDIUM' || rawSeverity === 'WARNING') {
          severity = Severity.Medium;
        } else {
          severity = Severity.Low;
        }

        const cwe = Array.isArray(item.cwe)
          ? item.cwe.join(', ')
          : item.cwe || 'Not specified';

        const owasp = Array.isArray(item.owasp)
          ? item.owasp.join(', ')
          : item.owasp || 'Not classified';

        return {
          id: `${scanId}-${index}`,
          scanId,
          projectName: result.filename,
          title: item.rule_id,
          severity,
          language,
          filePath: item.file,
          lineStart: item.line || 0,
          lineEnd: item.end_line || item.line || 0,
          cweId: cwe,
          cweName: cwe,
          owaspCategory: owasp,
          semgrepRuleId: item.rule_id,
          description: item.message,
          vulnerableCode: '',
          secureCode: '',
          aiImpactSummary: 'AI analysis pending.',
          aiRemediationSteps: [],
          remediationChecklist: [],
          remediationStatus: RemediationStatus.Open,
          detectedAt: new Date().toISOString(),
          isSamplePreview: false,
        };
      }
    );

    setFindings(newFindings);
    setSelectedFindingId(newFindings[0]?.id || '');
    setSelectedSeverity('All');
    setActivePage(PageId.Findings);
  };

  // Update remediation status
  const handleUpdateStatus = (
    findingId: string,
    status: RemediationStatus
  ) => {
    setFindings((previous) =>
      previous.map((finding) =>
        finding.id === findingId
          ? { ...finding, remediationStatus: status }
          : finding
      )
    );
  };

  // Open selected finding in AI Analyst
  const handleOpenInAiAnalyst = (findingId: string) => {
    setSelectedFindingId(findingId);
    setActivePage(PageId.AiAnalyst);
  };

  // Open selected finding in Remediation
  const handleOpenInRemediation = (findingId: string) => {
    setSelectedFindingId(findingId);
    setActivePage(PageId.Remediation);
  };

  // Open findings from dashboard
  const handleSelectFinding = (findingId: string) => {
    setSelectedFindingId(findingId);
    setActivePage(PageId.Findings);
  };

  // Open report for a scan
  const handleInspectScanReport = (scanId: string) => {
    setSelectedReportScanId(scanId);
    setActivePage(PageId.Reports);
  };

  // Reset demo workspace
  const handleResetWorkspace = () => {
    setFindings(SAMPLE_FINDINGS);
    setSelectedFindingId(SAMPLE_FINDINGS[0]?.id || '');
    setSelectedSeverity('All');
  };

  const openFindingsCount = findings.filter(
    (finding) =>
      finding.remediationStatus === RemediationStatus.Open
  ).length;

  return (
    <Layout
      activePage={activePage}
      onNavigate={setActivePage}
      openFindingsCount={openFindingsCount}
      backendConnected={settings.backendConnected}
      workspaceName={settings.workspaceName}
      securityLeadEmail={settings.securityLeadEmail}
    >
      {activePage === PageId.Dashboard && (
        <DashboardPage
          scans={SAMPLE_SCANS}
          findings={findings}
          backendConnected={settings.backendConnected}
          onNavigate={setActivePage}
          onSelectFinding={handleSelectFinding}
          onFilterBySeverity={(severity) => {
            setSelectedSeverity(severity);
            setActivePage(PageId.Findings);
          }}
        />
      )}

      {activePage === PageId.NewScan && (
        <NewScanPage
          settings={settings}
          onNavigate={setActivePage}
          onScanComplete={handleScanComplete}
        />
      )}

      {activePage === PageId.Findings && (
        <FindingsPage
          findings={findings}
          selectedSeverity={selectedSeverity}
          onChangeSeverity={setSelectedSeverity}
          selectedFindingId={selectedFindingId}
          onSelectFinding={setSelectedFindingId}
          backendConnected={settings.backendConnected}
          onNavigate={setActivePage}
          onOpenInAiAnalyst={handleOpenInAiAnalyst}
          onOpenInRemediation={handleOpenInRemediation}
        />
      )}

      {activePage === PageId.AiAnalyst && (
        <AiAnalystPage
          findings={findings}
          selectedFindingId={selectedFindingId}
          onSelectFinding={setSelectedFindingId}
          settings={settings}
          onNavigate={setActivePage}
        />
      )}

      {activePage === PageId.Remediation && (
        <RemediationCenterPage
          findings={findings}
          selectedFindingId={selectedFindingId}
          onSelectFinding={setSelectedFindingId}
          onUpdateStatus={handleUpdateStatus}
          backendConnected={settings.backendConnected}
          onNavigate={setActivePage}
        />
      )}

      {activePage === PageId.History && (
        <ScanHistoryPage
          scans={SAMPLE_SCANS}
          backendConnected={settings.backendConnected}
          onNavigate={setActivePage}
          onInspectScanReport={handleInspectScanReport}
        />
      )}

      {activePage === PageId.Reports && (
        <SecurityReportsPage
          scans={SAMPLE_SCANS}
          findings={findings}
          selectedScanId={selectedReportScanId}
          onSelectScanId={setSelectedReportScanId}
          backendConnected={settings.backendConnected}
          onNavigate={setActivePage}
        />
      )}

      {activePage === PageId.Settings && (
        <SettingsPage
          settings={settings}
          onUpdateSettings={setSettings}
          onResetWorkspace={handleResetWorkspace}
        />
      )}
    </Layout>
  );
}
