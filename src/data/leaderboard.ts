import { Badge } from './members';

export interface LeaderboardEntry {
    id: string;
    rank: number;
    name: string;
    username: string;
    avatar: string;
    points: number;
    badges: Badge[];
    eventsParticipated: number;
    wins: number;
    teamName: string;
}

export const leaderboardData: LeaderboardEntry[] = [
    { id: '1', rank: 1, name: 'Aryan Sharma', username: 'aryan_sec', avatar: '', points: 12450, badges: ['cyber-defender', 'ctf-champion', 'ai-architect'], eventsParticipated: 4, wins: 3, teamName: 'Quantum Hackers' },
    { id: '2', rank: 2, name: 'Priya Menon', username: 'priya_ml', avatar: '', points: 10890, badges: ['ai-architect', 'ml-pioneer'], eventsParticipated: 3, wins: 2, teamName: 'Quantum Hackers' },
    { id: '3', rank: 3, name: 'Rahul Verma', username: 'rahul_ctf', avatar: '', points: 9750, badges: ['bug-hunter', 'ctf-champion'], eventsParticipated: 3, wins: 2, teamName: 'CipherStrike' },
    { id: '4', rank: 4, name: 'Sneha Patel', username: 'sneha_cloud', avatar: '', points: 8920, badges: ['cyber-defender'], eventsParticipated: 3, wins: 1, teamName: 'CipherStrike' },
    { id: '5', rank: 5, name: 'Karthik Raja', username: 'karthik_ai', avatar: '', points: 8100, badges: ['ai-architect', 'ml-pioneer'], eventsParticipated: 3, wins: 1, teamName: 'Neural Breach' },
    { id: '6', rank: 6, name: 'Ananya Singh', username: 'ananya_red', avatar: '', points: 7650, badges: ['cyber-defender', 'bug-hunter'], eventsParticipated: 3, wins: 1, teamName: 'Neural Breach' },
    { id: '7', rank: 7, name: 'Vikram Rao', username: 'vikram_re', avatar: '', points: 6800, badges: ['ctf-champion'], eventsParticipated: 2, wins: 1, teamName: 'Binary Wolves' },
    { id: '8', rank: 8, name: 'Meera Nair', username: 'meera_binex', avatar: '', points: 5900, badges: ['cyber-defender'], eventsParticipated: 2, wins: 0, teamName: 'Binary Wolves' },
    { id: '9', rank: 9, name: 'Dev Nair', username: 'dev_nair', avatar: '', points: 5200, badges: ['ml-pioneer'], eventsParticipated: 2, wins: 0, teamName: 'Solo' },
    { id: '10', rank: 10, name: 'Aisha Khan', username: 'aisha_k', avatar: '', points: 4700, badges: ['bug-hunter'], eventsParticipated: 2, wins: 0, teamName: 'Solo' },
];

export const badgeInfo: Record<Badge, { label: string; color: string; icon: string; description: string }> = {
    'cyber-defender': { label: 'Cyber Defender', color: 'from-blue-500 to-cyan-400', icon: '🛡️', description: 'Awarded for excellence in defensive security' },
    'ai-architect': { label: 'AI Architect', color: 'from-purple-500 to-pink-400', icon: '🤖', description: 'Awarded for outstanding AI/ML contributions' },
    'ctf-champion': { label: 'CTF Champion', color: 'from-yellow-500 to-orange-400', icon: '🏆', description: 'Awarded for winning CTF competitions' },
    'bug-hunter': { label: 'Bug Hunter', color: 'from-red-500 to-pink-500', icon: '🐛', description: 'Awarded for responsible disclosure of critical bugs' },
    'ml-pioneer': { label: 'ML Pioneer', color: 'from-green-500 to-emerald-400', icon: '🧠', description: 'Awarded for pioneering ML security research' },
};
