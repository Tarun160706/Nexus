export type Badge = 'cyber-defender' | 'ai-architect' | 'ctf-champion' | 'bug-hunter' | 'ml-pioneer';

export interface Member {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  skills: { name: string; level: number }[];
  githubUrl: string;
  linkedinUrl: string;
  eventsParticipated: string[];
  points: number;
  badges: Badge[];
  joinDate: string;
  rank: number;
  teamId?: string;
}

export const members: Member[] = [
  {
    id: '1',
    name: 'Aryan Sharma',
    username: 'aryan_sec',
    avatar: '',
    bio: 'Cybersecurity researcher passionate about AI-driven threat detection. CTF enthusiast and open-source contributor.',
    skills: [
      { name: 'Penetration Testing', level: 92 },
      { name: 'Machine Learning', level: 78 },
      { name: 'Python', level: 88 },
      { name: 'Network Security', level: 85 },
      { name: 'Reverse Engineering', level: 70 },
    ],
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    eventsParticipated: ['CTF Championship 2024', 'AI Security Workshop', 'HackFest 2024', 'Cloud Security Summit'],
    points: 12450,
    badges: ['cyber-defender', 'ctf-champion', 'ai-architect'],
    joinDate: '2024-01-15',
    rank: 1,
    teamId: '1',
  },
  {
    id: '2',
    name: 'Priya Menon',
    username: 'priya_ml',
    avatar: '',
    bio: 'AI/ML engineer focusing on adversarial attacks and defensive AI systems. Love building secure intelligent systems.',
    skills: [
      { name: 'Deep Learning', level: 90 },
      { name: 'Cybersecurity', level: 72 },
      { name: 'TensorFlow', level: 85 },
      { name: 'Data Analysis', level: 88 },
      { name: 'Python', level: 92 },
    ],
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    eventsParticipated: ['AI Security Workshop', 'ML Hackathon', 'DataFest 2024'],
    points: 10890,
    badges: ['ai-architect', 'ml-pioneer'],
    joinDate: '2024-02-10',
    rank: 2,
    teamId: '1',
  },
  {
    id: '3',
    name: 'Rahul Verma',
    username: 'rahul_ctf',
    avatar: '',
    bio: 'Full-stack developer turned security researcher. Specializing in web application security and bug bounty hunting.',
    skills: [
      { name: 'Web Security', level: 88 },
      { name: 'JavaScript', level: 90 },
      { name: 'Bug Bounty', level: 82 },
      { name: 'OWASP', level: 85 },
      { name: 'Docker', level: 70 },
    ],
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    eventsParticipated: ['HackFest 2024', 'Bug Bounty Bootcamp', 'CTF Championship 2024'],
    points: 9750,
    badges: ['bug-hunter', 'ctf-champion'],
    joinDate: '2024-01-28',
    rank: 3,
    teamId: '2',
  },
  {
    id: '4',
    name: 'Sneha Patel',
    username: 'sneha_cloud',
    avatar: '',
    bio: 'Cloud security architect focusing on zero-trust architecture. Loves building secure microservices.',
    skills: [
      { name: 'Cloud Security', level: 87 },
      { name: 'AWS', level: 83 },
      { name: 'Kubernetes', level: 75 },
      { name: 'Zero Trust', level: 88 },
      { name: 'DevSecOps', level: 80 },
    ],
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    eventsParticipated: ['Cloud Security Summit', 'DevSecOps Workshop', 'AI Security Workshop'],
    points: 8920,
    badges: ['cyber-defender'],
    joinDate: '2024-03-05',
    rank: 4,
    teamId: '2',
  },
  {
    id: '5',
    name: 'Karthik Raja',
    username: 'karthik_ai',
    avatar: '',
    bio: 'Blockchain security researcher and smart contract auditor. Building the future of decentralized security.',
    skills: [
      { name: 'Blockchain', level: 90 },
      { name: 'Solidity', level: 85 },
      { name: 'Smart Contracts', level: 87 },
      { name: 'Cryptography', level: 80 },
      { name: 'Python', level: 75 },
    ],
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    eventsParticipated: ['Blockchain Hackathon', 'CTF Championship 2024', 'Crypto Summit'],
    points: 8100,
    badges: ['ai-architect', 'ml-pioneer'],
    joinDate: '2024-02-20',
    rank: 5,
    teamId: '3',
  },
  {
    id: '6',
    name: 'Ananya Singh',
    username: 'ananya_red',
    avatar: '',
    bio: 'Red team operator and social engineering expert. Passionate about human-centric security awareness.',
    skills: [
      { name: 'Red Teaming', level: 86 },
      { name: 'Social Engineering', level: 88 },
      { name: 'OSINT', level: 84 },
      { name: 'Phishing Simulation', level: 82 },
      { name: 'Metasploit', level: 78 },
    ],
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    eventsParticipated: ['Red Team Challenge', 'Social Engineering CTF', 'HackFest 2024'],
    points: 7650,
    badges: ['cyber-defender', 'bug-hunter'],
    joinDate: '2024-03-12',
    rank: 6,
    teamId: '3',
  },
];
