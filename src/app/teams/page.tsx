'use client';
import React, { useState } from 'react';
import { teams as initialTeams, Team, JoinRequest } from '@/data/teams';
import { getInitials } from '@/utils/formatters';

const colors = ['linear-gradient(135deg,#00c8ff,#0072ff)', 'linear-gradient(135deg,#9b5cf6,#7c3aed)', 'linear-gradient(135deg,#f43f5e,#e11d48)', 'linear-gradient(135deg,#10b981,#059669)', 'linear-gradient(135deg,#f59e0b,#d97706)'];
const grad = (name: string) => colors[name.charCodeAt(0) % colors.length];

function AvatarCircle({ name, size = 32 }: { name: string; size?: number }) {
    return (
        <div style={{ width: size, height: size, borderRadius: '50%', background: grad(name), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Orbitron,monospace', fontWeight: 700, color: '#fff', fontSize: size * 0.27, flexShrink: 0, border: '2px solid rgba(0,200,255,0.2)' }}>
            {getInitials(name)}
        </div>
    );
}

function CreateTeamModal({ onClose, onCreate }: { onClose: () => void; onCreate: (n: string, d: string, t: string) => void }) {
    const [name, setName] = useState(''); const [desc, setDesc] = useState(''); const [tags, setTags] = useState('');
    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-box" style={{ width: '100%', maxWidth: 520, padding: '2.5rem' }} onClick={e => e.stopPropagation()}>
                <button onClick={onClose} style={{ position: 'absolute', top: 18, right: 18, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#94a3b8', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', cursor: 'pointer' }}>×</button>
                <h2 className="font-cyber font-bold text-grad" style={{ fontSize: '1.4rem', marginBottom: '1.75rem' }}>Create New Team</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                    <div>
                        <label className="input-label">Team Name *</label>
                        <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Phantom Force" className="input" />
                    </div>
                    <div>
                        <label className="input-label">Description</label>
                        <textarea value={desc} onChange={e => setDesc(e.target.value)} rows={3} placeholder="What makes your team elite?" className="input" />
                    </div>
                    <div>
                        <label className="input-label">Focus Areas (comma separated)</label>
                        <input value={tags} onChange={e => setTags(e.target.value)} placeholder="e.g. CTF, Web Security, AI" className="input" />
                    </div>
                    <div style={{ background: 'rgba(0,200,255,0.05)', border: '1px solid rgba(0,200,255,0.15)', borderRadius: 10, padding: '0.75rem 1rem' }}>
                        <p className="text-mute" style={{ fontSize: '0.8rem' }}>ℹ️ You become the team leader. Max 4 members. Others can request to join.</p>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.75rem' }}>
                    <button onClick={onClose} className="btn btn-ghost flex-1">Cancel</button>
                    <button onClick={() => { if (name.trim()) { onCreate(name, desc, tags); onClose(); } }} disabled={!name.trim()} className="btn btn-primary flex-1">Create Team</button>
                </div>
            </div>
        </div>
    );
}

export default function TeamsPage() {
    const [allTeams, setAllTeams] = useState(initialTeams);
    const [showCreate, setShowCreate] = useState(false);
    const [joined, setJoined] = useState<Set<string>>(new Set());
    const [leaderOpen, setLeaderOpen] = useState<string | null>(null);
    const RANK_COLORS = [
        { bg: 'linear-gradient(135deg,rgba(245,158,11,0.15),rgba(245,158,11,0.05))', border: 'rgba(245,158,11,0.4)', glow: '0 0 30px rgba(245,158,11,0.2)' },
        { bg: 'linear-gradient(135deg,rgba(148,163,184,0.12),rgba(148,163,184,0.03))', border: 'rgba(148,163,184,0.3)', glow: '0 0 20px rgba(148,163,184,0.12)' },
        { bg: 'linear-gradient(135deg,rgba(180,100,40,0.12),rgba(180,100,40,0.03))', border: 'rgba(180,100,40,0.3)', glow: '0 0 20px rgba(180,100,40,0.12)' },
    ];
    const rankStyle = (i: number) => i < 3 ? { background: RANK_COLORS[i].bg, border: `1px solid ${RANK_COLORS[i].border}`, boxShadow: RANK_COLORS[i].glow } : {};

    const handleCreate = (name: string, desc: string, tags: string) => {
        const t: Team = { id: Date.now().toString(), name, description: desc, members: [{ id: 'me', name: 'You', username: 'you', role: 'leader', avatar: '' }], maxMembers: 4, points: 0, rank: allTeams.length + 1, tags: tags.split(',').map(s => s.trim()).filter(Boolean), joinRequests: [], createdAt: new Date().toISOString(), wins: 0 };
        setAllTeams(p => [t, ...p]);
    };

    const handleJoin = (id: string) => {
        setAllTeams(p => p.map(t => {
            if (t.id !== id) return t;
            const req: JoinRequest = { id: Date.now().toString(), userId: 'me', userName: 'You', userAvatar: '', message: 'I would love to join your team!', timestamp: new Date().toISOString(), status: 'pending' };
            return { ...t, joinRequests: [...t.joinRequests, req] };
        }));
        setJoined(p => new Set([...p, id]));
    };

    const handleApprove = (teamId: string, reqId: string) => setAllTeams(p => p.map(t => {
        if (t.id !== teamId) return t;
        const req = t.joinRequests.find(r => r.id === reqId); if (!req) return t;
        return { ...t, members: [...t.members, { id: req.userId, name: req.userName, username: req.userName.toLowerCase(), role: 'member' as const, avatar: '' }], joinRequests: t.joinRequests.map(r => r.id === reqId ? { ...r, status: 'approved' as const } : r) };
    }));

    const handleReject = (teamId: string, reqId: string) => setAllTeams(p => p.map(t => t.id !== teamId ? t : { ...t, joinRequests: t.joinRequests.map(r => r.id === reqId ? { ...r, status: 'rejected' as const } : r) }));

    return (
        <div style={{ minHeight: '100vh', padding: '6rem 0 4rem' }}>
            <div className="page-wrap">
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '3rem', gap: '1rem', flexWrap: 'wrap' }}>
                    <div>
                        <div className="section-label">Module 03</div>
                        <h1 className="font-cyber font-black" style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', color: '#f0f6ff', marginBottom: '0.5rem' }}>Team <span className="text-grad">Builder</span></h1>
                        <p className="text-mute">Form elite squads. Collaborate. Conquer.</p>
                    </div>
                    <button onClick={() => setShowCreate(true)} className="btn btn-primary btn-lg">⚡ Create Team</button>
                </div>

                {/* Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2.5rem' }}>
                    {[['🏢 Total Teams', allTeams.length], ['👥 Total Members', allTeams.reduce((s, t) => s + t.members.length, 0)], ['🔒 Max Members', 4]].map(([l, v]) => (
                        <div key={String(l)} className="stat-card">
                            <div className="font-cyber font-black text-grad" style={{ fontSize: '1.8rem' }}>{v}</div>
                            <div className="text-dim" style={{ fontSize: '0.8rem', marginTop: 4 }}>{l}</div>
                        </div>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid-auto-2" style={{ gap: '1.25rem' }}>
                    {allTeams.map((team, idx) => {
                        const isFull = team.members.length >= team.maxMembers;
                        const reqSent = joined.has(team.id);
                        const pending = team.joinRequests.filter(r => r.status === 'pending');
                        return (
                            <div key={team.id} className="card" style={{ borderRadius: 'var(--r-xl)', overflow: 'hidden', ...rankStyle(idx) }}>
                                <div style={{ height: 3, background: idx === 0 ? 'linear-gradient(90deg,#f59e0b,#d97706)' : idx === 1 ? 'linear-gradient(90deg,#94a3b8,#64748b)' : idx === 2 ? 'linear-gradient(90deg,#b45309,#92400e)' : 'linear-gradient(90deg,#00c8ff,#9b5cf6)' }} />
                                <div style={{ padding: '1.5rem' }}>
                                    <div style={{ display: 'flex', gap: 12, marginBottom: '1rem', alignItems: 'flex-start' }}>
                                        <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg,#9b5cf6,#00c8ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0, boxShadow: '0 0 20px rgba(155,92,246,0.3)' }}>⚔️</div>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                                                <h3 className="font-cyber font-bold" style={{ color: '#f0f6ff', fontSize: '1rem' }}>{team.name}</h3>
                                                {idx < 3 && <span style={{ fontSize: '1rem' }}>{idx === 0 ? '👑' : idx === 1 ? '🥈' : '🥉'}</span>}
                                            </div>
                                            <p className="text-mute line-clamp-2" style={{ fontSize: '0.8rem', marginTop: 2 }}>{team.description}</p>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '1rem' }}>
                                        {team.tags.map(t => <span key={t} className="badge badge-purple">{t}</span>)}
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: '1rem', textAlign: 'center' }}>
                                        {[['Points', team.points.toLocaleString(), '#00c8ff'], ['Members', `${team.members.length}/${team.maxMembers}`, '#c084fc'], ['Wins', team.wins, '#fbbf24']].map(([l, v, c]) => (
                                            <div key={String(l)} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 10, padding: '0.6rem' }}>
                                                <div className="font-cyber font-bold" style={{ color: String(c), fontSize: '1rem' }}>{v}</div>
                                                <div className="text-dim" style={{ fontSize: '0.65rem', marginTop: 2 }}>{l}</div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Members */}
                                    <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: '1rem' }}>
                                        {team.members.map(m => <AvatarCircle key={m.id} name={m.name} size={32} />)}
                                        {Array.from({ length: Math.max(0, team.maxMembers - team.members.length) }).map((_, i) => (
                                            <div key={i} style={{ width: 32, height: 32, borderRadius: '50%', border: '2px dashed rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4a6080', fontSize: '0.7rem' }}>+</div>
                                        ))}
                                    </div>

                                    {/* Leader view */}
                                    {idx === 0 && pending.length > 0 && (
                                        <div style={{ marginBottom: '0.75rem' }}>
                                            <button onClick={() => setLeaderOpen(leaderOpen === team.id ? null : team.id)} style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 8, padding: '4px 12px', color: '#fbbf24', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', fontFamily: 'JetBrains Mono,monospace', letterSpacing: '0.05em' }}>
                                                👑 Leader Dashboard · {pending.length} Pending Request{pending.length > 1 ? 's' : ''}
                                            </button>
                                            {leaderOpen === team.id && pending.map(req => (
                                                <div key={req.id} style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 8, background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '0.6rem' }}>
                                                    <AvatarCircle name={req.userName} size={28} />
                                                    <div style={{ flex: 1, minWidth: 0 }}>
                                                        <div className="font-semibold" style={{ fontSize: '0.8rem', color: '#f0f6ff' }}>{req.userName}</div>
                                                        <div className="text-dim" style={{ fontSize: '0.7rem' }}>{req.message}</div>
                                                    </div>
                                                    <button onClick={() => handleApprove(team.id, req.id)} style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.35)', borderRadius: 6, padding: '4px 10px', color: '#34d399', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 600 }}>✓</button>
                                                    <button onClick={() => handleReject(team.id, req.id)} style={{ background: 'rgba(244,63,94,0.12)', border: '1px solid rgba(244,63,94,0.3)', borderRadius: 6, padding: '4px 10px', color: '#f87171', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 600 }}>✗</button>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <button onClick={() => { if (!reqSent && !isFull) handleJoin(team.id); }}
                                        disabled={isFull || reqSent}
                                        className={`btn w-full ${isFull ? 'btn-ghost' : reqSent ? '' : 'btn-secondary'}`}
                                        style={reqSent ? { background: 'rgba(245,158,11,0.12)', color: '#fbbf24', border: '1px solid rgba(245,158,11,0.3)' } : {}}>
                                        {isFull ? '🔒 Team Full' : reqSent ? '⏳ Request Sent' : '+ Request to Join'}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            {showCreate && <CreateTeamModal onClose={() => setShowCreate(false)} onCreate={handleCreate} />}
        </div>
    );
}
