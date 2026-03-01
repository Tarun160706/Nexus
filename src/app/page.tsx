'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

/* ══════════════════════════════════════════════════════════
   IRON MAN FULLSCREEN INTRO OVERLAY
   Timeline:
   0ms   → Black screen (overlay visible)
   300ms → Power surge flash #1
   600ms → Power surge flash #2
   1000ms→ "CyberAI" SLAMS from off-screen LEFT
   1500ms→ "Nexus" SLAMS from off-screen RIGHT
   2000ms→ Impact shockwave + screen white-flash
   2500ms→ Glitch settle
   3200ms→ Overlay fades out → hero revealed
══════════════════════════════════════════════════════════ */
function IronManIntro({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  // 0=dark, 1=flash1, 2=flash2, 3=cyberai, 4=nexus, 5=impact, 6=glitch, 7=fadeout

  useEffect(() => {
    const times = [300, 600, 1000, 1550, 2050, 2450, 3000];
    const timers = times.map((t, i) => setTimeout(() => setStep(i + 1), t));
    const done = setTimeout(onDone, 3600);
    return () => { timers.forEach(clearTimeout); clearTimeout(done); };
  }, [onDone]);

  const glitching = step === 6;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexDirection: 'column',
      background: step === 5 ? '#fff' : 'radial-gradient(ellipse at center, #020c1e 0%, #000 100%)',
      overflow: 'hidden',
      transition: step === 5 ? 'background 0.05s' : 'background 0.08s',
      animation: step === 7 ? 'im-overlay-out 0.65s cubic-bezier(.7,0,1,1) forwards' : 'none',
      pointerEvents: step >= 7 ? 'none' : 'all',
    }}>

      {/* Scanline grid overlay */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,200,255,0.015) 3px, rgba(0,200,255,0.015) 4px)', pointerEvents: 'none' }} />

      {/* Power surge flash overlays */}
      {step === 1 && (
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(0,200,255,0.7) 0%, rgba(155,92,246,0.4) 50%, transparent 80%)', animation: 'im-surge 0.25s ease-out forwards', pointerEvents: 'none', zIndex: 2 }} />
      )}
      {step === 2 && (
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(0,200,255,0.9) 0%, rgba(0,100,255,0.5) 40%, transparent 70%)', animation: 'im-surge 0.3s ease-out forwards', pointerEvents: 'none', zIndex: 2 }} />
      )}

      {/* Corner sparks (just decorative lines) */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: step >= 2 ? 'linear-gradient(90deg,transparent,#00c8ff,rgba(0,200,255,0.5),#00c8ff,transparent)' : 'transparent', boxShadow: '0 0 20px #00c8ff', transition: 'all 0.3s' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: step >= 2 ? 'linear-gradient(90deg,transparent,#9b5cf6,rgba(155,92,246,0.5),#9b5cf6,transparent)' : 'transparent', boxShadow: '0 0 20px #9b5cf6', transition: 'all 0.3s' }} />

      {/* The actual massive title */}
      <div style={{ position: 'relative', textAlign: 'center', overflow: 'visible' }}>

        {/* "CyberAI" — crashes from LEFT once step >= 3 */}
        <div style={{
          fontSize: 'clamp(4rem,14vw,10rem)',
          fontFamily: 'Orbitron, monospace',
          fontWeight: 900,
          lineHeight: 1,
          background: 'linear-gradient(120deg,#00c8ff 0%,#9b5cf6 55%,#f43f5e 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: glitching ? 'drop-shadow(-4px 0 #f43f5e) drop-shadow(4px 0 #00c8ff)' : step >= 4 ? 'drop-shadow(0 0 30px rgba(0,200,255,0.8))' : 'none',
          transform: step < 3 ? 'translateX(-110vw) skewX(15deg)' : 'translateX(0) skewX(0)',
          transition: step === 3
            ? 'transform 0.45s cubic-bezier(.16,1,.3,1), filter 0.3s'
            : 'filter 0.3s',
          opacity: step >= 3 ? 1 : 0,
          willChange: 'transform',
          marginBottom: 8,
          letterSpacing: '-0.02em',
          display: 'block',
        }}>
          CyberAI
        </div>

        {/* "Nexus" — crashes from RIGHT once step >= 4 */}
        <div style={{
          fontSize: 'clamp(4rem,14vw,10rem)',
          fontFamily: 'Orbitron, monospace',
          fontWeight: 900,
          lineHeight: 1,
          color: '#f0f6ff',
          textShadow: glitching ? '-4px 0 #f43f5e, 4px 0 #00c8ff, 0 0 60px rgba(240,246,255,0.9)' : step >= 5 ? '0 0 60px rgba(240,246,255,0.5), 0 0 100px rgba(0,200,255,0.3)' : 'none',
          transform: step < 4 ? 'translateX(110vw) skewX(-15deg)' : 'translateX(0) skewX(0)',
          transition: step === 4
            ? 'transform 0.45s cubic-bezier(.16,1,.3,1), text-shadow 0.3s'
            : 'text-shadow 0.3s',
          opacity: step >= 4 ? 1 : 0,
          willChange: 'transform',
          letterSpacing: '-0.02em',
          display: 'block',
        }}>
          Nexus
        </div>

        {/* Tagline — appears after impact */}
        {step >= 6 && (
          <div style={{
            marginTop: '1.5rem',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 'clamp(0.9rem,2vw,1.3rem)',
            color: '#00c8ff',
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            textShadow: '0 0 20px rgba(0,200,255,0.8)',
            animation: 'im-tagline-in 0.6s ease-out forwards',
          }}>
            The Digital HQ of AI × Cybersecurity
          </div>
        )}
      </div>

      {/* Impact shockwave ring (centred) */}
      {step === 5 && (
        <>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 20, height: 20, borderRadius: '50%', border: '4px solid #00c8ff', boxShadow: '0 0 40px #00c8ff, 0 0 80px rgba(0,200,255,0.5)', animation: 'im-shockwave 0.7s ease-out forwards', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 20, height: 20, borderRadius: '50%', border: '2px solid #9b5cf6', animation: 'im-shockwave 0.9s ease-out 0.1s forwards', pointerEvents: 'none' }} />
        </>
      )}

      {/* Scanline sweep */}
      {step === 5 && (
        <div style={{ position: 'absolute', left: 0, right: 0, height: 4, background: 'linear-gradient(90deg,transparent,#00c8ff,#fff,#00c8ff,transparent)', boxShadow: '0 0 30px #00c8ff, 0 0 60px rgba(0,200,255,0.5)', animation: 'im-scanline 0.5s ease-in forwards', top: 0, pointerEvents: 'none' }} />
      )}
    </div>
  );
}

