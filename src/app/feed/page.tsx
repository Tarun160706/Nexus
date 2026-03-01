'use client';
import React, { useState } from 'react';
import { feedPosts, FeedPost, FeedTag, Comment } from '@/data/feed';
import { timeAgo, getInitials } from '@/utils/formatters';
import { generateAIReply } from '@/utils/mockAI';

const ALL_TAGS: FeedTag[] = ['AI', 'ML', 'Cyber', 'Blockchain', 'CTF', 'Cloud', 'Research'];
const TAG_STYLE: Record<FeedTag, { bg: string; color: string; border: string }> = {
    AI: { bg: 'rgba(155,92,246,0.12)', color: '#c084fc', border: 'rgba(155,92,246,0.35)' },
    ML: { bg: 'rgba(99,102,241,0.12)', color: '#818cf8', border: 'rgba(99,102,241,0.35)' },
    Cyber: { bg: 'rgba(244,63,94,0.12)', color: '#f87171', border: 'rgba(244,63,94,0.35)' },
    Blockchain: { bg: 'rgba(249,115,22,0.12)', color: '#fb923c', border: 'rgba(249,115,22,0.35)' },
    CTF: { bg: 'rgba(245,158,11,0.12)', color: '#fbbf24', border: 'rgba(245,158,11,0.35)' },
    Cloud: { bg: 'rgba(0,200,255,0.12)', color: '#00c8ff', border: 'rgba(0,200,255,0.35)' },
    Research: { bg: 'rgba(16,185,129,0.12)', color: '#34d399', border: 'rgba(16,185,129,0.35)' },
};
const colors = ['linear-gradient(135deg,#00c8ff,#0072ff)', 'linear-gradient(135deg,#9b5cf6,#7c3aed)', 'linear-gradient(135deg,#f43f5e,#e11d48)', 'linear-gradient(135deg,#10b981,#059669)', 'linear-gradient(135deg,#f59e0b,#d97706)'];
const grad = (name: string) => colors[name.charCodeAt(0) % colors.length];

