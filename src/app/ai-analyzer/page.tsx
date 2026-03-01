'use client';
import React, { useState } from 'react';
import { analyzeThreat, ThreatAnalysis, Vulnerability } from '@/utils/mockAI';

const SEVERITY_COLOR: Record<string, string> = { Critical: '#f87171', High: '#fb923c', Medium: '#fbbf24', Low: '#34d399', Info: '#60a5fa' };
const SEVERITY_BG: Record<string, string> = { Critical: 'rgba(239,68,68,0.1)', High: 'rgba(249,115,22,0.1)', Medium: 'rgba(245,158,11,0.1)', Low: 'rgba(16,185,129,0.1)', Info: 'rgba(59,130,246,0.1)' };
const SEVERITY_BORDER: Record<string, string> = { Critical: 'rgba(239,68,68,0.35)', High: 'rgba(249,115,22,0.35)', Medium: 'rgba(245,158,11,0.35)', Low: 'rgba(16,185,129,0.35)', Info: 'rgba(59,130,246,0.35)' };

const SAMPLE = `// Vulnerable authentication endpoint
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  // SQL Injection vulnerability
  const query = "SELECT * FROM users WHERE username='"
    + username + "' AND password='" + password + "'";
  const adminPass = "admin123"; // Hardcoded secret
  db.query(query, (err, results) => {
    if (results.length > 0) {
      console.log("User logged in: " + password); // Data exposure
      document.getElementById('user').innerHTML = username; // XSS
      const hash = md5(password); // Weak hash
      res.json({ token: results[0].token });
    }
  });
});`;

