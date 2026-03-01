export interface TeamMember {
    id: string;
    name: string;
    username: string;
    role: 'leader' | 'member';
    avatar: string;
}

export interface JoinRequest {
    id: string;
    userId: string;
    userName: string;
    userAvatar: string;
    message: string;
    timestamp: string;
    status: 'pending' | 'approved' | 'rejected';
}

export interface Team {
    id: string;
    name: string;
    description: string;
    members: TeamMember[];
    maxMembers: number;
    points: number;
    rank: number;
    tags: string[];
    joinRequests: JoinRequest[];
    createdAt: string;
    wins: number;
}

export const teams: Team[] = [
    {
        id: '1',
        name: 'Quantum Hackers',
        description: 'Elite AI & cybersecurity team focused on CTFs, adversarial ML, and zero-day research.',
        members: [
            { id: '1', name: 'Aryan Sharma', username: 'aryan_sec', role: 'leader', avatar: '' },
            { id: '2', name: 'Priya Menon', username: 'priya_ml', role: 'member', avatar: '' },
        ],
        maxMembers: 4,
        points: 23340,
        rank: 1,
        tags: ['CTF', 'AI', 'Malware Analysis'],
        joinRequests: [
            {
                id: 'jr1',
                userId: 'u7',
                userName: 'Dev Nair',
                userAvatar: '',
                message: 'I\'m a CTF player with 2 years experience. Would love to join your team!',
                timestamp: '2026-02-28T10:30:00',
                status: 'pending',
            },
        ],
        createdAt: '2024-01-16',
        wins: 8,
    },
    {
        id: '2',
        name: 'CipherStrike',
        description: 'Web security and cloud exploitation specialists. Bug bounty hunters on weekends.',
        members: [
            { id: '3', name: 'Rahul Verma', username: 'rahul_ctf', role: 'leader', avatar: '' },
            { id: '4', name: 'Sneha Patel', username: 'sneha_cloud', role: 'member', avatar: '' },
        ],
        maxMembers: 4,
        points: 18670,
        rank: 2,
        tags: ['Web Security', 'Bug Bounty', 'Cloud'],
        joinRequests: [
            {
                id: 'jr2',
                userId: 'u8',
                userName: 'Aisha Khan',
                userAvatar: '',
                message: 'Experienced in web pentesting and OWASP top 10. Eager to join!',
                timestamp: '2026-02-27T14:20:00',
                status: 'pending',
            },
        ],
        createdAt: '2024-02-01',
        wins: 5,
    },
    {
        id: '3',
        name: 'Neural Breach',
        description: 'Blockchain security and AI red team. Smart contract auditors and ML adversarial researchers.',
        members: [
            { id: '5', name: 'Karthik Raja', username: 'karthik_ai', role: 'leader', avatar: '' },
            { id: '6', name: 'Ananya Singh', username: 'ananya_red', role: 'member', avatar: '' },
        ],
        maxMembers: 4,
        points: 15750,
        rank: 3,
        tags: ['Blockchain', 'AI Red Team', 'Social Engineering'],
        joinRequests: [],
        createdAt: '2024-02-21',
        wins: 3,
    },
    {
        id: '4',
        name: 'Binary Wolves',
        description: 'Reverse engineering and binary exploitation team. We speak assembly fluently.',
        members: [
            { id: 'u9', name: 'Vikram Rao', username: 'vikram_re', role: 'leader', avatar: '' },
            { id: 'u10', name: 'Meera Nair', username: 'meera_binex', role: 'member', avatar: '' },
            { id: 'u11', name: 'Siddharth Kumar', username: 'sid_exploit', role: 'member', avatar: '' },
        ],
        maxMembers: 4,
        points: 13200,
        rank: 4,
        tags: ['Reverse Engineering', 'Binary Exploitation', 'Forensics'],
        joinRequests: [],
        createdAt: '2024-03-10',
        wins: 2,
    },
];
