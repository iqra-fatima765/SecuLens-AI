import {
  BackendSettings,
  Language,
  RemediationStatus,
  ScanRecord,
  Severity,
  VulnerabilityFinding,
} from '../types/security';

export const DEFAULT_BACKEND_SETTINGS: BackendSettings = {
  apiBaseUrl: 'http://localhost:8000',
  semgrepRuleset: 'OWASP Top 10',
  groqModel: 'openai/gpt-oss-120b',
  autoExplainCritical: true,
  failPipelineOnCritical: true,
  workspaceName: 'Core Platform Security',
  securityLeadEmail: 'appsec-team@example.com',
  backendConnected: false,
  lastCheckedAt: null,
  lastCheckMessage: 'FastAPI backend not connected. Dashboard currently displays sample preview data.',
};

export const SAMPLE_SCANS: ScanRecord[] = [
  {
    id: 'SCAN-SAMPLE-001',
    projectName: 'checkout-service-api',
    archiveName: 'checkout-service-api-main.zip',
    language: Language.Python,
    startedAt: '2026-11-26 07:45 UTC',
    durationSeconds: 38,
    totalFiles: 142,
    linesScanned: 18420,
    securityScore: 68,
    counts: { critical: 2, high: 3, medium: 2, low: 1 },
    semgrepProfile: 'Strict Security Audit',
    isSamplePreview: true,
  },
  {
    id: 'SCAN-SAMPLE-002',
    projectName: 'customer-portal-web',
    archiveName: 'customer-portal-v2.4.zip',
    language: Language.TypeScript,
    startedAt: '2026-11-25 19:12 UTC',
    durationSeconds: 29,
    totalFiles: 214,
    linesScanned: 24910,
    securityScore: 76,
    counts: { critical: 1, high: 2, medium: 3, low: 2 },
    semgrepProfile: 'OWASP Top 10',
    isSamplePreview: true,
  },
  {
    id: 'SCAN-SAMPLE-003',
    projectName: 'webhook-dispatcher',
    archiveName: 'webhook-dispatcher-src.zip',
    language: Language.JavaScript,
    startedAt: '2026-11-24 14:30 UTC',
    durationSeconds: 19,
    totalFiles: 64,
    linesScanned: 7850,
    securityScore: 64,
    counts: { critical: 1, high: 2, medium: 1, low: 1 },
    semgrepProfile: 'OWASP Top 10',
    isSamplePreview: true,
  },
  {
    id: 'SCAN-SAMPLE-004',
    projectName: 'auth-token-broker',
    archiveName: 'auth-token-broker-rc3.zip',
    language: Language.Python,
    startedAt: '2026-11-23 11:05 UTC',
    durationSeconds: 24,
    totalFiles: 88,
    linesScanned: 11240,
    securityScore: 81,
    counts: { critical: 1, high: 1, medium: 2, low: 1 },
    semgrepProfile: 'Strict Security Audit',
    isSamplePreview: true,
  },
  {
    id: 'SCAN-SAMPLE-005',
    projectName: 'admin-analytics-bff',
    archiveName: 'admin-analytics-bff.zip',
    language: Language.TypeScript,
    startedAt: '2026-11-21 16:48 UTC',
    durationSeconds: 31,
    totalFiles: 129,
    linesScanned: 15600,
    securityScore: 86,
    counts: { critical: 0, high: 1, medium: 2, low: 3 },
    semgrepProfile: 'Fast Baseline',
    isSamplePreview: true,
  },
  {
    id: 'SCAN-SAMPLE-006',
    projectName: 'media-ingest-worker',
    archiveName: 'media-ingest-worker.zip',
    language: Language.Python,
    startedAt: '2026-11-19 09:20 UTC',
    durationSeconds: 22,
    totalFiles: 53,
    linesScanned: 6410,
    securityScore: 79,
    counts: { critical: 0, high: 2, medium: 1, low: 2 },
    semgrepProfile: 'OWASP Top 10',
    isSamplePreview: true,
  },
];

