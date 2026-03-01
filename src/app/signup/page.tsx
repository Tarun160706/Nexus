'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
    const { signup } = useAuth();
    const router = useRouter();
    const [form, setForm] = useState({ name: '', username: '', email: '', password: '', confirm: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, [k]: e.target.value }));

    const handleSubmit = async (ev: React.FormEvent) => {
        ev.preventDefault();
        if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
        if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
        setError(''); setLoading(true);
        const ok = await signup(form.name, form.username, form.email, form.password);
        setLoading(false);
        if (!ok) { setError('Email already registered. Try logging in.'); return; }
        // Redirect to the newly created user's profile
        const stored = localStorage.getItem('cyberai_user');
        const newId = stored ? JSON.parse(stored).id : null;
        router.push(newId ? `/profile/${newId}` : '/');
    };

    const fields = [
        { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your Name' },
        { key: 'username', label: 'Username / Handle', type: 'text', placeholder: 'your_handle' },
        { key: 'email', label: 'Email Address', type: 'email', placeholder: 'you@cyberai.com' },
        { key: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
        { key: 'confirm', label: 'Confirm Password', type: 'password', placeholder: '••••••••' },
    ];

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1.25rem', position: 'relative', overflow: 'hidden' }}>
            <div className="orb orb-purple" style={{ width: 500, height: 500, top: '-20%', right: '-10%', opacity: 0.35 }} />
            <div className="orb orb-cyan" style={{ width: 400, height: 400, bottom: '-15%', left: '-5%', opacity: 0.3 }} />

            <div style={{ width: '100%', maxWidth: 460, background: 'rgba(5,12,26,0.92)', border: '1px solid rgba(155,92,246,0.2)', borderRadius: 'var(--r-2xl)', padding: '2.5rem', position: 'relative', boxShadow: '0 25px 80px rgba(0,0,0,0.6), 0 0 60px rgba(155,92,246,0.08)', backdropFilter: 'blur(24px)' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg,#9b5cf6,#00c8ff,#f43f5e)', borderRadius: 'var(--r-2xl) var(--r-2xl) 0 0' }} />

                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ width: 56, height: 56, borderRadius: 16, background: 'linear-gradient(135deg,#9b5cf6,#00c8ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', margin: '0 auto 1rem', boxShadow: '0 0 30px rgba(155,92,246,0.4)' }}>🚀</div>
                    <h1 className="font-cyber font-bold" style={{ fontSize: '1.5rem', background: 'linear-gradient(120deg,#9b5cf6,#00c8ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 6 }}>Join the Nexus</h1>
                    <p style={{ color: '#64748b', fontSize: '0.85rem' }}>Create your free CyberAI Nexus account</p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                    {fields.map(f => (
                        <div key={f.key}>
                            <label className="input-label">{f.label}</label>
                            <input type={f.type} value={form[f.key as keyof typeof form]} onChange={set(f.key)} required placeholder={f.placeholder} className="input" />
                        </div>
                    ))}

                    {error && (
                        <div style={{ background: 'rgba(244,63,94,0.08)', border: '1px solid rgba(244,63,94,0.3)', borderRadius: 10, padding: '0.65rem 1rem', color: '#f87171', fontSize: '0.8rem' }}>{error}</div>
                    )}

                    <button type="submit" disabled={loading}
                        style={{ marginTop: '0.5rem', width: '100%', background: loading ? 'rgba(155,92,246,0.25)' : 'linear-gradient(135deg,#9b5cf6,#7c3aed)', border: 'none', borderRadius: 12, padding: '0.8rem', color: '#fff', fontWeight: 700, fontFamily: 'Inter,sans-serif', fontSize: '0.95rem', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1, transition: 'all 0.25s', boxShadow: loading ? 'none' : '0 4px 20px rgba(155,92,246,0.4)' }}>
                        {loading ? '⚡ Creating account...' : '🚀 Create Free Account'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#4a6080', marginTop: '1.5rem' }}>
                    Already a member?{' '}
                    <Link href="/login" style={{ color: '#c084fc', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
                </p>
            </div>
        </div>
    );
}
