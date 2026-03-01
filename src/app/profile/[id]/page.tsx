'use client';
import React, { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { getMemberById, getAllMembers, useAuth, type MemberProfile } from '@/context/AuthContext';

/* ── Skill bar ────────────────────────────────────────────── */
function SkillBar({ name, level }: { name: string; level: number }) {
    const col = level >= 80 ? '#00c8ff' : level >= 60 ? '#9b5cf6' : '#f59e0b';
    return (
        <div style={{ marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ color: '#94a3b8', fontSize: '0.82rem' }}>{name}</span>
                <span style={{ color: col, fontSize: '0.8rem', fontFamily: 'JetBrains Mono,monospace', fontWeight: 700 }}>{level}%</span>
            </div>
            <div style={{ background: 'rgba(0,200,255,0.06)', borderRadius: 99, overflow: 'hidden', height: 6 }}>
                <div style={{ height: '100%', borderRadius: 99, background: `linear-gradient(90deg,${col},${col}99)`, width: `${level}%`, boxShadow: `0 0 10px ${col}60`, transition: 'width 1.2s cubic-bezier(.22,1,.36,1)' }} />
            </div>
        </div>
    );
}

/* ── Page ─────────────────────────────────────────────────── */
export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { user } = useAuth();

    const [member, setMember] = useState<MemberProfile | null>(null);
    const [others, setOthers] = useState<MemberProfile[]>([]);
    const [notFound, setNotFound] = useState(false);
    const [editing, setEditing] = useState(false);
    const [editForm, setEditForm] = useState({ bio: '', role: '', githubUrl: '', linkedinUrl: '' });

    useEffect(() => {
        const found = getMemberById(id);
        if (!found) { setNotFound(true); return; }
        setMember(found);
        setEditForm({ bio: found.bio, role: found.role, githubUrl: found.githubUrl, linkedinUrl: found.linkedinUrl });
        const all = getAllMembers().filter(m => m.id !== id).slice(0, 4);
        setOthers(all);
    }, [id]);

    const saveEdit = () => {
        if (!member) return;
        const updated = { ...member, ...editForm };
        setMember(updated);
        // Persist to localStorage
        const all = getAllMembers().map(m => m.id === id ? updated : m);
        localStorage.setItem('cyberai_members', JSON.stringify(all));
        setEditing(false);
    };

    const isOwnProfile = user?.id === id;

    const getGrad = (name: string, idx: number) => {
        const grads = ['linear-gradient(135deg,#00c8ff,#0072ff)', 'linear-gradient(135deg,#9b5cf6,#7c3aed)', 'linear-gradient(135deg,#f43f5e,#e11d48)', 'linear-gradient(135deg,#10b981,#059669)', 'linear-gradient(135deg,#f59e0b,#d97706)'];
        return grads[idx % grads.length];
    };

    if (notFound) return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👤</div>
            <h1 className="font-cyber font-bold" style={{ color: '#f0f6ff', fontSize: '1.5rem', marginBottom: '0.75rem' }}>Profile Not Found</h1>
            <p style={{ color: '#64748b', marginBottom: '2rem' }}>This user doesn&apos;t exist or hasn&apos;t signed up yet.</p>
            <Link href="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg,#00c8ff,#0072ff)', borderRadius: 12, padding: '0.75rem 2rem', color: '#fff', fontWeight: 700, fontFamily: 'Inter,sans-serif', textDecoration: 'none', fontSize: '0.9rem' }}>🚀 Create Your Profile</Link>
        </div>
    );

    if (!member) return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center' }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', border: '3px solid rgba(0,200,255,0.3)', borderTopColor: '#00c8ff', animation: 'spin 1s linear infinite', margin: '0 auto 1rem' }} />
                <p style={{ color: '#4a6080', fontFamily: 'JetBrains Mono,monospace', fontSize: '0.75rem' }}>LOADING PROFILE...</p>
            </div>
        </div>
    );

    const initials = member.name.split(' ').map((w: string) => w[0]).join('').toUpperCase();
    const completionPct = Math.min(100, Math.round(
        (member.bio ? 20 : 0) + (member.skills.length > 0 ? 20 : 0) +
        (member.eventsParticipated.length > 0 ? 20 : 0) + (member.githubUrl ? 20 : 0) + (member.badges.length > 1 ? 20 : 0)
    ));

    return (
        <div style={{ minHeight: '100vh', padding: '2rem 0 5rem' }}>
            <div className="page-wrap">
                {/* Back + My Profile hint */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#4a6080', fontSize: '0.82rem', fontFamily: 'JetBrains Mono,monospace', textDecoration: 'none' }}>
                        ← Back to Home
                    </Link>
                    {user && user.id !== id && (
                        <Link href={`/profile/${user.id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(0,200,255,0.07)', border: '1px solid rgba(0,200,255,0.2)', borderRadius: 999, padding: '5px 15px', color: '#00c8ff', fontSize: '0.78rem', textDecoration: 'none', fontFamily: 'JetBrains Mono,monospace' }}>
                            👤 My Profile →
                        </Link>
                    )}
                    {isOwnProfile && !editing && (
                        <button onClick={() => setEditing(true)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(155,92,246,0.1)', border: '1px solid rgba(155,92,246,0.3)', borderRadius: 999, padding: '5px 15px', color: '#c084fc', fontSize: '0.78rem', cursor: 'pointer', fontFamily: 'JetBrains Mono,monospace' }}>
                            ✏️ Edit Profile
                        </button>
                    )}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '1.5rem', alignItems: 'start' }}>

                    {/* ── LEFT COLUMN ── */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                        {/* Identity card */}
                        <div style={{ background: 'rgba(8,20,40,0.8)', border: '1px solid rgba(0,200,255,0.15)', borderRadius: 20, padding: '1.75rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg,#00c8ff,#9b5cf6,#f43f5e)' }} />

                            {/* Avatar */}
                            <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1rem' }}>
                                <div style={{ width: 88, height: 88, borderRadius: '50%', background: getGrad(member.name, parseInt(member.id) || 0), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Orbitron,monospace', fontWeight: 900, color: '#fff', fontSize: '1.6rem', border: '3px solid rgba(0,200,255,0.3)', boxShadow: '0 0 30px rgba(0,200,255,0.25)' }}>
                                    {initials}
                                </div>
                                {isOwnProfile && <div style={{ position: 'absolute', bottom: 2, right: 2, width: 18, height: 18, borderRadius: '50%', background: '#10b981', border: '2px solid #010b18', boxShadow: '0 0 8px rgba(16,185,129,0.6)' }} />}
                            </div>

                            <h1 className="font-cyber font-bold" style={{ color: '#f0f6ff', fontSize: '1.2rem', marginBottom: 4 }}>{member.name}</h1>
                            <p style={{ color: '#4a6080', fontFamily: 'JetBrains Mono,monospace', fontSize: '0.7rem', marginBottom: '0.5rem' }}>@{member.username}</p>

                            {/* Role — editable */}
                            {editing ? (
                                <input value={editForm.role} onChange={e => setEditForm(f => ({ ...f, role: e.target.value }))}
                                    style={{ width: '100%', background: 'rgba(0,200,255,0.06)', border: '1px solid rgba(0,200,255,0.25)', borderRadius: 8, padding: '5px 10px', color: '#f0f6ff', fontSize: '0.82rem', textAlign: 'center', marginBottom: '0.75rem', fontFamily: 'Inter,sans-serif', outline: 'none' }}
                                    placeholder="Your role" />
                            ) : (
                                <div style={{ display: 'inline-block', background: 'rgba(0,200,255,0.08)', border: '1px solid rgba(0,200,255,0.2)', borderRadius: 999, padding: '3px 12px', color: '#00c8ff', fontSize: '0.72rem', fontFamily: 'JetBrains Mono,monospace', marginBottom: '0.75rem' }}>{member.role}</div>
                            )}

                            {/* Bio — editable */}
                            {editing ? (
                                <textarea value={editForm.bio} onChange={e => setEditForm(f => ({ ...f, bio: e.target.value }))} rows={3}
                                    style={{ width: '100%', background: 'rgba(0,200,255,0.04)', border: '1px solid rgba(0,200,255,0.2)', borderRadius: 10, padding: '8px', color: '#94a3b8', fontSize: '0.8rem', fontFamily: 'Inter,sans-serif', outline: 'none', resize: 'vertical', marginBottom: '0.75rem' }}
                                    placeholder="Write a short bio..." />
                            ) : (
                                <p style={{ color: '#94a3b8', fontSize: '0.82rem', lineHeight: 1.65, marginBottom: '1rem' }}>{member.bio}</p>
                            )}

                            {/* Links */}
                            {editing ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                                    <input value={editForm.githubUrl} onChange={e => setEditForm(f => ({ ...f, githubUrl: e.target.value }))}
                                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '5px 10px', color: '#94a3b8', fontSize: '0.78rem', fontFamily: 'JetBrains Mono,monospace', outline: 'none' }}
                                        placeholder="GitHub URL" />
                                    <input value={editForm.linkedinUrl} onChange={e => setEditForm(f => ({ ...f, linkedinUrl: e.target.value }))}
                                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '5px 10px', color: '#94a3b8', fontSize: '0.78rem', fontFamily: 'JetBrains Mono,monospace', outline: 'none' }}
                                        placeholder="LinkedIn URL" />
                                </div>
                            ) : (
                                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
                                    {member.githubUrl && <a href={member.githubUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '5px 12px', color: '#94a3b8', fontSize: '0.78rem', textDecoration: 'none' }}>⚙️ GitHub</a>}
                                    {member.linkedinUrl && <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(10,102,194,0.1)', border: '1px solid rgba(10,102,194,0.3)', borderRadius: 8, padding: '5px 12px', color: '#7eb8f7', fontSize: '0.78rem', textDecoration: 'none' }}>🔗 LinkedIn</a>}
                                    {!member.githubUrl && !member.linkedinUrl && isOwnProfile && <span style={{ color: '#4a6080', fontSize: '0.75rem', fontFamily: 'JetBrains Mono,monospace' }}>Add links above ↑</span>}
                                </div>
                            )}

                            {editing && (
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button onClick={saveEdit} style={{ flex: 1, background: 'linear-gradient(135deg,#00c8ff,#0072ff)', border: 'none', borderRadius: 10, padding: '0.6rem', color: '#fff', fontWeight: 700, fontFamily: 'Inter,sans-serif', fontSize: '0.82rem', cursor: 'pointer' }}>Save</button>
                                    <button onClick={() => setEditing(false)} style={{ flex: 1, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: '0.6rem', color: '#94a3b8', fontFamily: 'Inter,sans-serif', fontSize: '0.82rem', cursor: 'pointer' }}>Cancel</button>
                                </div>
                            )}

                            {/* Stats */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.5rem', marginTop: '1.25rem' }}>
                                {[
                                    { val: member.points.toLocaleString(), label: 'Points', color: '#00c8ff' },
                                    { val: member.eventsParticipated.length.toString(), label: 'Events', color: '#9b5cf6' },
                                    { val: member.rank > 0 ? `#${member.rank}` : 'N/A', label: 'Rank', color: '#f59e0b' },
                                ].map(s => (
                                    <div key={s.label} style={{ background: 'rgba(0,200,255,0.04)', border: '1px solid rgba(0,200,255,0.08)', borderRadius: 12, padding: '0.65rem 0.4rem', textAlign: 'center' }}>
                                        <div className="font-cyber font-black" style={{ fontSize: '1rem', color: s.color }}>{s.val}</div>
                                        <div style={{ color: '#4a6080', fontSize: '0.6rem', fontFamily: 'JetBrains Mono,monospace', marginTop: 2 }}>{s.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Profile power */}
                        <div style={{ background: 'rgba(8,20,40,0.8)', border: '1px solid rgba(0,200,255,0.12)', borderRadius: 16, padding: '1.25rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                                <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.65rem', color: '#4a6080', letterSpacing: '0.1em' }}>PROFILE POWER</span>
                                <span style={{ fontFamily: 'Orbitron,monospace', fontWeight: 900, fontSize: '0.9rem', color: '#10b981' }}>{completionPct}%</span>
                            </div>
                            <div style={{ background: 'rgba(0,200,255,0.06)', borderRadius: 99, overflow: 'hidden', height: 8 }}>
                                <div style={{ height: '100%', borderRadius: 99, background: 'linear-gradient(90deg,#00c8ff,#9b5cf6)', width: `${completionPct}%`, boxShadow: '0 0 12px rgba(0,200,255,0.4)', transition: 'width 1.2s' }} />
                            </div>
                            {completionPct < 100 && isOwnProfile && (
                                <p style={{ color: '#4a6080', fontSize: '0.7rem', marginTop: 8, fontFamily: 'JetBrains Mono,monospace' }}>
                                    {!member.githubUrl ? '→ Add GitHub link' : !member.eventsParticipated.length ? '→ Join an event' : '→ Keep participating!'}
                                </p>
                            )}
                        </div>

                        {/* Badges */}
                        <div style={{ background: 'rgba(8,20,40,0.8)', border: '1px solid rgba(0,200,255,0.12)', borderRadius: 16, padding: '1.25rem' }}>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'JetBrains Mono,monospace', fontSize: '0.65rem', color: '#4a6080', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                                🏅 BADGES EARNED
                            </div>
                            {member.badges.length === 0 ? (
                                <p style={{ color: '#4a6080', fontSize: '0.8rem' }}>No badges yet — join an event!</p>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                    {member.badges.map(b => (
                                        <div key={b} style={{ background: 'rgba(0,200,255,0.05)', border: '1px solid rgba(0,200,255,0.1)', borderRadius: 10, padding: '0.6rem 0.85rem', display: 'flex', alignItems: 'center', gap: 10 }}>
                                            <span style={{ fontSize: '1.1rem' }}>🏆</span>
                                            <div>
                                                <div style={{ color: '#f0f6ff', fontSize: '0.82rem', fontWeight: 600 }}>{b}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* ── RIGHT COLUMN ── */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                        {/* Skills */}
                        <div style={{ background: 'rgba(8,20,40,0.8)', border: '1px solid rgba(0,200,255,0.12)', borderRadius: 20, padding: '1.75rem' }}>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'JetBrains Mono,monospace', fontSize: '0.65rem', color: '#4a6080', letterSpacing: '0.1em', marginBottom: '1.25rem' }}>
                                ⚡ SKILLS
                            </div>
                            {member.skills.length === 0 ? (
                                <p style={{ color: '#4a6080', fontSize: '0.85rem' }}>No skills added yet.</p>
                            ) : (
                                member.skills.map(s => <SkillBar key={s.name} name={s.name} level={s.level} />)
                            )}
                        </div>

                        {/* Events */}
                        <div style={{ background: 'rgba(8,20,40,0.8)', border: '1px solid rgba(0,200,255,0.12)', borderRadius: 20, padding: '1.75rem' }}>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'JetBrains Mono,monospace', fontSize: '0.65rem', color: '#4a6080', letterSpacing: '0.1em', marginBottom: '1.25rem' }}>
                                📅 EVENTS PARTICIPATED
                            </div>
                            {member.eventsParticipated.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎯</div>
                                    <p style={{ color: '#4a6080', fontSize: '0.85rem', marginBottom: '1rem' }}>No events yet. Join your first event!</p>
                                    <Link href="/events" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'linear-gradient(135deg,#00c8ff,#0072ff)', borderRadius: 10, padding: '0.55rem 1.4rem', color: '#fff', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'none', fontFamily: 'Inter,sans-serif' }}>Browse Events →</Link>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                    {member.eventsParticipated.map(ev => (
                                        <div key={ev} style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(0,200,255,0.04)', border: '1px solid rgba(0,200,255,0.1)', borderRadius: 12, padding: '0.75rem 1rem' }}>
                                            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,rgba(0,200,255,0.15),rgba(155,92,246,0.15))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', flexShrink: 0 }}>📅</div>
                                            <span style={{ color: '#f0f6ff', fontSize: '0.85rem', fontWeight: 600 }}>{ev}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Other members */}
                        {others.length > 0 && (
                            <div style={{ background: 'rgba(8,20,40,0.8)', border: '1px solid rgba(0,200,255,0.12)', borderRadius: 20, padding: '1.75rem' }}>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'JetBrains Mono,monospace', fontSize: '0.65rem', color: '#4a6080', letterSpacing: '0.1em', marginBottom: '1.25rem' }}>
                                    👥 OTHER MEMBERS
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                    {others.map((m, i) => (
                                        <Link key={m.id} href={`/profile/${m.id}`} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '0.6rem 0.75rem', borderRadius: 12, background: 'rgba(0,200,255,0.03)', border: '1px solid rgba(0,200,255,0.08)', textDecoration: 'none', transition: 'all 0.2s' }}
                                            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(0,200,255,0.07)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,200,255,0.2)'; }}
                                            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(0,200,255,0.03)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,200,255,0.08)'; }}>
                                            <div style={{ width: 40, height: 40, borderRadius: '50%', background: getGrad(m.name, parseInt(m.id.slice(-2)) || i), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Orbitron,monospace', fontWeight: 900, color: '#fff', fontSize: '0.7rem', flexShrink: 0 }}>
                                                {m.name.split(' ').map((w: string) => w[0]).join('')}
                                            </div>
                                            <div style={{ flex: 1, minWidth: 0 }}>
                                                <div style={{ color: '#f0f6ff', fontSize: '0.82rem', fontWeight: 600 }}>{m.name}</div>
                                                <div style={{ color: '#4a6080', fontSize: '0.68rem', fontFamily: 'JetBrains Mono,monospace' }}>@{m.username} · {m.points.toLocaleString()} pts</div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
