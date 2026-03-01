'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { events, Event, EventCategory, EventStatus } from '@/data/events';
import { formatDate, formatTime } from '@/utils/formatters';

const CAT_BADGE: Record<EventCategory, string> = { Hackathon: 'badge-orange', Workshop: 'badge-green', CTF: 'badge-red', Conference: 'badge-cyan' };
const STATUS_CFG: Record<EventStatus, { cls: string; label: string; bar: string }> = {
    live: { cls: 'badge-red', label: '● LIVE', bar: 'linear-gradient(90deg,#f87171,#f43f5e)' },
    upcoming: { cls: 'badge-cyan', label: '◷ Upcoming', bar: 'linear-gradient(90deg,#00c8ff,#3b82f6)' },
    past: { cls: 'badge-slate', label: '✓ Completed', bar: 'linear-gradient(90deg,#4a6080,#334155)' },
};

function Countdown({ date }: { date: string }) {
    const calc = useCallback(() => {
        const d = Math.max(0, new Date(date).getTime() - Date.now());
        return { d: Math.floor(d / 86400000), h: Math.floor((d % 86400000) / 3600000), m: Math.floor((d % 3600000) / 60000), s: Math.floor((d % 60000) / 1000) };
    }, [date]);
    const [t, setT] = useState(calc);
    useEffect(() => { const id = setInterval(() => setT(calc()), 1000); return () => clearInterval(id); }, [calc]);
    return (
        <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
            {Object.entries(t).map(([u, v]) => (
                <div key={u} style={{ textAlign: 'center', background: 'rgba(0,200,255,0.07)', border: '1px solid rgba(0,200,255,0.2)', borderRadius: 8, padding: '4px 8px', minWidth: 38 }}>
                    <div className="font-cyber font-bold text-cyan" style={{ fontSize: '0.9rem' }}>{String(v).padStart(2, '0')}</div>
                    <div className="text-dim font-code" style={{ fontSize: '0.55rem', textTransform: 'uppercase' }}>{u}</div>
                </div>
            ))}
        </div>
    );
}