function VulnCard({ v }: { v: Vulnerability }) {
    return (
        <div style={{ background: SEVERITY_BG[v.severity], border: `1px solid ${SEVERITY_BORDER[v.severity]}`, borderRadius: 'var(--r-lg)', padding: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                    <span className="font-code" style={{ fontSize: '0.68rem', fontWeight: 700, background: SEVERITY_BG[v.severity], border: `1px solid ${SEVERITY_BORDER[v.severity]}`, borderRadius: 999, padding: '2px 9px', color: SEVERITY_COLOR[v.severity] }}>{v.id}</span>
                    <span className="font-code" style={{ fontSize: '0.68rem', fontWeight: 700, background: SEVERITY_BG[v.severity], border: `1px solid ${SEVERITY_BORDER[v.severity]}`, borderRadius: 999, padding: '2px 9px', color: SEVERITY_COLOR[v.severity] }}>{v.severity}</span>
                    {v.cwe && <span className="font-code" style={{ fontSize: '0.65rem', color: '#4a6080', background: 'rgba(255,255,255,0.04)', borderRadius: 999, padding: '2px 9px', border: '1px solid rgba(255,255,255,0.07)' }}>{v.cwe}</span>}
                </div>
                {v.cvss !== undefined && v.cvss > 0 && (
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <div className="font-cyber font-black" style={{ color: SEVERITY_COLOR[v.severity], fontSize: '1.1rem', lineHeight: 1 }}>{v.cvss}</div>
                        <div style={{ color: '#4a6080', fontSize: '0.55rem', fontFamily: 'JetBrains Mono,monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>CVSS</div>
                    </div>
                )}
            </div>
            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: SEVERITY_COLOR[v.severity], marginBottom: 4 }}>{v.type}</div>
            <p style={{ color: '#94a3b8', fontSize: '0.8rem', lineHeight: 1.6 }}>{v.description}</p>
        </div>
    );
}

function Risk({ score }: { score: number }) {
    const bg = score >= 80 ? '#f87171' : score >= 60 ? '#fb923c' : score >= 40 ? '#fbbf24' : '#34d399';
    return (
        <div style={{ height: 8, background: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${score}%`, background: bg, borderRadius: 4, boxShadow: `0 0 12px ${bg}80`, transition: 'width 1.2s cubic-bezier(.4,0,.2,1)' }} />
        </div>
    );
}

export default function AIAnalyzerPage() {
    const [code, setCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<ThreatAnalysis | null>(null);
    const [progress, setProgress] = useState(0);

    const analyze = async () => {
        if (!code.trim()) return;
        setLoading(true); setResult(null); setProgress(0);
        const timer = setInterval(() => setProgress(p => Math.min(p + Math.random() * 14, 88)), 180);
        const res = await analyzeThreat(code);
        clearInterval(timer); setProgress(100);
        setTimeout(() => { setResult(res); setLoading(false); }, 350);
    };

    return (
        <div style={{ minHeight: '100vh', padding: '6rem 0 4rem' }}>
            <div className="page-wrap">
                {/* Header */}
                <div style={{ marginBottom: '2.5rem' }}>
                    <div className="section-label">AI Module</div>
                    <h1 className="font-cyber font-black" style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', color: '#f0f6ff', marginBottom: '0.5rem' }}>
                        AI Threat <span className="text-grad">Analyzer</span>
                    </h1>
                    <p className="text-mute text-lg">Paste code. Get instant AI-powered vulnerability analysis with CVSS scores.</p>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(155,92,246,0.08)', border: '1px solid rgba(155,92,246,0.25)', borderRadius: 999, padding: '6px 16px', marginTop: '1rem' }}>
                        <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#c084fc', display: 'inline-block', boxShadow: '0 0 8px #c084fc', animation: 'pulse-dot 1.5s ease-in-out infinite' }} />
                        <span className="font-code" style={{ fontSize: '0.68rem', color: '#c084fc', letterSpacing: '0.12em', textTransform: 'uppercase' }}>CyberAI-SecScan v3.1 · ENGINE READY</span>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    {/* Input */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ background: 'rgba(8,20,40,0.85)', border: '1px solid rgba(155,92,246,0.2)', borderRadius: 'var(--r-xl)', padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                                <div className="font-cyber" style={{ fontSize: '0.8rem', color: '#c084fc', letterSpacing: '0.1em', textTransform: 'uppercase' }}>📋 Code Input</div>
                                <button onClick={() => setCode(SAMPLE)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '4px 12px', color: '#94a3b8', fontSize: '0.72rem', cursor: 'pointer', fontFamily: 'JetBrains Mono,monospace', fontWeight: 600, letterSpacing: '0.04em', transition: 'all 0.2s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#00c8ff'; }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#94a3b8'; }}>
                                    Load Sample
                                </button>
                            </div>
                            <textarea value={code} onChange={e => setCode(e.target.value)} rows={18} placeholder={`Paste code, script, payload, or configuration to analyze...\n\nExamples:\n• SQL queries with string concatenation\n• JavaScript with innerHTML assignments\n• Config files with hardcoded passwords\n• Python scripts with eval() calls`}
                                style={{ width: '100%', background: 'rgba(0,5,15,0.8)', border: '1px solid rgba(0,200,255,0.12)', borderRadius: 12, padding: '1rem', color: '#c5d5e8', fontFamily: 'JetBrains Mono,monospace', fontSize: '0.78rem', outline: 'none', resize: 'none', lineHeight: 1.7, transition: 'border-color 0.2s', flex: 1 }}
                                onFocus={e => (e.currentTarget.style.borderColor = 'rgba(155,92,246,0.4)')}
                                onBlur={e => (e.currentTarget.style.borderColor = 'rgba(0,200,255,0.12)')} />
                            {loading && (
                                <div style={{ marginTop: '0.75rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                        <span className="font-code" style={{ fontSize: '0.68rem', color: '#c084fc', animation: 'pulse-dot 1s ease-in-out infinite' }}>⚡ Scanning for vulnerabilities...</span>
                                        <span className="font-code" style={{ fontSize: '0.68rem', color: '#4a6080' }}>{Math.round(progress)}%</span>
                                    </div>
                                    <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                                        <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg,#00c8ff,#9b5cf6,#f43f5e)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', borderRadius: 2, transition: 'width 0.2s ease' }} />
                                    </div>
                                </div>
                            )}
                            <button onClick={analyze} disabled={!code.trim() || loading}
                                style={{ marginTop: '0.85rem', width: '100%', background: !code.trim() || loading ? 'rgba(155,92,246,0.2)' : 'linear-gradient(135deg,#9b5cf6,#7c3aed)', border: '1px solid rgba(155,92,246,0.4)', borderRadius: 12, padding: '0.75rem', color: '#fff', fontWeight: 700, fontFamily: 'Inter,sans-serif', fontSize: '0.95rem', cursor: !code.trim() || loading ? 'not-allowed' : 'pointer', opacity: !code.trim() || loading ? 0.5 : 1, transition: 'all 0.25s', boxShadow: !code.trim() || loading ? 'none' : '0 4px 20px rgba(155,92,246,0.4)' }}>
                                {loading ? '🔍 Analyzing...' : '🚀 Run AI Analysis'}
                            </button>
                        </div>

                        {/* Detection patterns */}
                        <div style={{ background: 'rgba(8,20,40,0.75)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '1rem' }}>
                            <div className="font-code" style={{ fontSize: '0.65rem', color: '#4a6080', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Detection Patterns</div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                                {['SQL Injection', 'XSS', 'Code Injection', 'Command Injection', 'Weak Crypto', 'Hardcoded Secrets', 'SSL Issues', 'Insecure HTTP'].map(p => (
                                    <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#64748b', fontSize: '0.78rem' }}>
                                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00c8ff', display: 'inline-block', flexShrink: 0, boxShadow: '0 0 6px rgba(0,200,255,0.6)' }} />{p}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Results */}
                    <div>
                        {!result && !loading && (
                            <div style={{ background: 'rgba(8,20,40,0.75)', border: '1px solid var(--border)', borderRadius: 'var(--r-xl)', padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', height: '100%', minHeight: 300 }}>
                                <div style={{ fontSize: '4rem', opacity: 0.2, marginBottom: '1rem' }}>🤖</div>
                                <p className="font-code text-dim" style={{ fontSize: '0.8rem', lineHeight: 1.7 }}>AI analyzer ready.<br />Paste code and click analyze.</p>
                            </div>
                        )}
                        {result && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {/* Overview */}
                                <div style={{ background: SEVERITY_BG[result.severity], border: `1px solid ${SEVERITY_BORDER[result.severity]}`, borderRadius: 'var(--r-xl)', padding: '1.5rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                        <div>
                                            <div className="font-cyber font-bold" style={{ color: '#f0f6ff', fontSize: '1rem', marginBottom: 4 }}>Analysis Complete</div>
                                            <div className="font-code" style={{ color: '#4a6080', fontSize: '0.65rem' }}>Completed in {(result.analysisTime / 1000).toFixed(1)}s · {result.vulnerabilities.length} pattern{result.vulnerabilities.length !== 1 ? 's' : ''} found</div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div className="font-cyber font-black" style={{ color: SEVERITY_COLOR[result.severity], fontSize: '1.6rem', lineHeight: 1 }}>{result.severity}</div>
                                            <div style={{ color: '#4a6080', fontSize: '0.6rem', marginTop: 2 }}>OVERALL RISK</div>
                                        </div>
                                    </div>
                                    <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b' }}>
                                        <span>Risk Score</span>
                                        <span className="font-code font-bold" style={{ color: SEVERITY_COLOR[result.severity] }}>{result.overallRisk}/100</span>
                                    </div>
                                    <Risk score={result.overallRisk} />
                                </div>

                                {/* Vulns */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    <div className="font-cyber" style={{ fontSize: '0.8rem', color: '#f87171', letterSpacing: '0.1em', textTransform: 'uppercase' }}>🔍 Detected Vulnerabilities</div>
                                    {result.vulnerabilities.map(v => <VulnCard key={v.id} v={v} />)}
                                </div>

                                {/* Recs */}
                                <div style={{ background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: 'var(--r-xl)', padding: '1.25rem' }}>
                                    <div className="font-cyber" style={{ fontSize: '0.8rem', color: '#34d399', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.85rem' }}>✅ Recommendations</div>
                                    <ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                                        {result.recommendations.map((r, i) => (
                                            <li key={i} style={{ display: 'flex', gap: 10, color: '#94a3b8', fontSize: '0.8rem', lineHeight: 1.6 }}>
                                                <span className="font-code font-bold" style={{ color: '#34d399', flexShrink: 0, minWidth: 16 }}>{i + 1}.</span>
                                                {r}
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