export const SAMPLE_FINDINGS: VulnerabilityFinding[] = [
  {
    id: 'FIND-101',
    scanId: 'SCAN-SAMPLE-001',
    projectName: 'checkout-service-api',
    title: 'Parameterized SQL Bypass via Formatted Query String',
    severity: Severity.Critical,
    language: Language.Python,
    filePath: 'app/repositories/order_repo.py',
    lineStart: 42,
    lineEnd: 48,
    cweId: 'CWE-89',
    cweName: 'Improper Neutralization of Special Elements used in an SQL Command',
    owaspCategory: 'A03:2021 Injection',
    semgrepRuleId: 'python.lang.security.audit.formatted-sql-query',
    description:
      'User-supplied search parameter `customer_ref` is interpolated directly into an f-string SQL query before passing it to `cursor.execute()`. Attackers can inject arbitrary SQL clauses to read or tamper with database records.',
    vulnerableCode: `def find_orders_by_reference(cursor, customer_ref: str):
    # Vulnerable: direct string interpolation into SQL command
    query = f"SELECT id, total_cents, status FROM orders WHERE customer_ref = '{customer_ref}' LIMIT 50"
    cursor.execute(query)
    return cursor.fetchall()`,
    secureCode: `def find_orders_by_reference(cursor, customer_ref: str):
    # Secure: bound parameterized query prevents SQL injection
    query = """
        SELECT id, total_cents, status
        FROM orders
        WHERE customer_ref = %s
        LIMIT 50
    """
    cursor.execute(query, (customer_ref,))
    return cursor.fetchall()`,
    aiImpactSummary:
      'Because `customer_ref` originates from an HTTP query parameter without strict validation or bind parameters, an unauthenticated or low-privilege caller can break out of the string literal using single quotes (`\' OR 1=1 --`). In PostgreSQL or MySQL deployments, this enables full extraction of the `orders` table, adjacent schemas, and potentially stored payment tokens.',
    aiRemediationSteps: [
      'Replace the Python f-string query with a database-driver bind parameter placeholder (`%s` for psycopg/MySQLdb or `?` for sqlite3).',
      'Pass `(customer_ref,)` as the second argument tuple to `cursor.execute()` so the driver separates SQL syntax from data.',
      'Add a Pydantic input constraint restricting `customer_ref` to an expected alphanumeric pattern.',
    ],
    remediationChecklist: [
      'Convert f-string SQL statement to bound parameter tuple',
      'Verify no sibling queries in order_repo.py use string concatenation',
      'Add unit test asserting SQL metacharacters are treated as literal text',
    ],
    remediationStatus: RemediationStatus.Open,
    detectedAt: '2026-11-26 07:45 UTC',
    isSamplePreview: true,
  },
  {
    id: 'FIND-102',
    scanId: 'SCAN-SAMPLE-001',
    projectName: 'checkout-service-api',
    title: 'OS Command Injection in Invoice PDF Export Subprocess',
    severity: Severity.Critical,
    language: Language.Python,
    filePath: 'app/services/invoice_exporter.py',
    lineStart: 87,
    lineEnd: 94,
    cweId: 'CWE-78',
    cweName: 'Improper Neutralization of Special Elements used in an OS Command',
    owaspCategory: 'A03:2021 Injection',
    semgrepRuleId: 'python.lang.security.audit.subprocess-shell-true',
    description:
      'Invoice filename derived from user metadata is passed into `subprocess.run()` with `shell=True`. Shell metacharacters such as `;`, `&&`, or `$()` allow arbitrary command execution on the container host.',
    vulnerableCode: `import subprocess

def render_invoice_pdf(invoice_id: str, output_name: str):
    cmd = f"wkhtmltopdf /tmp/{invoice_id}.html /exports/{output_name}.pdf"
    subprocess.run(cmd, shell=True, check=True)`,
    secureCode: `import re
import subprocess
from pathlib import Path

SAFE_NAME_RE = re.compile(r"^[A-Za-z0-9_-]{1,64}$")

def render_invoice_pdf(invoice_id: str, output_name: str):
    if not SAFE_NAME_RE.match(invoice_id) or not SAFE_NAME_RE.match(output_name):
        raise ValueError("Invalid invoice identifier")
    html_path = Path("/tmp") / f"{invoice_id}.html"
    pdf_path = Path("/exports") / f"{output_name}.pdf"
    subprocess.run(["wkhtmltopdf", str(html_path), str(pdf_path)], shell=False, check=True)`,
    aiImpactSummary:
      'Invoking `/bin/sh` via `shell=True` with untrusted filename inputs allows Remote Code Execution (RCE) under the FastAPI worker service account. An attacker can exfiltrate environment variables including cloud IAM credentials and database connection strings.',
    aiRemediationSteps: [
      'Pass an explicit argument list to `subprocess.run([...], shell=False)` so the OS executes the binary directly without shell interpretation.',
      'Validate `invoice_id` and `output_name` against a strict allowlist regex before constructing file paths.',
      'Resolve target paths using `pathlib.Path.resolve()` and confirm they remain inside `/exports`.',
    ],
    remediationChecklist: [
      'Remove shell=True and convert command string to argument list',
      'Enforce strict allowlist validation on invoice_id and output_name',
      'Re-run Semgrep audit rule python.lang.security.audit.subprocess-shell-true',
    ],
    remediationStatus: RemediationStatus.InProgress,
    detectedAt: '2026-11-26 07:45 UTC',
    isSamplePreview: true,
  },
  {
    id: 'FIND-103',
    scanId: 'SCAN-SAMPLE-002',
    projectName: 'customer-portal-web',
    title: 'Unsanitized HTML Injection via dangerouslySetInnerHTML',
    severity: Severity.Critical,
    language: Language.TypeScript,
    filePath: 'src/components/SupportTicketThread.tsx',
    lineStart: 61,
    lineEnd: 69,
    cweId: 'CWE-79',
    cweName: 'Improper Neutralization of Input During Web Page Generation (XSS)',
    owaspCategory: 'A03:2021 Injection',
    semgrepRuleId: 'typescript.react.security.audit.react-dangerouslysetinnerhtml',
    description:
      'Customer-submitted ticket notes (`message.renderedHtml`) are rendered directly using `dangerouslySetInnerHTML` without DOMPurify sanitization, exposing support agents to Stored Cross-Site Scripting.',
    vulnerableCode: `export function TicketMessage({ message }: { message: { renderedHtml: string } }) {
  return (
    <div
      className="prose prose-invert text-sm"
      dangerouslySetInnerHTML={{ __html: message.renderedHtml }}
    />
  );
}`,
    secureCode: `import DOMPurify from 'dompurify';

export function TicketMessage({ message }: { message: { renderedHtml: string } }) {
  const sanitizedHtml = DOMPurify.sanitize(message.renderedHtml, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p', 'br', 'code', 'pre'],
    ALLOWED_ATTR: [],
  });

  return (
    <div
      className="prose prose-invert text-sm"
      dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
    />
  );
}`,
    aiImpactSummary:
      'Stored XSS inside an internal support portal executes JavaScript in the authenticated browser session of support staff or administrators. Attackers can hijack admin cookies/tokens, perform unauthorized account resets, or pivot to internal admin APIs.',
    aiRemediationSteps: [
      'Sanitize `message.renderedHtml` with `DOMPurify.sanitize()` using a restrictive tag and attribute allowlist prior to rendering.',
      'Prefer rendering plain text or a safe Markdown AST renderer without raw HTML passthrough.',
      'Enforce a Content-Security-Policy (`script-src \'self\'`) header to block inline script execution as defense-in-depth.',
    ],
    remediationChecklist: [
      'Install and apply DOMPurify sanitization wrapper',
      'Restrict ALLOWED_TAGS and strip event handler attributes',
      'Verify CSP headers in reverse proxy configuration',
    ],
    remediationStatus: RemediationStatus.Open,
    detectedAt: '2026-11-25 19:12 UTC',
    isSamplePreview: true,
  },
  {
    id: 'FIND-104',
    scanId: 'SCAN-SAMPLE-003',
    projectName: 'webhook-dispatcher',
    title: 'Server-Side Request Forgery (SSRF) on Custom Webhook Targets',
    severity: Severity.Critical,
    language: Language.JavaScript,
    filePath: 'src/workers/deliverWebhook.js',
    lineStart: 28,
    lineEnd: 39,
    cweId: 'CWE-918',
    cweName: 'Server-Side Request Forgery (SSRF)',
    owaspCategory: 'A10:2021 Server-Side Request Forgery',
    semgrepRuleId: 'javascript.node.security.audit.ssrf-fetch-url',
    description:
      'Outbound `fetch(subscription.targetUrl)` accepts arbitrary user-configured URLs without blocking loopback, private RFC1918 IP ranges, or cloud metadata endpoints (`169.254.169.254`).',
    vulnerableCode: `async function dispatchEvent(subscription, payload) {
  const response = await fetch(subscription.targetUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return response.status;
}`,
    secureCode: `import dns from 'node:dns/promises';
import net from 'node:net';

function isPrivateIp(ip) {
  if (!net.isIP(ip)) return true;
  return (
    ip.startsWith('10.') ||
    ip.startsWith('127.') ||
    ip.startsWith('169.254.') ||
    ip.startsWith('192.168.') ||
    /^172\\.(1[6-9]|2\\d|3[0-1])\\./.test(ip) ||
    ip === '::1' ||
    ip.startsWith('fe80:') ||
    ip.startsWith('fc') ||
    ip.startsWith('fd')
  );
}

async function dispatchEvent(subscription, payload) {
  const parsed = new URL(subscription.targetUrl);
  if (parsed.protocol !== 'https:') throw new Error('Only HTTPS webhook targets allowed');
  const { address } = await dns.lookup(parsed.hostname);
  if (isPrivateIp(address)) throw new Error('Blocked private or metadata IP target');

  const response = await fetch(parsed.toString(), {
    method: 'POST',
    redirect: 'error',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return response.status;
}`,
    aiImpactSummary:
      'In cloud-hosted environments, an attacker registering `http://169.254.169.254/latest/meta-data/` or internal Kubernetes service DNS names as a webhook destination can probe internal networks and inspect response timing or error messages.',
    aiRemediationSteps: [
      'Enforce `https:` protocol only and disable automatic HTTP redirects (`redirect: "error"`).',
      'Resolve DNS prior to connection and reject loopback, link-local (`169.254.0.0/16`), and private IPv4/IPv6 ranges.',
      'Route outbound webhook traffic through an isolated egress proxy with no access to internal VPC subnets.',
    ],
    remediationChecklist: [
      'Enforce HTTPS-only URL validation',
      'Add DNS resolution check blocking RFC1918 and link-local ranges',
      'Disable redirects on outbound webhook fetch calls',
    ],
    remediationStatus: RemediationStatus.Open,
    detectedAt: '2026-11-24 14:30 UTC',
    isSamplePreview: true,
  },
  {
    id: 'FIND-105',
    scanId: 'SCAN-SAMPLE-004',
    projectName: 'auth-token-broker',
    title: 'Hardcoded JWT Signing Secret Fallback in Token Verifier',
    severity: Severity.Critical,
    language: Language.Python,
    filePath: 'broker/security/jwt_utils.py',
    lineStart: 14,
    lineEnd: 21,
    cweId: 'CWE-798',
    cweName: 'Use of Hard-coded Credentials',
    owaspCategory: 'A07:2021 Identification and Authentication Failures',
    semgrepRuleId: 'python.jwt.security.hardcoded-jwt-secret',
    description:
      'JWT verification falls back to a static hardcoded secret literal (`"dev-fallback-secret-do-not-use"`) if `JWT_SIGNING_KEY` is missing from environment variables.',
    vulnerableCode: `import os
import jwt

JWT_SECRET = os.getenv("JWT_SIGNING_KEY", "dev-fallback-secret-do-not-use")

def verify_access_token(token: str) -> dict:
    return jwt.decode(token, JWT_SECRET, algorithms=["HS256"])`,
    secureCode: `import os
import jwt

JWT_SECRET = os.environ.get("JWT_SIGNING_KEY")
if not JWT_SECRET or len(JWT_SECRET) < 32:
    raise RuntimeError("JWT_SIGNING_KEY must be configured with at least 32 characters")

def verify_access_token(token: str) -> dict:
    return jwt.decode(
        token,
        JWT_SECRET,
        algorithms=["HS256"],
        options={"require": ["exp", "sub"]},
    )`,
    aiImpactSummary:
      'If any deployment environment starts without `JWT_SIGNING_KEY` set—or if an attacker reads the repository—they can forge arbitrary administrative JWTs signed with the predictable fallback literal.',
    aiRemediationSteps: [
      'Remove the default fallback string so the service fails closed at startup when `JWT_SIGNING_KEY` is unset.',
      'Enforce minimum secret entropy (at least 32 bytes) and require `exp` and `sub` claims during `jwt.decode()`.',
      'Rotate any previously issued signing keys if this code was deployed to staging or production.',
    ],
    remediationChecklist: [
      'Remove hardcoded fallback secret string',
      'Add startup assertion for JWT_SIGNING_KEY length >= 32',
      'Require exp and sub claims in jwt.decode options',
    ],
    remediationStatus: RemediationStatus.Patched,
    detectedAt: '2026-11-23 11:05 UTC',
    isSamplePreview: true,
  },
  {
    id: 'FIND-106',
    scanId: 'SCAN-SAMPLE-001',
    projectName: 'checkout-service-api',
    title: 'Arbitrary Path Traversal in Receipt Download Endpoint',
    severity: Severity.High,
    language: Language.Python,
    filePath: 'app/routes/receipts.py',
    lineStart: 31,
    lineEnd: 38,
    cweId: 'CWE-22',
    cweName: 'Improper Limitation of a Pathname to a Restricted Directory',
    owaspCategory: 'A01:2021 Broken Access Control',
    semgrepRuleId: 'python.fastapi.security.path-traversal-open',
    description:
      'Query parameter `filename` is joined with `os.path.join()` without canonicalization checks, allowing `../` sequences to read arbitrary files from the server filesystem.',
    vulnerableCode: `@router.get("/receipts/download")
def download_receipt(filename: str):
    target_path = os.path.join("/var/data/receipts", filename)
    return FileResponse(target_path)`,
    secureCode: `from pathlib import Path
from fastapi import HTTPException

RECEIPT_ROOT = Path("/var/data/receipts").resolve()

@router.get("/receipts/download")
def download_receipt(filename: str):
    safe_name = Path(filename).name
    target_path = (RECEIPT_ROOT / safe_name).resolve()
    if not target_path.is_relative_to(RECEIPT_ROOT) or not target_path.is_file():
        raise HTTPException(status_code=404, detail="Receipt not found")
    return FileResponse(target_path)`,
    aiImpactSummary:
      'Directory traversal lets an attacker supply `../../../../etc/passwd` or `../../.env` to read local secrets, configuration files, and application source code.',
    aiRemediationSteps: [
      'Strip directory components using `Path(filename).name` and resolve the final path with `.resolve()`.',
      'Verify `target_path.is_relative_to(RECEIPT_ROOT)` before opening or returning the file.',
    ],
    remediationChecklist: [
      'Canonicalize path with Path.resolve()',
      'Verify is_relative_to(RECEIPT_ROOT) containment check',
    ],
    remediationStatus: RemediationStatus.Open,
    detectedAt: '2026-11-26 07:45 UTC',
    isSamplePreview: true,
  },
  {
    id: 'FIND-107',
    scanId: 'SCAN-SAMPLE-002',
    projectName: 'customer-portal-web',
    title: 'Missing Ownership Check on Organization Billing Endpoint (IDOR)',
    severity: Severity.High,
    language: Language.TypeScript,
    filePath: 'src/api/billingController.ts',
    lineStart: 54,
    lineEnd: 63,
    cweId: 'CWE-639',
    cweName: 'Authorization Bypass Through User-Controlled Key',
    owaspCategory: 'A01:2021 Broken Access Control',
    semgrepRuleId: 'typescript.express.security.audit.idor-org-lookup',
    description:
      'Route handler fetches billing statements by `req.params.orgId` without verifying that the authenticated user belongs to that organization.',
    vulnerableCode: `export async function getBillingSummary(req: AuthRequest, res: Response) {
  const { orgId } = req.params;
  const summary = await billingService.getByOrgId(orgId);
  return res.json(summary);
}`,
    secureCode: `export async function getBillingSummary(req: AuthRequest, res: Response) {
  const { orgId } = req.params;
  const hasMembership = await membershipRepo.userBelongsToOrg(req.user.id, orgId);
  if (!hasMembership) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  const summary = await billingService.getByOrgId(orgId);
  return res.json(summary);
}`,
    aiImpactSummary:
      'Any authenticated user can enumerate sequential or predictable `orgId` identifiers to access another tenant’s invoices, payment history, and billing contact details.',
    aiRemediationSteps: [
      'Verify tenant membership (`req.user.id` belongs to `orgId` with billing read scope) before querying billing records.',
      'Return HTTP 403 when authorization fails and add integration tests covering cross-tenant access attempts.',
    ],
    remediationChecklist: [
      'Add tenant membership authorization guard',
      'Add cross-tenant negative integration test',
    ],
    remediationStatus: RemediationStatus.InProgress,
    detectedAt: '2026-11-25 19:12 UTC',
    isSamplePreview: true,
  },
  {
    id: 'FIND-108',
    scanId: 'SCAN-SAMPLE-001',
    projectName: 'checkout-service-api',
    title: 'Use of Weak MD5 Hash for API Key Fingerprinting',
    severity: Severity.Medium,
    language: Language.Python,
    filePath: 'app/auth/api_keys.py',
    lineStart: 19,
    lineEnd: 24,
    cweId: 'CWE-327',
    cweName: 'Use of a Broken or Risky Cryptographic Algorithm',
    owaspCategory: 'A02:2021 Cryptographic Failures',
    semgrepRuleId: 'python.lang.security.insecure-hash-algorithms-md5',
    description:
      'API tokens are hashed using `hashlib.md5()` without a salt or key-stretching function, making leaked digests trivial to crack via GPU rainbow tables.',
    vulnerableCode: `import hashlib

def fingerprint_api_key(raw_key: str) -> str:
    return hashlib.md5(raw_key.encode("utf-8")).hexdigest()`,
    secureCode: `import hashlib
import hmac
import os

HMAC_PEPPER = os.environ["API_KEY_HMAC_PEPPER"].encode("utf-8")

def fingerprint_api_key(raw_key: str) -> str:
    return hmac.new(HMAC_PEPPER, raw_key.encode("utf-8"), hashlib.sha256).hexdigest()`,
    aiImpactSummary:
      'MD5 is cryptographically broken for collision resistance and far too fast for secret digests. Using HMAC-SHA256 with a server-side pepper protects stored key digests even if the database is read.',
    aiRemediationSteps: [
      'Migrate key fingerprinting to `hmac.new(pepper, raw_key, hashlib.sha256)` using a secret server-side pepper.',
      'Compare digests with `hmac.compare_digest()` to avoid timing side-channels.',
    ],
    remediationChecklist: [
      'Replace hashlib.md5 with HMAC-SHA256',
      'Configure API_KEY_HMAC_PEPPER in secrets manager',
    ],
    remediationStatus: RemediationStatus.Open,
    detectedAt: '2026-11-26 07:45 UTC',
    isSamplePreview: true,
  },
  {
    id: 'FIND-109',
    scanId: 'SCAN-SAMPLE-003',
    projectName: 'webhook-dispatcher',
    title: 'Prototype Pollution via Unchecked Deep Merge of Webhook Headers',
    severity: Severity.Medium,
    language: Language.JavaScript,
    filePath: 'src/utils/mergeHeaders.js',
    lineStart: 11,
    lineEnd: 22,
    cweId: 'CWE-1321',
    cweName: 'Improperly Controlled Modification of Object Prototype Attributes',
    owaspCategory: 'A08:2021 Software and Data Integrity Failures',
    semgrepRuleId: 'javascript.lang.security.audit.prototype-pollution-loop',
    description:
      'Recursive object merge copies `__proto__` and `constructor` keys from incoming JSON webhook templates into target header objects.',
    vulnerableCode: `function mergeConfig(target, source) {
  for (const key of Object.keys(source)) {
    if (typeof source[key] === 'object' && source[key] !== null) {
      target[key] = mergeConfig(target[key] || {}, source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}`,
    secureCode: `const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function mergeConfig(target, source) {
  for (const key of Object.keys(source)) {
    if (FORBIDDEN_KEYS.has(key)) continue;
    const val = source[key];
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      const base = Object.prototype.hasOwnProperty.call(target, key) ? target[key] : {};
      target[key] = mergeConfig(base, val);
    } else {
      target[key] = val;
    }
  }
  return target;
}`,
    aiImpactSummary:
      'Prototype pollution can alter default properties on `Object.prototype` across the Node.js worker process, potentially bypassing security checks or causing denial of service.',
    aiRemediationSteps: [
      'Skip `__proto__`, `constructor`, and `prototype` keys explicitly during object traversal.',
      'Use `Object.prototype.hasOwnProperty.call()` or `Map` / `Object.create(null)` for untrusted key dictionaries.',
    ],
    remediationChecklist: [
      'Block __proto__, constructor, and prototype keys',
      'Add regression test with JSON payload containing __proto__',
    ],
    remediationStatus: RemediationStatus.Open,
    detectedAt: '2026-11-24 14:30 UTC',
    isSamplePreview: true,
  },
  {
    id: 'FIND-110',
    scanId: 'SCAN-SAMPLE-005',
    projectName: 'admin-analytics-bff',
    title: 'Verbose Stack Trace Returned in Production Error Handler',
    severity: Severity.Low,
    language: Language.TypeScript,
    filePath: 'src/middleware/errorHandler.ts',
    lineStart: 9,
    lineEnd: 17,
    cweId: 'CWE-209',
    cweName: 'Generation of Error Message Containing Sensitive Information',
    owaspCategory: 'A05:2021 Security Misconfiguration',
    semgrepRuleId: 'typescript.express.security.audit.express-stack-trace',
    description:
      'Unhandled Express middleware error serializes `err.stack` directly into the HTTP 500 JSON payload regardless of `NODE_ENV`.',
    vulnerableCode: `export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  res.status(500).json({
    message: err.message,
    stack: err.stack,
  });
}`,
    secureCode: `export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction) {
  const correlationId = req.headers['x-request-id'] || crypto.randomUUID();
  console.error({ correlationId, err });
  res.status(500).json({
    message: 'Internal server error',
    correlationId,
  });
}`,
    aiImpactSummary:
      'Exposing full stack traces leaks internal file paths, dependency versions, and database query structure to external attackers during reconnaissance.',
    aiRemediationSteps: [
      'Log full error details server-side with a correlation ID and return only a generic error message plus the correlation ID to clients.',
    ],
    remediationChecklist: [
      'Remove err.stack from HTTP JSON response',
      'Attach correlationId for server-side log lookup',
    ],
    remediationStatus: RemediationStatus.Patched,
    detectedAt: '2026-11-21 16:48 UTC',
    isSamplePreview: true,
  },
];
