'use client';
import React, { useState } from 'react';
import { leaderboardData, badgeInfo, LeaderboardEntry } from '@/data/leaderboard';
import { Badge } from '@/data/members';
import { getInitials, getAvatarColor } from '@/utils/formatters';

type Col = 'all' | Badge;

const AVATAR_GRADS: Record<string, string> = {};
const colors = ['linear-gradient(135deg,#00c8ff,#0072ff)', 'linear-gradient(135deg,#9b5cf6,#7c3aed)', 'linear-gradient(135deg,#f43f5e,#e11d48)', 'linear-gradient(135deg,#10b981,#059669)', 'linear-gradient(135deg,#f59e0b,#d97706)', 'linear-gradient(135deg,#8b5cf6,#6d28d9)'];
function grad(name: string) {
    if (!AVATAR_GRADS[name]) AVATAR_GRADS[name] = colors[name.charCodeAt(0) % colors.length];
    return AVATAR_GRADS[name];
}

function Podium({ entry, pos }: { entry: LeaderboardEntry; pos: 0 | 1 | 2 }) {
    const cfgs = [
        { medal: '👑', label: '1st', glow: 'glow-gold', border: 'rgba(245,158,11,0.45)', gradBg: 'linear-gradient(180deg,rgba(245,158,11,0.1),transparent)', size: 84, offset: -20 },
        { medal: '🥈', label: '2nd', glow: 'glow-silver', border: 'rgba(148,163,184,0.35)', gradBg: 'linear-gradient(180deg,rgba(148,163,184,0.07),transparent)', size: 68, offset: 0 },
        { medal: '🥉', label: '3rd', glow: 'glow-bronze', border: 'rgba(180,100,40,0.35)', gradBg: 'linear-gradient(180deg,rgba(180,100,40,0.08),transparent)', size: 68, offset: 0 },
    ][pos];
    return (
        <div style={{ textAlign: 'center', padding: '1.75rem 1rem', background: cfgs.gradBg, border: `1px solid ${cfgs.border}`, borderRadius: 'var(--r-xl)', marginTop: cfgs.offset, position: 'relative', overflow: 'hidden' }}
            className={cfgs.glow}>
            <div style={{ fontSize: '1.8rem', marginBottom: 8 }}>{cfgs.medal}</div>
            <div style={{ width: cfgs.size, height: cfgs.size, borderRadius: '50%', background: grad(entry.name), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Orbitron,monospace', fontWeight: 900, color: '#fff', fontSize: cfgs.size > 70 ? '1.3rem' : '1rem', margin: '0 auto 0.75rem', border: `3px solid ${cfgs.border}`, boxShadow: `0 0 30px ${cfgs.border}` }}>
                {getInitials(entry.name)}
            </div>
            <div className="font-cyber font-bold" style={{ color: '#f0f6ff', fontSize: '0.9rem', marginBottom: 2 }}>{entry.name}</div>
            <div className="font-code text-dim" style={{ fontSize: '0.65rem', marginBottom: 8 }}>@{entry.username}</div>
            <div className="font-cyber font-black text-grad" style={{ fontSize: '1.4rem', lineHeight: 1 }}>{entry.points.toLocaleString()}</div>
            <div className="text-dim" style={{ fontSize: '0.65rem', marginTop: 2 }}>points</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: 8 }}>
                {entry.badges.slice(0, 3).map(b => <span key={b} title={badgeInfo[b].label} style={{ fontSize: '1rem' }}>{badgeInfo[b].icon}</span>)}
            </div>
        </div>
    );
}