/* ── Particle Canvas ─────────────────────────────────────── */
function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
    resize(); window.addEventListener('resize', resize);
    const pts = Array.from({ length: 80 }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.6 + 0.5, col: Math.random() > 0.55 ? '#9b5cf6' : '#00c8ff',
    }));
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > c.width) p.vx *= -1;
        if (p.y < 0 || p.y > c.height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.col; ctx.globalAlpha = 0.65; ctx.fill(); ctx.globalAlpha = 1;
      });
      pts.forEach((a, i) => pts.slice(i + 1).forEach(b => {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = '#00c8ff'; ctx.lineWidth = 0.4;
          ctx.globalAlpha = 0.1 * (1 - d / 120); ctx.stroke(); ctx.globalAlpha = 1;
        }
      }));
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />;
}

/* ── Counter ─────────────────────────────────────────────── */
function Counter({ end, suffix = '' }: { end: number; suffix?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let cur = 0; const step = end / (1800 / 16);
    const t = setInterval(() => { cur = Math.min(cur + step, end); setN(Math.floor(cur)); if (cur >= end) clearInterval(t); }, 16);
    return () => clearInterval(t);
  }, [end]);
  return <>{n.toLocaleString()}{suffix}</>;
}

/* ── Typewriter ──────────────────────────────────────────── */
function Typewriter({ text, delay = 0 }: { text: string; delay?: number }) {
  const [shown, setShown] = useState('');
  useEffect(() => {
    const start = setTimeout(() => {
      let i = 0;
      const t = setInterval(() => {
        setShown(text.slice(0, ++i));
        if (i >= text.length) clearInterval(t);
      }, 50);
      return () => clearInterval(t);
    }, delay);
    return () => clearTimeout(start);
  }, [text, delay]);
  return <span>{shown}<span style={{ animation: shown.length < text.length ? 'pulse-dot 0.6s infinite' : 'none', display: 'inline-block', color: '#00c8ff' }}>{shown.length < text.length ? '|' : ''}</span></span>;
}

