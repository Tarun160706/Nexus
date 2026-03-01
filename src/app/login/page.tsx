'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const { login } = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState('aryan@cyberai.com');
    const [password, setPassword] = useState('password123');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(''); setLoading(true);
        const ok = await login(email, password);
        setLoading(false);
        if (ok) router.push('/');
        else setError('Invalid credentials. Try aryan@cyberai.com / password123');
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1.25rem', position: 'relative', overflow: 'hidden' }}>
            {/* Orbs */}
            <div className="orb orb-cyan" style={{ width: 500, height: 500, top: '-20%', left: '-10%', opacity: 0.4 }} />
            <div className="orb orb-purple" style={{ width: 400, height: 400, bottom: '-15%', right: '-5%', opacity: 0.35 }} />

            <div style={{ width: '100%', maxWidth: 440, background: 'rgba(5,12,26,0.92)', border: '1px solid rgba(0,200,255,0.2)', borderRadius: 'var(--r-2xl)', padding: '2.5rem', position: 'relative', boxShadow: '0 25px 80px rgba(0,0,0,0.6), 0 0 60px rgba(0,200,255,0.07)', backdropFilter: 'blur(24px)' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg,#00c8ff,#9b5cf6,#f43f5e)', borderRadius: 'var(--r-2xl) var(--r-2xl) 0 0' }} />

                {/* Logo */}
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ width: 56, height: 56, borderRadius: 16, background: 'linear-gradient(135deg,#00c8ff,#9b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Orbitron,monospace', fontWeight: 900, color: '#fff', fontSize: '1.1rem', margin: '0 auto 1rem', boxShadow: '0 0 30px rgba(0,200,255,0.4)' }}>CN</div>
                    <h1 className="font-cyber font-bold" style={{ fontSize: '1.5rem', background: 'linear-gradient(120deg,#00c8ff,#9b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 6 }}>Welcome Back</h1>
                    <p style={{ color: '#64748b', fontSize: '0.85rem' }}>Sign in to your CyberAI Nexus account</p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label className="input-label">Email Address</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="input" placeholder="you@cyberai.com" />
                    </div>
                    <div>
                        <label className="input-label">Password</label>
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="input" placeholder="••••••••" />
                    </div>

                    {error && (
                        <div style={{ background: 'rgba(244,63,94,0.08)', border: '1px solid rgba(244,63,94,0.3)', borderRadius: 10, padding: '0.65rem 1rem', color: '#f87171', fontSize: '0.8rem' }}>{error}</div>
                    )}

                    <div style={{ background: 'rgba(0,200,255,0.05)', border: '1px solid rgba(0,200,255,0.15)', borderRadius: 10, padding: '0.65rem 1rem', fontSize: '0.75rem', color: '#64748b' }}>
                        💡 Demo: <span style={{ color: '#00c8ff', fontFamily: 'JetBrains Mono,monospace' }}>aryan@cyberai.com</span> / <span style={{ color: '#00c8ff', fontFamily: 'JetBrains Mono,monospace' }}>password123</span>
                    </div>

                    <button type="submit" disabled={loading}
                        style={{ marginTop: '0.5rem', width: '100%', background: loading ? 'rgba(0,200,255,0.25)' : 'linear-gradient(135deg,#00c8ff,#0072ff)', border: 'none', borderRadius: 12, padding: '0.8rem', color: '#fff', fontWeight: 700, fontFamily: 'Inter,sans-serif', fontSize: '0.95rem', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1, transition: 'all 0.25s', boxShadow: loading ? 'none' : '0 4px 20px rgba(0,200,255,0.35)' }}>
                        {loading ? '⚡ Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#4a6080', marginTop: '1.5rem' }}>
                    No account?{' '}
                    <Link href="/signup" style={{ color: '#00c8ff', fontWeight: 600, textDecoration: 'none' }}>Create one free</Link>
                </p>
            </div>
        </div>
    );
}