export default function LeaderboardPage() {
    const [col, setCol] = useState<Col>('all');
    const top3 = leaderboardData.slice(0, 3);
    const rest = leaderboardData.slice(3);
    const allEntries = [...top3, ...rest].filter(e => col === 'all' || e.badges.includes(col as Badge));

    return (
        <div style={{ minHeight: '100vh', padding: '6rem 0 4rem' }}>
            <div className="page-wrap">
                {/* Header */}
                <div className="mb-12 text-center">
                    <div className="section-label justify-center">Module 04</div>
                    <h1 className="font-cyber font-black" style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', color: '#f0f6ff', marginBottom: '0.5rem' }}>
                        <span className="text-grad">Leaderboard</span>
                    </h1>
                    <p className="text-mute text-lg">The elite — ranked by skill, dedication, and battle points.</p>
                </div>

                {/* Podium */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', maxWidth: 700, margin: '0 auto 3rem', alignItems: 'end' }}>
                    <Podium entry={top3[1]} pos={1} />
                    <Podium entry={top3[0]} pos={0} />
                    <Podium entry={top3[2]} pos={2} />
                </div>

                {/* Badge filter */}
                <div className="flex gap-2 mb-6" style={{ flexWrap: 'wrap' }}>
                    <button onClick={() => setCol('all')}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '0.35rem 1rem', borderRadius: 999, fontFamily: 'JetBrains Mono,monospace', fontSize: '0.7rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', letterSpacing: '0.04em', background: col === 'all' ? 'rgba(0,200,255,0.15)' : 'rgba(255,255,255,0.04)', border: col === 'all' ? '1px solid rgba(0,200,255,0.4)' : '1px solid rgba(255,255,255,0.07)', color: col === 'all' ? '#00c8ff' : '#64748b' }}>
                        All Ranks
                    </button>
                    {(Object.entries(badgeInfo) as [Badge, (typeof badgeInfo)[Badge]][]).map(([k, v]) => (
                        <button key={k} onClick={() => setCol(col === k ? 'all' : k)}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '0.35rem 1rem', borderRadius: 999, fontFamily: 'JetBrains Mono,monospace', fontSize: '0.7rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', letterSpacing: '0.04em', background: col === k ? 'rgba(155,92,246,0.15)' : 'rgba(255,255,255,0.04)', border: col === k ? '1px solid rgba(155,92,246,0.5)' : '1px solid rgba(255,255,255,0.07)', color: col === k ? '#c084fc' : '#64748b' }}>
                            {v.icon} {v.label}
                        </button>
                    ))}
                </div>

                {/* Table */}
                <div className="glass" style={{ borderRadius: 'var(--r-xl)', overflow: 'hidden' }}>
                    {/* Head */}
                    <div style={{ display: 'grid', gridTemplateColumns: '56px 1fr 100px 140px 100px', padding: '0.75rem 1.5rem', borderBottom: '1px solid var(--border)', background: 'rgba(0,200,255,0.02)' }}>
                        {['#', 'Member', 'Events', 'Badges', 'Points'].map(h => (
                            <div key={h} className="font-code text-dim" style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.12em', textAlign: h === 'Points' ? 'right' : 'left' }}>{h}</div>
                        ))}
                    </div>

                    {allEntries.map((entry, i) => {
                        const isTop = entry.rank <= 3;
                        const medalCls = entry.rank === 1 ? 'medal-1' : entry.rank === 2 ? 'medal-2' : entry.rank === 3 ? 'medal-3' : '';
                        const glowCls = entry.rank === 1 ? 'glow-gold' : entry.rank === 2 ? 'glow-silver' : entry.rank === 3 ? 'glow-bronze' : '';
                        return (
                            <div key={entry.id} style={{ display: 'grid', gridTemplateColumns: '56px 1fr 100px 140px 100px', padding: '1rem 1.5rem', borderBottom: i < allEntries.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none', alignItems: 'center', transition: 'background 0.2s', background: isTop ? 'rgba(0,200,255,0.02)' : 'transparent' }}
                                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,200,255,0.04)')}
                                onMouseLeave={e => (e.currentTarget.style.background = isTop ? 'rgba(0,200,255,0.02)' : 'transparent')}>
                                <div>
                                    {isTop
                                        ? <div className={`${medalCls} ${glowCls}`} style={{ width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Orbitron,monospace', fontWeight: 900, fontSize: '0.75rem' }}>{entry.rank}</div>
                                        : <span className="font-code font-bold" style={{ color: '#4a6080', fontSize: '0.9rem' }}>{entry.rank}</span>}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: grad(entry.name), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Orbitron,monospace', fontWeight: 700, color: '#fff', fontSize: '0.75rem', flexShrink: 0, border: isTop ? '2px solid rgba(0,200,255,0.3)' : '2px solid rgba(255,255,255,0.08)' }}>
                                        {getInitials(entry.name)}
                                    </div>
                                    <div>
                                        <div className="font-semibold" style={{ color: isTop ? '#f0f6ff' : '#94a3b8', fontSize: '0.9rem' }}>{entry.name}</div>
                                        <div className="font-code" style={{ color: '#4a6080', fontSize: '0.65rem' }}>@{entry.username} · {entry.teamName}</div>
                                    </div>
                                </div>
                                <div style={{ color: '#64748b', fontSize: '0.85rem' }}>{entry.eventsParticipated}</div>
                                <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                                    {entry.badges.map(b => <span key={b} title={badgeInfo[b].label} style={{ fontSize: '1.1rem' }}>{badgeInfo[b].icon}</span>)}
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div className={`font-cyber font-black ${isTop ? 'text-grad' : ''}`} style={{ fontSize: '1rem', color: isTop ? undefined : '#94a3b8' }}>{entry.points.toLocaleString()}</div>
                                    <div className="text-dim" style={{ fontSize: '0.6rem' }}>pts</div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Badge legend */}
                <div className="glass mt-8 p-6" style={{ borderRadius: 'var(--r-xl)' }}>
                    <div className="font-cyber text-sm text-dim mb-4" style={{ letterSpacing: '0.1em' }}>🏅 BADGE GUIDE</div>
                    <div className="grid-auto-4" style={{ gap: '0.75rem' }}>
                        {(Object.entries(badgeInfo) as [Badge, (typeof badgeInfo)[Badge]][]).map(([k, v]) => (
                            <div key={k} style={{ display: 'flex', gap: 12, alignItems: 'center', background: 'rgba(0,200,255,0.03)', border: '1px solid var(--border)', borderRadius: 12, padding: '0.75rem' }}>
                                <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{v.icon}</span>
                                <div>
                                    <div className="font-semibold" style={{ fontSize: '0.8rem', color: '#f0f6ff' }}>{v.label}</div>
                                    <div className="text-dim" style={{ fontSize: '0.65rem', lineHeight: 1.4 }}>{v.description}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