const STATS = [
  { end: 1247, suffix: '+', label: 'Active Members', icon: '👥', color: '#00c8ff' },
  { end: 48, suffix: '', label: 'Events Hosted', icon: '📅', color: '#9b5cf6' },
  { end: 156, suffix: '', label: 'Active Teams', icon: '⚔️', color: '#f43f5e' },
  { end: 98430, suffix: '+', label: 'Points Awarded', icon: '⭐', color: '#f59e0b' },
];

const TICKER = [
  '🔴 LIVE · CyberAI CTF Championship — 342 participants active',
  '⚡ LIVE · AI Security Workshop: LLM Prompt Injection',
  '📅 UPCOMING · HackFest 2026 — Registration Open · March 20',
  '🏆 Aryan Sharma leads with 12,450 pts',
  '🔔 New Team: Binary Wolves — Join requests open',
  '📢 Blockchain Security Deep Dive · Early Bird ends March 10',
];

const MODULES = [
  { icon: '📅', title: 'Events Hub', desc: 'Live CTFs, hackathons & workshops. Filter by status, register in one click.', href: '/events', from: '#00c8ff', to: '#0072ff' },
  { icon: '⚔️', title: 'Team Builder', desc: 'Form squads. Leader dashboard to approve joins and track rank.', href: '/teams', from: '#9b5cf6', to: '#7c3aed' },
  { icon: '🏆', title: 'Leaderboard', desc: 'Dynamic ranking by points. Gold podium, badges, live transitions.', href: '/leaderboard', from: '#f59e0b', to: '#d97706' },
  { icon: '💬', title: 'Community Feed', desc: 'Post, like, comment. Get AI-generated replies. Filter by tech tags.', href: '/feed', from: '#10b981', to: '#059669' },
  { icon: '🤖', title: 'AI Threat Analyzer', desc: 'Paste code — AI scans for vulnerabilities with CVSS scores & CVEs.', href: '/ai-analyzer', from: '#f43f5e', to: '#e11d48' },
  { icon: '👤', title: 'Member Profiles', desc: 'Showcase skills, badges, and event history. Track profile completion.', href: '/profile/1', from: '#8b5cf6', to: '#6d28d9' },
];

const FEATURES = [
  { icon: '🛡️', title: 'Real CTF Challenges', body: 'Participate in live Capture The Flag competitions with real cash prizes and certificate rewards.' },
  { icon: '🤖', title: 'AI-Powered Tools', body: 'Get AI-generated security replies, vulnerability scanning, and intelligent threat analysis built right in.' },
  { icon: '🏆', title: 'Ranked Leaderboards', body: 'Earn points for every event, post, and team win. Compete globally and show off your badge collection.' },
  { icon: '👥', title: 'Elite Team Formation', body: 'Build or join a team of up to 4. Leaders control who gets in. Collaborate to climb the team rankings.' },
  { icon: '📚', title: 'Knowledge Feed', body: 'Share research, CTF writeups, and security insights. Upvote community discoveries and build your rep.' },
  { icon: '🎓', title: 'Skill Verification', body: 'Earn verifiable badges like Cyber Defender, AI Architect, and CTF Champion to prove your expertise.' },
];

const MEMBERS = [
  { name: 'Aryan Sharma', handle: 'aryan_sec', role: 'Cyber Researcher', pts: 12450, badges: ['🛡️', '🏆', '🤖'], grad: 'linear-gradient(135deg,#00c8ff,#0072ff)' },
  { name: 'Priya Menon', handle: 'priya_ml', role: 'AI/ML Engineer', pts: 10890, badges: ['🤖', '🧠'], grad: 'linear-gradient(135deg,#9b5cf6,#7c3aed)' },
  { name: 'Rahul Verma', handle: 'rahul_ctf', role: 'Bug Hunter', pts: 9750, badges: ['🐛', '🏆'], grad: 'linear-gradient(135deg,#f43f5e,#e11d48)' },
  { name: 'Sneha Patel', handle: 'sneha_cloud', role: 'Cloud Security', pts: 8920, badges: ['🛡️'], grad: 'linear-gradient(135deg,#10b981,#059669)' },
];