function EventModal({ ev, onClose, onReg }: { ev: Event; onClose: () => void; onReg: () => void }) {
    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-box" style={{ width: '100%', maxWidth: 640 }} onClick={e => e.stopPropagation()}>
                <div style={{ height: 4, background: STATUS_CFG[ev.status].bar, borderRadius: '20px 20px 0 0' }} />
                <div className="p-8">
                    <button onClick={onClose} style={{ position: 'absolute', top: 20, right: 20, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#94a3b8', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', cursor: 'pointer' }}>×</button>
                    <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
                        <span className={`badge ${CAT_BADGE[ev.category]}`}>{ev.category}</span>
                        <span className={`badge ${STATUS_CFG[ev.status].cls}`}>{STATUS_CFG[ev.status].label}</span>
                    </div>
                    <h2 className="font-cyber font-bold mb-3" style={{ fontSize: '1.5rem', color: '#f0f6ff' }}>{ev.title}</h2>
                    <p className="text-mute mb-5 leading-relaxed" style={{ fontSize: '0.9rem' }}>{ev.longDescription}</p>
                    <div className="grid-2 gap-3 mb-5">
                        {[['📅 Date', formatDate(ev.date)], ['⏰ Time', formatTime(ev.date)], ['📍 Location', ev.location], ['👥 Participants', `${ev.participants}/${ev.maxParticipants}`], ...(ev.prize ? [['🏆 Prize Pool', ev.prize]] : []), ['🎫 Organizer', ev.organizer]].map(([l, v]) => (
                            <div key={l} style={{ background: 'rgba(0,200,255,0.04)', border: '1px solid var(--border)', borderRadius: 10, padding: '0.75rem 1rem' }}>
                                <div className="text-dim font-code" style={{ fontSize: '0.65rem', marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{l}</div>
                                <div className="text-sm font-semibold" style={{ color: l.includes('Prize') ? '#34d399' : '#f0f6ff' }}>{v}</div>
                            </div>
                        ))}
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                        {ev.tags.map(t => <span key={t} className="badge badge-slate">{t}</span>)}
                    </div>
                    {ev.status !== 'past' && (
                        <button onClick={onReg} className="btn btn-primary btn-lg w-full">
                            {ev.status === 'live' ? '⚡ Join Now — Event is Live' : '📝 Register for Event'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

function SuccessModal({ ev, onClose }: { ev: Event; onClose: () => void }) {
    return (
        <div className="modal-backdrop">
            <div className="modal-box p-10 text-center" style={{ maxWidth: 420, width: '100%' }}>
                <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🎉</div>
                <h2 className="font-cyber font-bold text-grad" style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>You&apos;re Registered!</h2>
                <p className="text-mute mb-2">Successfully registered for</p>
                <p className="font-semibold text-cyan mb-6" style={{ fontSize: '1rem' }}>{ev.title}</p>
                <button onClick={onClose} className="btn btn-primary btn-lg">Done</button>
            </div>
        </div>
    );
}

export default function EventsPage() {
    const [tab, setTab] = useState<EventStatus>('live');
    const [selected, setSelected] = useState<Event | null>(null);
    const [success, setSuccess] = useState<Event | null>(null);
    const [registered, setRegistered] = useState<Set<string>>(new Set());
    const filtered = events.filter(e => e.status === tab);
    const counts = { live: events.filter(e => e.status === 'live').length, upcoming: events.filter(e => e.status === 'upcoming').length, past: events.filter(e => e.status === 'past').length };

    const doRegister = (ev: Event) => { setRegistered(p => new Set([...p, ev.id])); setSelected(null); setSuccess(ev); };

    return (
        <div style={{ minHeight: '100vh', padding: '6rem 0 4rem' }}>
            <div className="page-wrap">
                {/* Header */}
                <div className="mb-12">
                    <div className="section-label">Module 02</div>
                    <h1 className="font-cyber font-black" style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', color: '#f0f6ff', marginBottom: '0.5rem' }}>
                        Events <span className="text-grad">Hub</span>
                    </h1>
                    <p className="text-mute text-lg">Hackathons · CTFs · Workshops · Conferences</p>
                </div>

                {/* Tabs */}
                <div className="flex gap-3 mb-10" style={{ flexWrap: 'wrap' }}>
                    {(['live', 'upcoming', 'past'] as EventStatus[]).map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: 8,
                                padding: '0.55rem 1.4rem', borderRadius: 999, fontWeight: 600, fontSize: '0.85rem',
                                transition: 'all 0.2s', cursor: 'pointer', fontFamily: 'Inter,sans-serif',
                                background: tab === t ? (t === 'live' ? 'rgba(244,63,94,0.15)' : t === 'upcoming' ? 'rgba(0,200,255,0.12)' : 'rgba(100,116,139,0.1)') : 'rgba(255,255,255,0.04)',
                                border: `1px solid ${tab === t ? (t === 'live' ? 'rgba(244,63,94,0.5)' : t === 'upcoming' ? 'rgba(0,200,255,0.4)' : 'rgba(100,116,139,0.3)') : 'rgba(255,255,255,0.08)'}`,
                                color: tab === t ? (t === 'live' ? '#f87171' : t === 'upcoming' ? '#00c8ff' : '#94a3b8') : '#64748b',
                            }}>
                            <span style={{ width: 7, height: 7, borderRadius: '50%', display: 'inline-block', background: t === 'live' ? '#f43f5e' : t === 'upcoming' ? '#00c8ff' : '#64748b', animation: t === 'live' ? 'pulse-dot 1.2s ease-in-out infinite' : 'none' }} />
                            <span className="capitalize">{t === 'live' ? 'Live' : t.charAt(0).toUpperCase() + t.slice(1)}</span>
                            <span style={{ background: 'rgba(255,255,255,0.06)', padding: '1px 8px', borderRadius: 999, fontSize: '0.7rem' }}>{counts[t]}</span>
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid-auto-3" style={{ gap: '1.25rem' }}>
                    {filtered.map(ev => (
                        <div key={ev.id} className="card" style={{ overflow: 'hidden', cursor: 'pointer' }} onClick={() => setSelected(ev)}>
                            <div style={{ height: 3, background: STATUS_CFG[ev.status].bar }} />
                            <div className="p-6">
                                <div className="flex-between mb-4">
                                    <span className={`badge ${CAT_BADGE[ev.category]}`}>{ev.category}</span>
                                    <span className={`badge ${STATUS_CFG[ev.status].cls}`}>{STATUS_CFG[ev.status].label}</span>
                                </div>
                                <h3 className="font-cyber font-bold mb-2 line-clamp-2" style={{ color: '#f0f6ff', fontSize: '0.95rem', lineHeight: 1.4 }}>{ev.title}</h3>
                                <p className="text-mute text-sm mb-4 line-clamp-2 leading-relaxed">{ev.description}</p>

                                <div className="flex-col gap-2 mb-4">
                                    {[['📅', formatDate(ev.date)], ['📍', ev.location], ['👥', `${ev.participants}/${ev.maxParticipants}`]].map(([icon, val]) => (
                                        <div key={val} className="flex gap-2 text-sm" style={{ alignItems: 'center', color: '#64748b' }}>
                                            <span>{icon}</span><span style={{ color: '#94a3b8' }}>{val}</span>
                                        </div>
                                    ))}
                                    {ev.prize && <div className="flex gap-2 text-sm" style={{ alignItems: 'center' }}><span>🏆</span><span style={{ color: '#34d399', fontWeight: 600 }}>{ev.prize}</span></div>}
                                </div>

                                {/* Progress */}
                                <div className="progress-track mb-4">
                                    <div className="progress-fill" style={{ width: `${Math.min(100, (ev.participants / ev.maxParticipants) * 100)}%` }} />
                                </div>

                                {ev.status === 'upcoming' && (
                                    <div className="mb-4">
                                        <div className="font-code text-dim mb-1" style={{ fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Starts in:</div>
                                        <Countdown date={ev.date} />
                                    </div>
                                )}

                                <div className="flex gap-2" style={{ marginTop: 'auto' }}>
                                    <button className="btn btn-ghost btn-sm flex-1" onClick={e => { e.stopPropagation(); setSelected(ev); }}>Details</button>
                                    {ev.status !== 'past' && (
                                        <button
                                            className={`btn btn-sm flex-1 ${registered.has(ev.id) ? '' : 'btn-primary'}`}
                                            style={registered.has(ev.id) ? { background: 'rgba(16,185,129,0.15)', color: '#34d399', border: '1px solid rgba(16,185,129,0.3)' } : {}}
                                            onClick={e => { e.stopPropagation(); if (!registered.has(ev.id)) doRegister(ev); }}>
                                            {registered.has(ev.id) ? '✓ Registered' : 'Register'}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selected && <EventModal ev={selected} onClose={() => setSelected(null)} onReg={() => doRegister(selected)} />}
            {success && <SuccessModal ev={success} onClose={() => setSuccess(null)} />}
        </div>
    );
}
