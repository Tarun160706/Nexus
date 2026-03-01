'use client';
import React from 'react';
import Link from 'next/link';

const LINKS = [
    { label: 'Platform', items: [{ href: '/', label: 'Home' }, { href: '/events', label: 'Events' }, { href: '/teams', label: 'Teams' }, { href: '/leaderboard', label: 'Leaderboard' }] },
    { label: 'Community', items: [{ href: '/feed', label: 'Community Feed' }, { href: '/profile/1', label: 'Profiles' }, { href: '/signup', label: 'Join Now' }] },
    { label: 'AI Tools', items: [{ href: '/ai-analyzer', label: 'Threat Analyzer' }, { href: '/feed', label: 'AI Reply Bot' }] },
];

export default function Footer() {
    return (
        <footer style={{ borderTop: '1px solid rgba(0,200,255,0.1)', background: 'rgba(2,8,20,0.95)', marginTop: '2rem', padding: '3rem 0 1.5rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,200,255,0.3), transparent)' }} />
            <div className="page-wrap">
                <div style={{ display: 'grid', gridTemplateColumns: '1.6fr repeat(3, 1fr)', gap: '2rem', marginBottom: '2.5rem' }}>
                    {/* Brand */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#00c8ff,#9b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Orbitron,monospace', fontWeight: 900, color: '#fff', fontSize: '0.8rem', boxShadow: '0 0 20px rgba(0,200,255,0.3)' }}>CN</div>
                            <span className="font-cyber font-bold" style={{ background: 'linear-gradient(120deg,#00c8ff,#9b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: '0.95rem' }}>CyberAI Nexus</span>
                        </div>
                        <p style={{ color: '#4a6080', fontSize: '0.82rem', lineHeight: 1.7, maxWidth: 240, marginBottom: '1rem' }}>
                            The digital headquarters where AI engineers and cybersecurity researchers build the future.
                        </p>
                        <div style={{ display: 'flex', gap: 8 }}>
                            {[{ label: 'GH', href: '#' }, { label: 'DC', href: '#' }, { label: 'LI', href: '#' }].map(s => (
                                <a key={s.label} href={s.href} style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(0,200,255,0.06)', border: '1px solid rgba(0,200,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontSize: '0.65rem', fontFamily: 'Orbitron,monospace', fontWeight: 700, transition: 'all 0.2s', textDecoration: 'none', cursor: 'pointer' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#00c8ff'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,200,255,0.4)'; }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#64748b'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,200,255,0.15)'; }}>
                                    {s.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {LINKS.map(col => (
                        <div key={col.label}>
                            <div className="font-cyber" style={{ fontSize: '0.68rem', color: '#4a6080', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '1rem' }}>{col.label}</div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                {col.items.map(item => (
                                    <Link key={item.href} href={item.href} style={{ color: '#64748b', fontSize: '0.82rem', transition: 'color 0.2s', textDecoration: 'none' }} onMouseEnter={e => (e.currentTarget.style.color = '#00c8ff')} onMouseLeave={e => (e.currentTarget.style.color = '#64748b')}>
                                        {item.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <p className="font-code" style={{ color: '#2d4060', fontSize: '0.72rem' }}>© 2026 CyberAI Nexus · Built for AI × Cybersecurity Warriors</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10b981', display: 'inline-block', boxShadow: '0 0 8px rgba(16,185,129,0.8)', animation: 'pulse-dot 2s ease-in-out infinite' }} />
                        <span className="font-code" style={{ color: '#2d4060', fontSize: '0.68rem', letterSpacing: '0.1em' }}>ALL SYSTEMS OPERATIONAL</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