function TagBadge({ tag, active, onClick }: { tag: FeedTag; active: boolean; onClick?: () => void }) {
    const s = TAG_STYLE[tag];
    return (
        <button onClick={onClick} style={{ display: 'inline-flex', alignItems: 'center', padding: '3px 10px', borderRadius: 999, fontFamily: 'JetBrains Mono,monospace', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.04em', cursor: onClick ? 'pointer' : 'default', transition: 'all 0.2s', background: active ? s.bg : 'rgba(255,255,255,0.04)', border: `1px solid ${active ? s.border : 'rgba(255,255,255,0.08)'}`, color: active ? s.color : '#4a6080' }}>
            {tag}
        </button>
    );
}

function PostCard({ post, onLike, onComment, onAIReply }: {
    post: FeedPost & { liked: boolean; aiReply: string | null; aiLoading: boolean };
    onLike: () => void; onComment: (t: string) => void; onAIReply: () => void;
}) {
    const [showComments, setShowComments] = useState(false);
    const [txt, setTxt] = useState('');
    return (
        <div style={{ background: 'rgba(8,20,40,0.75)', border: `1px solid ${post.pinned ? 'rgba(0,200,255,0.3)' : 'rgba(0,200,255,0.1)'}`, borderRadius: 'var(--r-xl)', overflow: 'hidden', transition: 'all 0.3s', boxShadow: post.pinned ? '0 0 30px rgba(0,200,255,0.08)' : '0 8px 30px rgba(0,0,0,0.4)' }}>
            {post.pinned && <div style={{ height: 2, background: 'linear-gradient(90deg,#00c8ff,#9b5cf6,#f43f5e)' }} />}
            <div style={{ padding: '1.5rem' }}>
                {post.pinned && <div className="font-code" style={{ fontSize: '0.65rem', color: '#00c8ff', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>📌 PINNED POST</div>}
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: '1rem' }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: grad(post.authorName), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Orbitron,monospace', fontWeight: 700, color: '#fff', fontSize: '0.75rem', flexShrink: 0, border: '2px solid rgba(0,200,255,0.2)' }}>{getInitials(post.authorName)}</div>
                    <div>
                        <span className="font-semibold" style={{ color: '#f0f6ff', fontSize: '0.9rem' }}>{post.authorName}</span>
                        <span className="font-code" style={{ color: '#4a6080', fontSize: '0.7rem', marginLeft: 6 }}>@{post.authorUsername}</span>
                        <div className="font-code" style={{ color: '#2d4060', fontSize: '0.65rem', marginTop: 1 }}>{timeAgo(post.timestamp)}</div>
                    </div>
                </div>
                <p style={{ color: '#c5d5e8', fontSize: '0.9rem', lineHeight: 1.7, whiteSpace: 'pre-wrap', marginBottom: '1rem' }}>{post.content}</p>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '1rem' }}>
                    {post.tags.map(t => <TagBadge key={t} tag={t} active />)}
                </div>

                {post.aiReply && (
                    <div style={{ background: 'rgba(155,92,246,0.07)', border: '1px solid rgba(155,92,246,0.25)', borderRadius: 12, padding: '1rem', marginBottom: '1rem' }}>
                        <div className="font-code" style={{ fontSize: '0.65rem', color: '#c084fc', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>🤖 AI REPLY</div>
                        <p style={{ color: '#c5d5e8', fontSize: '0.85rem', lineHeight: 1.7 }}>{post.aiReply}</p>
                    </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.05)', flexWrap: 'wrap' }}>
                    <button onClick={onLike} style={{ display: 'flex', alignItems: 'center', gap: 5, background: post.liked ? 'rgba(244,63,94,0.12)' : 'transparent', border: post.liked ? '1px solid rgba(244,63,94,0.3)' : '1px solid transparent', borderRadius: 999, padding: '4px 12px', color: post.liked ? '#f87171' : '#4a6080', fontSize: '0.82rem', cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Inter,sans-serif', fontWeight: 500 }}>
                        {post.liked ? '❤️' : '🤍'} {post.likes + (post.liked ? 1 : 0)}
                    </button>
                    <button onClick={() => setShowComments(!showComments)} style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'transparent', border: '1px solid transparent', borderRadius: 999, padding: '4px 12px', color: showComments ? '#00c8ff' : '#4a6080', fontSize: '0.82rem', cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Inter,sans-serif', fontWeight: 500 }}>
                        💬 {post.comments.length}
                    </button>
                    <button onClick={onAIReply} disabled={post.aiLoading || !!post.aiReply}
                        style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 5, background: post.aiReply ? 'rgba(255,255,255,0.03)' : 'rgba(155,92,246,0.12)', border: `1px solid ${post.aiReply ? 'rgba(255,255,255,0.08)' : 'rgba(155,92,246,0.35)'}`, borderRadius: 999, padding: '5px 14px', color: post.aiReply ? '#4a6080' : '#c084fc', fontSize: '0.78rem', cursor: post.aiReply || post.aiLoading ? 'not-allowed' : 'pointer', fontFamily: 'JetBrains Mono,monospace', fontWeight: 600, letterSpacing: '0.04em', opacity: post.aiLoading ? 0.6 : 1 }}>
                        {post.aiLoading ? '⚡ Generating...' : post.aiReply ? '✓ AI Replied' : '🤖 AI Reply'}
                    </button>
                </div>

                {showComments && (
                    <div style={{ marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {post.comments.map(c => (
                            <div key={c.id} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                                <div style={{ width: 32, height: 32, borderRadius: '50%', background: grad(c.authorName), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Orbitron,monospace', fontWeight: 700, color: '#fff', fontSize: '0.6rem', flexShrink: 0 }}>{getInitials(c.authorName)}</div>
                                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '0.6rem 0.9rem', flex: 1 }}>
                                    <div style={{ marginBottom: 3 }}><span className="font-semibold" style={{ fontSize: '0.82rem', color: '#f0f6ff' }}>{c.authorName}</span><span className="font-code" style={{ fontSize: '0.62rem', color: '#4a6080', marginLeft: 6 }}>{timeAgo(c.timestamp)}</span></div>
                                    <p style={{ color: '#94a3b8', fontSize: '0.83rem', lineHeight: 1.5 }}>{c.content}</p>
                                </div>
                            </div>
                        ))}
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#00c8ff,#9b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Orbitron,monospace', fontWeight: 700, color: '#fff', fontSize: '0.6rem', flexShrink: 0 }}>ME</div>
                            <input value={txt} onChange={e => setTxt(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && txt.trim()) { onComment(txt); setTxt(''); } }} placeholder="Write a comment..." className="input" style={{ flex: 1 }} />
                            <button onClick={() => { if (txt.trim()) { onComment(txt); setTxt(''); } }} className="btn btn-primary btn-sm">Post</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function FeedPage() {
    const [posts, setPosts] = useState(feedPosts.map(p => ({ ...p, liked: false, aiReply: null as string | null, aiLoading: false })));
    const [content, setContent] = useState('');
    const [selTags, setSelTags] = useState<FeedTag[]>([]);
    const [filterTag, setFilterTag] = useState<FeedTag | 'all'>('all');
    const [sort, setSort] = useState<'recent' | 'popular'>('recent');

    const handleLike = (id: string) => setPosts(p => p.map(x => x.id === id ? { ...x, liked: !x.liked } : x));
    const handleAI = async (id: string) => {
        setPosts(p => p.map(x => x.id === id ? { ...x, aiLoading: true } : x));
        const post = posts.find(p => p.id === id)!;
        const reply = await generateAIReply(post.content, post.tags);
        setPosts(p => p.map(x => x.id === id ? { ...x, aiReply: reply, aiLoading: false } : x));
    };
    const handleComment = (postId: string, text: string) => setPosts(p => p.map(x => {
        if (x.id !== postId) return x;
        const c: Comment = { id: Date.now().toString(), authorId: 'me', authorName: 'You', authorUsername: 'you', content: text, timestamp: new Date().toISOString(), likes: 0 };
        return { ...x, comments: [...x.comments, c] };
    }));
    const handlePost = () => {
        if (!content.trim()) return;
        setPosts(p => [{ id: Date.now().toString(), authorId: 'me', authorName: 'You', authorUsername: 'you', authorAvatar: '', content, tags: selTags, likes: 0, timestamp: new Date().toISOString(), comments: [], liked: false, aiReply: null, aiLoading: false }, ...p]);
        setContent(''); setSelTags([]);
    };

    let displayed = filterTag === 'all' ? posts : posts.filter(p => p.tags.includes(filterTag as FeedTag));
    if (sort === 'popular') displayed = [...displayed].sort((a, b) => (b.likes + b.comments.length) - (a.likes + a.comments.length));

    return (
        <div style={{ minHeight: '100vh', padding: '6rem 0 4rem' }}>
            <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 1.25rem' }}>
                <div style={{ marginBottom: '2.5rem' }}>
                    <div className="section-label">Module 05</div>
                    <h1 className="font-cyber font-black" style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', color: '#f0f6ff', marginBottom: '0.5rem' }}>Community <span className="text-grad">Feed</span></h1>
                    <p className="text-mute">Share insights, discuss breakthroughs, collaborate.</p>
                </div>

                {/* Composer */}
                <div style={{ background: 'rgba(8,20,40,0.85)', border: '1px solid rgba(0,200,255,0.2)', borderRadius: 'var(--r-xl)', padding: '1.5rem', marginBottom: '1.75rem', boxShadow: '0 0 40px rgba(0,200,255,0.06)' }}>
                    <div className="font-cyber text-sm text-cyan" style={{ marginBottom: '0.85rem', letterSpacing: '0.08em' }}>✍️ Share with the Community</div>
                    <textarea value={content} onChange={e => setContent(e.target.value)} rows={3} placeholder="Share a finding, research, CTF writeup..." className="input" style={{ marginBottom: '0.85rem' }} />
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                        {ALL_TAGS.map(t => <TagBadge key={t} tag={t} active={selTags.includes(t)} onClick={() => setSelTags(p => p.includes(t) ? p.filter(x => x !== t) : [...p, t])} />)}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <button onClick={handlePost} disabled={!content.trim()} className="btn btn-primary">Post</button>
                    </div>
                </div>

                {/* Filters */}
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {(['all', ...ALL_TAGS] as (FeedTag | 'all')[]).map(t => (
                            <button key={t} onClick={() => setFilterTag(t === filterTag ? 'all' : t)} style={{ display: 'inline-flex', alignItems: 'center', padding: '3px 10px', borderRadius: 999, fontFamily: 'JetBrains Mono,monospace', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.04em', cursor: 'pointer', transition: 'all 0.2s', background: filterTag === t ? (t === 'all' ? 'rgba(0,200,255,0.15)' : TAG_STYLE[t as FeedTag].bg) : 'rgba(255,255,255,0.04)', border: `1px solid ${filterTag === t ? (t === 'all' ? 'rgba(0,200,255,0.4)' : TAG_STYLE[t as FeedTag].border) : 'rgba(255,255,255,0.08)'}`, color: filterTag === t ? (t === 'all' ? '#00c8ff' : TAG_STYLE[t as FeedTag].color) : '#4a6080' }}>{t === 'all' ? 'All' : t}</button>
                        ))}
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                        {(['recent', 'popular'] as const).map(s => (
                            <button key={s} onClick={() => setSort(s)} style={{ padding: '3px 12px', borderRadius: 999, fontFamily: 'JetBrains Mono,monospace', fontSize: '0.68rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', background: sort === s ? 'rgba(0,200,255,0.12)' : 'rgba(255,255,255,0.04)', border: `1px solid ${sort === s ? 'rgba(0,200,255,0.3)' : 'rgba(255,255,255,0.07)'}`, color: sort === s ? '#00c8ff' : '#4a6080', textTransform: 'capitalize' }}>{s}</button>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {displayed.map(post => (
                        <PostCard key={post.id} post={post}
                            onLike={() => handleLike(post.id)}
                            onComment={text => handleComment(post.id, text)}
                            onAIReply={() => handleAI(post.id)} />
                    ))}
                </div>
            </div>
        </div>
    );
}
