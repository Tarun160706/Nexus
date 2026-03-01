'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const NAV_LINKS = [
    { href: '/', label: 'Home' },
    { href: '/events', label: 'Events' },
    { href: '/teams', label: 'Teams' },
    { href: '/leaderboard', label: 'Leaderboard' },
    { href: '/feed', label: 'Feed' },
    { href: '/ai-analyzer', label: 'AI Analyzer' },
];

export default function Navbar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', fn);
        return () => window.removeEventListener('scroll', fn);
    }, []);

    return (
        <>
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="page-wrap w-full flex-between">
                    {/* Logo */}
                    <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }} className="transition">
                        <div style={{
                            width: 36, height: 36, borderRadius: 10,
                            background: 'linear-gradient(135deg, #00c8ff, #9b5cf6)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 12, fontWeight: 900, color: '#fff', fontFamily: 'Orbitron,monospace',
                            boxShadow: '0 0 18px rgba(0,200,255,0.5)',
                        }}>CN</div>
                        <span className="font-cyber text-sm font-bold text-grad hide-mobile">CyberAI Nexus</span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="flex gap-2 hide-mobile" style={{ alignItems: 'center' }}>
                        {NAV_LINKS.map(l => (
                            <Link key={l.href} href={l.href}
                                className={`nav-link ${pathname === l.href ? 'active' : ''}`}>
                                {l.label}
                            </Link>
                        ))}
                    </div>

                    {/* Auth */}
                    <div className="flex gap-3 hide-mobile" style={{ alignItems: 'center' }}>
                        {user ? (
                            <>
                                <Link href={`/profile/${user.id}`} className="flex gap-2 transition" style={{ alignItems: 'center', textDecoration: 'none' }}>
                                    <div className="avatar avatar-sm" style={{ background: 'linear-gradient(135deg,#00c8ff,#9b5cf6)', fontSize: 10 }}>
                                        {user.name.charAt(0)}
                                    </div>
                                    <span className="text-sm text-mute">{user.name.split(' ')[0]}</span>
                                </Link>
                                <button onClick={logout} className="btn btn-ghost btn-sm">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="btn btn-ghost btn-sm">Login</Link>
                                <Link href="/signup" className="btn btn-primary btn-sm">Join Now</Link>
                            </>
                        )}
                    </div>

                    {/* Mobile toggle */}
                    <button onClick={() => setMobileOpen(!mobileOpen)} className="show-mobile" aria-label="Menu"
                        style={{ background: 'rgba(0,200,255,0.08)', border: '1px solid rgba(0,200,255,0.2)', borderRadius: 8, padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 5 }}>
                        {[0, 1, 2].map(i => (
                            <span key={i} style={{
                                display: 'block', width: 20, height: 2, background: '#00c8ff', borderRadius: 2,
                                transition: 'all 0.3s',
                                transform: mobileOpen && i === 0 ? 'rotate(45deg) translate(5px,5px)' : mobileOpen && i === 2 ? 'rotate(-45deg) translate(5px,-5px)' : 'none',
                                opacity: mobileOpen && i === 1 ? 0 : 1,
                            }} />
                        ))}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div style={{ position: 'absolute', top: 64, left: 0, right: 0, background: 'rgba(2,8,20,0.97)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(0,200,255,0.1)', padding: '1rem 1.25rem' }}>
                        <div className="flex-col gap-2">
                            {NAV_LINKS.map(l => (
                                <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                                    className={`nav-link ${pathname === l.href ? 'active' : ''}`} style={{ width: '100%' }}>
                                    {l.label}
                                </Link>
                            ))}
                            <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.75rem', marginTop: '0.5rem', display: 'flex', gap: '0.75rem' }}>
                                {user
                                    ? <>
                                        <Link href={`/profile/${user.id}`} onClick={() => setMobileOpen(false)} className="btn btn-ghost btn-sm">👤 My Profile</Link>
                                        <button onClick={logout} className="btn btn-ghost btn-sm">Logout</button>
                                    </>
                                    : <>
                                        <Link href="/login" onClick={() => setMobileOpen(false)} className="btn btn-ghost btn-sm">Login</Link>
                                        <Link href="/signup" onClick={() => setMobileOpen(false)} className="btn btn-primary btn-sm">Join</Link>
                                    </>
                                }
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
}
