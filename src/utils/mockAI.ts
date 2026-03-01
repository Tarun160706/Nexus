// Mock AI utility functions for Cyber Threat Analyzer and AI Reply Generator

export interface ThreatAnalysis {
    severity: 'Critical' | 'High' | 'Medium' | 'Low' | 'Info';
    vulnerabilities: Vulnerability[];
    overallRisk: number;
    recommendations: string[];
    analysisTime: number;
}

export interface Vulnerability {
    id: string;
    type: string;
    severity: 'Critical' | 'High' | 'Medium' | 'Low' | 'Info';
    line?: string;
    description: string;
    cvss?: number;
    cwe?: string;
}

const VULNERABILITY_PATTERNS = [
    { pattern: /eval\s*\(/g, type: 'Code Injection', severity: 'Critical' as const, description: 'Dynamic code execution via eval() can lead to Remote Code Execution (RCE). Untrusted input should never be passed to eval().', cvss: 9.8, cwe: 'CWE-94' },
    { pattern: /exec\s*\(/g, type: 'Command Injection', severity: 'Critical' as const, description: 'OS command execution detected. Unvalidated user input can lead to arbitrary command execution.', cvss: 9.8, cwe: 'CWE-78' },
    { pattern: /SELECT.*WHERE.*=\s*['"]?\s*\+/gi, type: 'SQL Injection', severity: 'Critical' as const, description: 'SQL query construction with string concatenation detected. This is a classic SQL injection vector.', cvss: 9.1, cwe: 'CWE-89' },
    { pattern: /password\s*=\s*['"][^'"]{3,}/gi, type: 'Hardcoded Credentials', severity: 'High' as const, description: 'Hardcoded password or secret detected in source code. Credentials should be stored in environment variables or secret managers.', cvss: 7.5, cwe: 'CWE-798' },
    { pattern: /innerHTML\s*=/g, type: 'XSS Vulnerability', severity: 'High' as const, description: 'Direct innerHTML assignment can lead to Cross-Site Scripting (XSS). Use textContent or sanitize HTML before insertion.', cvss: 7.2, cwe: 'CWE-79' },
    { pattern: /http:\/\//g, type: 'Insecure Protocol', severity: 'Medium' as const, description: 'Unencrypted HTTP protocol detected. Use HTTPS to protect data in transit.', cvss: 5.3, cwe: 'CWE-319' },
    { pattern: /md5\s*\(/gi, type: 'Weak Cryptography', severity: 'Medium' as const, description: 'MD5 hashing algorithm is cryptographically broken. Use SHA-256 or bcrypt for passwords.', cvss: 5.1, cwe: 'CWE-327' },
    { pattern: /console\.log.*password|console\.log.*secret|console\.log.*token/gi, type: 'Sensitive Data Exposure', severity: 'Medium' as const, description: 'Sensitive data logged to console. This can expose credentials in log files and monitoring systems.', cvss: 4.7, cwe: 'CWE-532' },
    { pattern: /disable.*ssl|verify\s*=\s*false|ssl_verify\s*=\s*false/gi, type: 'SSL Verification Disabled', severity: 'High' as const, description: 'SSL/TLS certificate verification disabled. This makes the application vulnerable to Man-in-the-Middle attacks.', cvss: 7.4, cwe: 'CWE-295' },
    { pattern: /random\s*\(\)|Math\.random/g, type: 'Weak Randomness', severity: 'Low' as const, description: 'Non-cryptographic random number generator detected. Use crypto.getRandomValues() for security-sensitive operations.', cvss: 3.7, cwe: 'CWE-338' },
];

export async function analyzeThreat(code: string): Promise<ThreatAnalysis> {
    const startTime = Date.now();
    await new Promise(r => setTimeout(r, 2000 + Math.random() * 1500));

    const vulnerabilities: Vulnerability[] = [];

    VULNERABILITY_PATTERNS.forEach((vp, idx) => {
        const matches = code.match(vp.pattern);
        if (matches) {
            vulnerabilities.push({
                id: `VULN-${String(idx + 1).padStart(3, '0')}`,
                type: vp.type,
                severity: vp.severity,
                description: vp.description,
                cvss: vp.cvss,
                cwe: vp.cwe,
            });
        }
    });

    // If no patterns matched, add generic analysis
    if (vulnerabilities.length === 0) {
        if (code.length > 50) {
            vulnerabilities.push({
                id: 'VULN-101',
                type: 'Missing Input Validation',
                severity: 'Medium',
                description: 'No explicit input validation patterns detected. Ensure all external inputs are validated and sanitized before use.',
                cvss: 5.0,
                cwe: 'CWE-20',
            });
        } else {
            vulnerabilities.push({
                id: 'VULN-001',
                type: 'Analysis Complete',
                severity: 'Info',
                description: 'No obvious vulnerability patterns detected in the provided snippet. Manual review recommended for logic flaws.',
                cvss: 0,
            });
        }
    }

    const severityWeights: Record<string, number> = { Critical: 10, High: 7, Medium: 4, Low: 2, Info: 0 };
    const maxSeverity = vulnerabilities.reduce((max, v) => {
        const w = severityWeights[v.severity] ?? 0;
        return w > (severityWeights[max] ?? 0) ? v.severity : max;
    }, 'Info' as ThreatAnalysis['severity']);

    const overallRisk = Math.min(100, vulnerabilities.reduce((sum, v) => sum + (severityWeights[v.severity] ?? 0) * 10, 0));

    const recommendations = [
        'Review all instances of dynamic code execution and ensure input is strictly validated.',
        'Implement parameterized queries for all database interactions.',
        'Store secrets in environment variables or a secrets manager (e.g., HashiCorp Vault).',
        'Enable HTTPS and enforce strict transport security headers.',
        'Use Content Security Policy (CSP) to mitigate XSS risks.',
        'Replace weak cryptographic algorithms with industry-standard alternatives.',
        'Implement comprehensive input validation and output encoding.',
        'Enable static analysis in your CI/CD pipeline (e.g., Semgrep, CodeQL).',
    ].slice(0, Math.min(5, 2 + vulnerabilities.length));

    return {
        severity: maxSeverity,
        vulnerabilities,
        overallRisk,
        recommendations,
        analysisTime: Date.now() - startTime,
    };
}

const AI_REPLY_TEMPLATES: Record<string, string[]> = {
    AI: [
        'Great insight! From an AI security perspective, this aligns with recent research on adversarial robustness. One mitigation that\'s showing promise is ensemble verification — running inputs through multiple models and flagging disagreements.',
        'This is a significant finding. The AI security community needs more awareness around these attack vectors. Have you considered publishing this as a CVE or writing a blog post? The community would benefit greatly.',
    ],
    Cyber: [
        'This is a textbook example of a defense-in-depth failure. The key takeaway is that perimeter security alone isn\'t enough — you need behavioral monitoring and anomaly detection at every layer.',
        'Excellent writeup! One additional mitigation worth considering is implementing a SOAR (Security Orchestration, Automation and Response) platform to automate incident response for these types of attack patterns.',
    ],
    CTF: [
        'Nice solve! That attack chain is particularly creative. For similar challenges, I\'d recommend studying SSRF filter bypass techniques and GraphQL introspection exploitation — they often appear together in CTF environments.',
        'Great job on the CTF! The technique you used is similar to what\'s described in PortSwigger\'s Web Security Academy. If you want more practice, try the HackTheBox Pro Labs — they simulate similar enterprise environments.',
    ],
    Blockchain: [
        'Smart contract vulnerabilities are notoriously hard to patch post-deployment. The pattern you described is a variant of the reentrancy vulnerability — the same class that caused the famous DAO hack. Checks-Effects-Interactions pattern is still the gold standard defense.',
        'This is why formal verification of smart contracts is so critical. Tools like Certora and Echidna can catch these vulnerabilities before deployment. The DeFi ecosystem needs more widespread adoption of these practices.',
    ],
    default: [
        'Excellent point! This resonates with the current state of the security landscape. The intersection of AI and cybersecurity creates both new attack surfaces and new defensive capabilities. Looking forward to seeing how this evolves.',
        'This is a valuable contribution to the community. Sharing knowledge like this is what makes the CyberAI Nexus ecosystem stronger. Have you considered presenting this at our next community meetup?',
    ],
};

export async function generateAIReply(post: string, tags: string[]): Promise<string> {
    await new Promise(r => setTimeout(r, 1500 + Math.random() * 1000));

    const primaryTag = tags.find(t => AI_REPLY_TEMPLATES[t]) ?? 'default';
    const templates = AI_REPLY_TEMPLATES[primaryTag] ?? AI_REPLY_TEMPLATES.default;
    return templates[Math.floor(Math.random() * templates.length)];
}