const EVENTS_PREVIEW = [
  { name: 'CyberAI CTF Championship', cat: 'CTF', status: 'live', participants: 342, prize: '₹50,000', color: '#f43f5e' },
  { name: 'AI Security Workshop: LLM Attacks', cat: 'Workshop', status: 'live', participants: 89, prize: 'Certificate', color: '#10b981' },
  { name: 'HackFest 2026', cat: 'Hackathon', status: 'upcoming', participants: 0, prize: '₹1,00,000', color: '#9b5cf6' },
];

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════════════ */
export default function HomePage() {
  const [introDone, setIntroDone] = useState(false);
  const handleIntroDone = React.useCallback(() => setIntroDone(true), []);

  return (
    <div>
      {/* ── IRON MAN INTRO OVERLAY ── */}
      {!introDone && <IronManIntro onDone={handleIntroDone} />}

      {/* ═══════════════════ HERO ═══════════════════════════ */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: '5rem 1.25rem 3rem' }}>
        <ParticleCanvas />
        <div className="orb orb-cyan" style={{ width: 700, height: 500, top: '-20%', left: '-5%', opacity: 0.5 }} />
        <div className="orb orb-purple" style={{ width: 500, height: 500, bottom: '0%', right: '0%', opacity: 0.4 }} />
        <div className="orb orb-pink" style={{ width: 300, height: 300, top: '40%', left: '65%', opacity: 0.25 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 50%, var(--bg-deep) 100%)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', maxWidth: 960, width: '100%', margin: '0 auto', animation: introDone ? 'im-content-rise 0.8s ease-out forwards' : 'none', opacity: introDone ? 1 : 0 }}>

          {/* Emblem */}
          <div style={{ position: 'relative', width: 140, height: 140, margin: '0 auto 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '2px solid transparent', borderTopColor: '#00c8ff', borderRightColor: '#9b5cf6', animation: 'spin 4s linear infinite' }} />
            <div style={{ position: 'absolute', inset: 8, borderRadius: '50%', border: '1px solid transparent', borderBottomColor: '#f43f5e', borderLeftColor: '#00c8ff', animation: 'spin 3s linear infinite reverse' }} />
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', animation: 'im-core-pulse 2.5s ease-in-out infinite' }} />
            <div style={{ position: 'absolute', inset: 16, borderRadius: '50%', background: 'linear-gradient(135deg,rgba(0,30,60,0.95),rgba(20,8,50,0.95))', border: '2px solid rgba(0,200,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px rgba(0,200,255,0.25)' }}>
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <path d="M30 5 L52 14 L52 30 C52 42 30 55 30 55 C30 55 8 42 8 30 L8 14 Z" fill="rgba(0,200,255,0.08)" stroke="url(#sg2)" strokeWidth="1.5" />
                <line x1="20" y1="26" x2="40" y2="26" stroke="#00c8ff" strokeWidth="1" opacity="0.7" />
                <line x1="30" y1="18" x2="30" y2="42" stroke="#9b5cf6" strokeWidth="1" opacity="0.7" />
                <line x1="20" y1="34" x2="40" y2="34" stroke="#00c8ff" strokeWidth="1" opacity="0.5" />
                <circle cx="20" cy="26" r="2.5" fill="#00c8ff" />
                <circle cx="40" cy="26" r="2.5" fill="#9b5cf6" />
                <circle cx="20" cy="34" r="2.5" fill="#00c8ff" />
                <circle cx="40" cy="34" r="2.5" fill="#f43f5e" />
                <circle cx="30" cy="30" r="5" fill="none" stroke="url(#cg2)" strokeWidth="2" />
                <circle cx="30" cy="30" r="2.5" fill="#00c8ff" />
                <defs>
                  <linearGradient id="sg2" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#00c8ff" />
                    <stop offset="50%" stopColor="#9b5cf6" />
                    <stop offset="100%" stopColor="#f43f5e" />
                  </linearGradient>
                  <linearGradient id="cg2" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#00c8ff" />
                    <stop offset="100%" stopColor="#9b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            {[0, 60, 120, 180, 240, 300].map(deg => (
              <div key={deg} style={{ position: 'absolute', width: '100%', height: '100%', transform: `rotate(${deg}deg)` }}>
                <div style={{ width: 4, height: 4, borderRadius: '50%', background: deg % 120 === 0 ? '#00c8ff' : '#9b5cf6', position: 'absolute', top: 2, left: '50%', transform: 'translateX(-50%)', boxShadow: `0 0 8px ${deg % 120 === 0 ? '#00c8ff' : '#9b5cf6'}` }} />
              </div>
            ))}
          </div>

          {/* Community tag */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(0,200,255,0.07)', border: '1px solid rgba(0,200,255,0.25)', borderRadius: 999, padding: '6px 20px', marginBottom: '1.5rem', backdropFilter: 'blur(12px)' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#00c8ff', display: 'inline-block', boxShadow: '0 0 8px #00c8ff', animation: 'pulse-dot 1.4s ease-in-out infinite' }} />
            <span className="font-code text-xs text-cyan" style={{ letterSpacing: '0.15em' }}>AI × CYBERSECURITY COMMUNITY · EST. 2024</span>
          </div>

          {/* Title */}
          <h1 className="font-cyber font-black" style={{ fontSize: 'clamp(3rem,10vw,7rem)', lineHeight: 1.05, marginBottom: '0.5rem' }}>
            <span style={{ display: 'block', background: 'linear-gradient(120deg,#00c8ff,#9b5cf6,#f43f5e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>CyberAI</span>
            <span style={{ display: 'block', color: '#f0f6ff' }}>Nexus</span>
          </h1>

          {/* Tagline typewriter */}
          <p className="font-cyber font-bold text-cyan text-glow" style={{ fontSize: '1.1rem', marginBottom: '1.25rem', letterSpacing: '0.28em' }}>
            {introDone && <Typewriter text="BUILD · SECURE · LEAD" delay={200} />}
          </p>

          {/* Mission */}
          <p style={{ color: '#94a3b8', fontSize: '1.1rem', maxWidth: 600, margin: '0 auto 1.25rem', lineHeight: 1.75 }}>
            The digital headquarters where{' '}
            <span style={{ color: '#00c8ff', fontWeight: 600 }}>AI engineers</span> and{' '}
            <span style={{ color: '#c084fc', fontWeight: 600 }}>cybersecurity researchers</span>{' '}
            collaborate, compete, and grow together.
          </p>

          {/* Badges */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            {['🛡️ CTF Competitions', '🤖 AI-Powered Tools', '🏆 Live Leaderboards', '💬 Community Feed', '🎓 Earn Badges'].map(t => (
              <span key={t} style={{ display: 'inline-flex', alignItems: 'center', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 999, padding: '4px 14px', fontSize: '0.78rem', color: '#94a3b8', backdropFilter: 'blur(8px)' }}>{t}</span>
            ))}
          </div>

          {/* CTA */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '4rem' }}>
            <Link href="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg,#00c8ff,#0072ff)', border: 'none', borderRadius: 12, padding: '0.9rem 2.6rem', color: '#fff', fontWeight: 700, fontFamily: 'Inter,sans-serif', fontSize: '1rem', boxShadow: '0 4px 30px rgba(0,200,255,0.5)', textDecoration: 'none' }}>🚀 Join the Community</Link>
            <Link href="/events" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'transparent', border: '1px solid rgba(0,200,255,0.4)', borderRadius: 12, padding: '0.9rem 2.6rem', color: '#00c8ff', fontWeight: 700, fontFamily: 'Inter,sans-serif', fontSize: '1rem', textDecoration: 'none', backdropFilter: 'blur(8px)' }}>📅 Explore Events</Link>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem' }}>
            {STATS.map(s => (
              <div key={s.label} style={{ background: 'rgba(5,15,35,0.7)', border: '1px solid rgba(0,200,255,0.12)', borderRadius: 16, padding: '1.25rem 0.75rem', textAlign: 'center', backdropFilter: 'blur(12px)', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${s.color},transparent)` }} />
                <div style={{ fontSize: '1.4rem', marginBottom: 6 }}>{s.icon}</div>
                <div className="font-cyber font-black" style={{ fontSize: '1.6rem', lineHeight: 1.1, background: `linear-gradient(120deg,${s.color},#f0f6ff)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  <Counter end={s.end} suffix={s.suffix} />
                </div>
                <div style={{ color: '#4a6080', fontSize: '0.7rem', marginTop: 4, fontFamily: 'JetBrains Mono,monospace', letterSpacing: '0.08em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {introDone && (
          <div style={{ position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <span style={{ color: '#2d4060', fontSize: '0.6rem', fontFamily: 'JetBrains Mono,monospace', letterSpacing: '0.15em' }}>SCROLL</span>
            <div style={{ width: 1, height: 36, background: 'linear-gradient(180deg,rgba(0,200,255,0.5),transparent)' }} />
          </div>
        )}
      </section>

      {/* ═══════════════════ TICKER ═════════════════════════ */}
      <div style={{ borderTop: '1px solid rgba(0,200,255,0.12)', borderBottom: '1px solid rgba(0,200,255,0.12)', padding: '10px 0', overflow: 'hidden', background: 'rgba(0,200,255,0.02)' }}>
        <div style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
          <div style={{ display: 'inline-block', animation: 'ticker-scroll 38s linear infinite', willChange: 'transform' }}>
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i} style={{ display: 'inline-block', marginRight: '3rem' }}>
                <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.8rem', color: 'rgba(240,246,255,0.55)' }}>{t}</span>
                <span style={{ color: '#00c8ff', opacity: 0.3, margin: '0 1.5rem' }}>◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════ ABOUT ══════════════════════════ */}
      <section style={{ padding: '6rem 0', background: 'linear-gradient(180deg,var(--bg-deep) 0%,rgba(5,10,25,1) 100%)' }}>
        <div className="page-wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2 className="font-cyber font-bold" style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', color: '#f0f6ff', marginBottom: '1.25rem', lineHeight: 1.2 }}>
                More Than a Platform —<br />
                <span style={{ background: 'linear-gradient(120deg,#00c8ff,#9b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>A Movement.</span>
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: 1.8, marginBottom: '2rem' }}>
                CyberAI Nexus was founded by students who wanted <strong style={{ color: '#f0f6ff' }}>one place</strong> to train, compete, learn, and connect. Whether you&apos;re a beginner or seasoned researcher — this is your <strong style={{ color: '#00c8ff' }}>digital home</strong>.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {['Built by students, for students — no corporate fluff', 'AI tools integrated directly into the community canvas', 'Real events with real prize pools and real recognition', 'Open to all: CS, ECE, IT, and beyond'].map(pt => (
                  <div key={pt} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <span style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(0,200,255,0.15)', border: '1px solid rgba(0,200,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00c8ff', fontSize: '0.65rem', flexShrink: 0, marginTop: 2, fontWeight: 700 }}>✓</span>
                    <span style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.5 }}>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9rem' }}>
              {[
                { bg: 'rgba(0,200,255,0.06)', border: 'rgba(0,200,255,0.2)', icon: '🏆', title: 'Win Prizes', body: 'CTFs and hackathons with real cash prizes up to ₹1,00,000' },
                { bg: 'rgba(155,92,246,0.07)', border: 'rgba(155,92,246,0.25)', icon: '🤖', title: 'Use AI', body: 'AI-powered threat scanner and intelligent reply bot built in' },
                { bg: 'rgba(244,63,94,0.06)', border: 'rgba(244,63,94,0.2)', icon: '🛡️', title: 'Stay Secure', body: 'Learn real-world security from peers and industry mentors' },
                { bg: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.2)', icon: '🎓', title: 'Earn Badges', body: 'Cyber Defender, CTF Champion, AI Architect verified badges' },
              ].map(card => (
                <div key={card.title} style={{ background: card.bg, border: `1px solid ${card.border}`, borderRadius: 16, padding: '1.25rem' }}>
                  <div style={{ fontSize: '1.75rem', marginBottom: '0.6rem' }}>{card.icon}</div>
                  <div className="font-cyber font-bold" style={{ color: '#f0f6ff', fontSize: '0.85rem', marginBottom: '0.35rem' }}>{card.title}</div>
                  <div style={{ color: '#64748b', fontSize: '0.78rem', lineHeight: 1.6 }}>{card.body}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ FEATURES ═══════════════════════ */}
      <section style={{ padding: '5rem 0', background: 'rgba(0,200,255,0.015)' }}>
        <div className="page-wrap">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="font-cyber font-bold" style={{ fontSize: 'clamp(1.6rem,4vw,2.4rem)', color: '#f0f6ff', marginBottom: '0.75rem' }}>
              Everything You <span style={{ background: 'linear-gradient(120deg,#00c8ff,#9b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Need to Grow</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.1rem' }}>
            {FEATURES.map(f => (
              <div key={f.title} style={{ background: 'rgba(8,20,40,0.7)', border: '1px solid rgba(0,200,255,0.1)', borderRadius: 16, padding: '1.75rem', transition: 'all 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,200,255,0.35)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 40px rgba(0,0,0,0.5)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,200,255,0.1)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{f.icon}</div>
                <h3 className="font-cyber font-bold" style={{ color: '#f0f6ff', fontSize: '0.95rem', marginBottom: '0.5rem' }}>{f.title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.82rem', lineHeight: 1.7 }}>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ EVENTS ═════════════════════════ */}
      <section style={{ padding: '5rem 0' }}>
        <div className="page-wrap">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 className="font-cyber font-bold" style={{ fontSize: 'clamp(1.4rem,3vw,2rem)', color: '#f0f6ff' }}>🔴 Featured Events</h2>
            <Link href="/events" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'transparent', border: '1px solid rgba(0,200,255,0.3)', borderRadius: 999, padding: '0.5rem 1.25rem', color: '#00c8ff', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'none', fontFamily: 'Inter,sans-serif' }}>View All →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem' }}>
            {EVENTS_PREVIEW.map(ev => (
              <div key={ev.name} style={{ background: 'rgba(8,20,40,0.8)', border: `1px solid ${ev.status === 'live' ? 'rgba(244,63,94,0.3)' : 'rgba(0,200,255,0.15)'}`, borderRadius: 16, overflow: 'hidden' }}>
                <div style={{ height: 3, background: ev.status === 'live' ? 'linear-gradient(90deg,#f43f5e,#f59e0b)' : 'linear-gradient(90deg,#00c8ff,#9b5cf6)' }} />
                <div style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'JetBrains Mono,monospace', fontSize: '0.65rem', fontWeight: 700, background: ev.status === 'live' ? 'rgba(244,63,94,0.12)' : 'rgba(0,200,255,0.1)', border: `1px solid ${ev.status === 'live' ? 'rgba(244,63,94,0.35)' : 'rgba(0,200,255,0.25)'}`, borderRadius: 999, padding: '2px 10px', color: ev.status === 'live' ? '#f87171' : '#00c8ff' }}>
                      {ev.status === 'live' ? <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f43f5e', display: 'inline-block', animation: 'pulse-dot 1.2s ease-in-out infinite' }} /> : <span>◷</span>}
                      {ev.status === 'live' ? 'LIVE' : 'UPCOMING'}
                    </span>
                    <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.65rem', color: '#4a6080', borderRadius: 999, padding: '2px 8px', border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.04)' }}>{ev.cat}</span>
                  </div>
                  <h3 className="font-cyber font-bold" style={{ color: '#f0f6ff', fontSize: '0.9rem', marginBottom: '0.85rem', lineHeight: 1.4 }}>{ev.name}</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div><div style={{ color: '#4a6080', fontSize: '0.65rem', fontFamily: 'JetBrains Mono,monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Participants</div><div style={{ color: '#f0f6ff', fontWeight: 600 }}>{ev.participants > 0 ? ev.participants : 'Open'}</div></div>
                    <div style={{ textAlign: 'right' }}><div style={{ color: '#4a6080', fontSize: '0.65rem', fontFamily: 'JetBrains Mono,monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Prize</div><div style={{ color: '#34d399', fontWeight: 700 }}>{ev.prize}</div></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ MEMBERS ════════════════════════ */}
      <section style={{ padding: '5rem 0', background: 'rgba(5,10,25,0.8)' }}>
        <div className="page-wrap">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 className="font-cyber font-bold" style={{ fontSize: 'clamp(1.4rem,3vw,2rem)', color: '#f0f6ff' }}>🌟 Top Members</h2>
            <Link href="/leaderboard" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'transparent', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 999, padding: '0.5rem 1.25rem', color: '#fbbf24', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'none', fontFamily: 'Inter,sans-serif' }}>Leaderboard →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem' }}>
            {MEMBERS.map((m, i) => (
              <Link key={m.handle} href={`/profile/${i + 1}`} style={{ background: 'rgba(8,20,40,0.75)', border: i === 0 ? '1px solid rgba(245,158,11,0.35)' : '1px solid rgba(0,200,255,0.1)', borderRadius: 16, padding: '1.5rem', textAlign: 'center', textDecoration: 'none', display: 'block', transition: 'all 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-5px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}>
                <div style={{ position: 'relative', display: 'inline-block', marginBottom: '0.75rem' }}>
                  <div style={{ width: 60, height: 60, borderRadius: '50%', background: m.grad, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Orbitron,monospace', fontWeight: 900, color: '#fff', fontSize: '1rem', border: i === 0 ? '3px solid rgba(245,158,11,0.5)' : '3px solid rgba(0,200,255,0.2)' }}>{m.name.split(' ').map(n => n[0]).join('')}</div>
                  {i === 0 && <span style={{ position: 'absolute', top: -4, right: -4, fontSize: '0.9rem' }}>👑</span>}
                </div>
                <div className="font-cyber font-bold" style={{ color: '#f0f6ff', fontSize: '0.85rem', marginBottom: 2 }}>{m.name}</div>
                <div style={{ color: '#4a6080', fontFamily: 'JetBrains Mono,monospace', fontSize: '0.65rem', marginBottom: 8 }}>@{m.handle}</div>
                <div style={{ color: '#64748b', fontSize: '0.75rem', marginBottom: '0.75rem' }}>{m.role}</div>
                <div className="font-cyber font-black" style={{ background: 'linear-gradient(120deg,#00c8ff,#9b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontSize: '1.1rem' }}>{m.pts.toLocaleString()} <span style={{ fontSize: '0.7rem', WebkitTextFillColor: '#4a6080', color: '#4a6080' }}>pts</span></div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: '0.5rem' }}>{m.badges.map(b => <span key={b} style={{ fontSize: '0.9rem' }}>{b}</span>)}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ MODULES ════════════════════════ */}
      <section style={{ padding: '5rem 0' }}>
        <div className="page-wrap">
          <h2 className="font-cyber font-bold" style={{ fontSize: 'clamp(1.6rem,4vw,2.4rem)', color: '#f0f6ff', marginBottom: '3rem', textAlign: 'center' }}>
            Explore All <span style={{ background: 'linear-gradient(120deg,#00c8ff,#9b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>6 Modules</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.1rem' }}>
            {MODULES.map(m => (
              <Link key={m.href} href={m.href} style={{ background: 'rgba(8,20,40,0.7)', border: '1px solid rgba(0,200,255,0.1)', borderRadius: 16, padding: '1.5rem', textDecoration: 'none', display: 'block', transition: 'all 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,200,255,0.35)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 40px rgba(0,0,0,0.5),0 0 30px rgba(0,200,255,0.08)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,200,255,0.1)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: `linear-gradient(135deg,${m.from},${m.to})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: '1rem', boxShadow: `0 0 20px ${m.from}50` }}>{m.icon}</div>
                <h3 className="font-cyber font-bold" style={{ color: '#f0f6ff', fontSize: '0.95rem', marginBottom: '0.5rem' }}>{m.title}</h3>
                <p style={{ color: '#64748b', fontSize: '0.82rem', lineHeight: 1.7 }}>{m.desc}</p>
                <div style={{ marginTop: '1rem', color: '#00c8ff', fontSize: '0.8rem', fontWeight: 600, opacity: 0.7 }}>Explore →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ CTA ════════════════════════════ */}
      <section style={{ padding: '0 0 6rem' }}>
        <div className="page-wrap">
          <div style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg,rgba(0,30,60,0.92),rgba(20,8,50,0.92))', border: '1px solid rgba(155,92,246,0.28)', borderRadius: 28, padding: '5rem 2rem', textAlign: 'center', boxShadow: '0 0 100px rgba(155,92,246,0.12)' }}>
            <div className="orb orb-cyan" style={{ width: 450, height: 350, top: '-60%', left: '-10%', opacity: 0.5 }} />
            <div className="orb orb-purple" style={{ width: 400, height: 300, bottom: '-60%', right: '-5%', opacity: 0.4 }} />
            <div style={{ position: 'relative', zIndex: 2 }}>
              <h2 className="font-cyber font-bold" style={{ fontSize: 'clamp(1.6rem,4vw,2.8rem)', color: '#f0f6ff', marginBottom: '1rem', lineHeight: 1.25 }}>
                Ready to Join the <span style={{ background: 'linear-gradient(120deg,#00c8ff,#9b5cf6,#f43f5e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Elite?</span>
              </h2>
              <p style={{ color: '#94a3b8', maxWidth: 520, margin: '0 auto 2.5rem', fontSize: '1rem', lineHeight: 1.7 }}>Join 1,247+ AI engineers and cybersecurity experts already competing, collaborating, and earning in the Nexus.</p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg,#00c8ff,#0072ff)', borderRadius: 12, padding: '0.9rem 2.6rem', color: '#fff', fontWeight: 700, fontFamily: 'Inter,sans-serif', fontSize: '1rem', boxShadow: '0 4px 30px rgba(0,200,255,0.4)', textDecoration: 'none' }}>🚀 Create Free Account</Link>
                <Link href="/leaderboard" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'transparent', border: '1px solid rgba(155,92,246,0.4)', borderRadius: 12, padding: '0.9rem 2.6rem', color: '#c084fc', fontWeight: 700, fontFamily: 'Inter,sans-serif', fontSize: '1rem', textDecoration: 'none' }}>🏆 View Rankings</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
