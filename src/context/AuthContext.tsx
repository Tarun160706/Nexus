'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';

/* ── Types ───────────────────────────────────────────────── */
export interface User {
    id: string;
    name: string;
    username: string;
    email: string;
    avatar: string;
}

export interface MemberProfile {
    id: string;
    name: string;
    username: string;
    email: string;
    password: string;          // hashed (plain for mock)
    avatar: string;
    role: string;
    bio: string;
    points: number;
    rank: number;
    badges: string[];
    skills: { name: string; level: number }[];
    eventsParticipated: string[];
    githubUrl: string;
    linkedinUrl: string;
    teamId: string | null;
    joinedAt: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    signup: (name: string, username: string, email: string, password: string) => Promise<boolean>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

/* ── Storage helpers ─────────────────────────────────────── */
const MEMBERS_KEY = 'cyberai_members';
const SESSION_KEY = 'cyberai_user';

function getStoredMembers(): MemberProfile[] {
    if (typeof window === 'undefined') return [];
    try { return JSON.parse(localStorage.getItem(MEMBERS_KEY) || '[]'); } catch { return []; }
}

function saveStoredMembers(members: MemberProfile[]) {
    localStorage.setItem(MEMBERS_KEY, JSON.stringify(members));
}

/* ── Default seed members (so login with mock creds still works) ── */
const SEED_MEMBERS: MemberProfile[] = [
    {
        id: '1', name: 'Aryan Sharma', username: 'aryan_sec',
        email: 'aryan@cyberai.com', password: 'password123', avatar: '',
        role: 'Cyber Researcher', bio: 'Cybersecurity researcher passionate about AI-driven threat detection. CTF enthusiast and open-source contributor.',
        points: 12450, rank: 1,
        badges: ['Cyber Defender', 'CTF Champion', 'AI Architect'],
        skills: [{ name: 'Penetration Testing', level: 92 }, { name: 'Python', level: 88 }, { name: 'Reverse Engineering', level: 76 }],
        eventsParticipated: ['CTF Championship 2024', 'AI Security Workshop', 'HackFest 2024', 'Cloud Security Summit'],
        githubUrl: 'https://github.com/aryan_sec', linkedinUrl: 'https://linkedin.com/in/aryan_sec',
        teamId: null, joinedAt: '2024-01-15',
    },
    {
        id: '2', name: 'Priya Menon', username: 'priya_ml',
        email: 'priya@cyberai.com', password: 'password123', avatar: '',
        role: 'AI/ML Engineer', bio: 'AI security researcher specialising in adversarial machine learning and LLM safety.',
        points: 10890, rank: 2,
        badges: ['AI Architect', 'Innovation Award'],
        skills: [{ name: 'Machine Learning', level: 95 }, { name: 'Python', level: 90 }, { name: 'Security Analysis', level: 72 }],
        eventsParticipated: ['AI Security Workshop', 'HackFest 2024'],
        githubUrl: 'https://github.com/priya_ml', linkedinUrl: 'https://linkedin.com/in/priya_ml',
        teamId: null, joinedAt: '2024-02-01',
    },
];

function ensureSeeded() {
    const stored = getStoredMembers();
    if (stored.length === 0) {
        saveStoredMembers(SEED_MEMBERS);
        return SEED_MEMBERS;
    }
    // Merge: add seed members that don't exist yet (by id)
    const ids = new Set(stored.map(m => m.id));
    const merged = [...stored, ...SEED_MEMBERS.filter(s => !ids.has(s.id))];
    if (merged.length !== stored.length) saveStoredMembers(merged);
    return merged;
}

/* ── Provider ────────────────────────────────────────────── */
export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        ensureSeeded();
        const stored = localStorage.getItem(SESSION_KEY);
        if (stored) setUser(JSON.parse(stored));
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        await new Promise(r => setTimeout(r, 700));
        const members = getStoredMembers();
        const found = members.find(m => m.email === email && m.password === password);
        if (found) {
            const userData: User = { id: found.id, name: found.name, username: found.username, email: found.email, avatar: found.avatar };
            setUser(userData);
            localStorage.setItem(SESSION_KEY, JSON.stringify(userData));
            return true;
        }
        return false;
    };

    const signup = async (name: string, username: string, email: string, password: string): Promise<boolean> => {
        await new Promise(r => setTimeout(r, 900));
        const members = ensureSeeded();
        // Check duplicate email/username
        if (members.find(m => m.email === email)) return false;

        const id = Date.now().toString();
        const initials = name.split(' ').map(w => w[0]).join('').toUpperCase();

        const newMember: MemberProfile = {
            id,
            name,
            username,
            email,
            password,
            avatar: initials,
            role: 'Community Member',
            bio: `Hi! I'm ${name}, a new member of CyberAI Nexus.`,
            points: 0,
            rank: members.length + 1,
            badges: ['New Member'],
            skills: [{ name: 'Cybersecurity Basics', level: 30 }],
            eventsParticipated: [],
            githubUrl: '',
            linkedinUrl: '',
            teamId: null,
            joinedAt: new Date().toISOString().split('T')[0],
        };

        saveStoredMembers([...members, newMember]);

        const userData: User = { id, name, username, email, avatar: initials };
        setUser(userData);
        localStorage.setItem(SESSION_KEY, JSON.stringify(userData));
        return true;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem(SESSION_KEY);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}

/* ── Public helper — read any member profile ─────────────── */
export function getMemberById(id: string): MemberProfile | null {
    const members = getStoredMembers();
    return members.find(m => m.id === id) ?? null;
}

export function getAllMembers(): MemberProfile[] {
    return getStoredMembers();
}
