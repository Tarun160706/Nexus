export type EventCategory = 'Hackathon' | 'Workshop' | 'CTF' | 'Conference';
export type EventStatus = 'live' | 'upcoming' | 'past';

export interface Event {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    category: EventCategory;
    status: EventStatus;
    date: string;
    endDate: string;
    location: string;
    participants: number;
    maxParticipants: number;
    prize?: string;
    tags: string[];
    organizer: string;
    image: string;
}

export const events: Event[] = [
    {
        id: '1',
        title: 'CyberAI CTF Championship',
        description: 'A 48-hour capture-the-flag competition combining AI and cybersecurity challenges.',
        longDescription: 'Join us for the ultimate CTF experience where AI meets cybersecurity. Solve 30+ challenges spanning web exploitation, binary analysis, cryptography, and AI-powered puzzle solving. Compete individually or in teams of up to 4, with real-world scenarios designed by industry experts.',
        category: 'CTF',
        status: 'live',
        date: '2026-03-01T08:00:00',
        endDate: '2026-03-03T08:00:00',
        location: 'Online + IIT Chennai',
        participants: 342,
        maxParticipants: 500,
        prize: '₹1,00,000',
        tags: ['CTF', 'AI', 'Cybersecurity', 'Competition'],
        organizer: 'CyberAI Nexus',
        image: '',
    },
    {
        id: '2',
        title: 'AI Security Workshop: LLM Prompt Injection',
        description: 'Hands-on workshop exploring vulnerabilities in large language models and AI systems.',
        longDescription: 'Deep dive into prompt injection attacks, jailbreaking techniques, and defense strategies for modern LLMs. This workshop covers real CVEs, hands-on labs with GPT-4 and Claude, and building secure AI pipelines. Beginner to advanced tracks available.',
        category: 'Workshop',
        status: 'live',
        date: '2026-03-01T14:00:00',
        endDate: '2026-03-01T18:00:00',
        location: 'Zoom + Discord',
        participants: 187,
        maxParticipants: 200,
        tags: ['AI', 'LLM', 'Security', 'Workshop'],
        organizer: 'Priya Menon',
        image: '',
    },
    {
        id: '3',
        title: 'HackFest 2026 – National Hackathon',
        description: 'India\'s largest student hackathon focused on AI-powered cybersecurity solutions.',
        longDescription: 'Build innovative solutions at the intersection of AI and cybersecurity. Problem statements span threat intelligence, anomaly detection, zero-day prediction, and secure AI deployment. 24 hours of hacking with mentors from top security firms and AI companies.',
        category: 'Hackathon',
        status: 'upcoming',
        date: '2026-03-20T09:00:00',
        endDate: '2026-03-21T09:00:00',
        location: 'Anna University, Chennai',
        participants: 0,
        maxParticipants: 300,
        prize: '₹5,00,000',
        tags: ['Hackathon', 'AI', 'Security', 'National'],
        organizer: 'CyberAI Nexus',
        image: '',
    },
    {
        id: '4',
        title: 'Blockchain Security Deep Dive',
        description: 'Conference on smart contract auditing, DeFi exploits, and blockchain forensics.',
        longDescription: 'Three-day conference with talks from leading blockchain security researchers. Topics include reentrancy attacks, flash loan exploits, on-chain forensics, and formal verification of smart contracts. Includes live audit sessions and bug bounty walkthroughs.',
        category: 'Conference',
        status: 'upcoming',
        date: '2026-04-05T10:00:00',
        endDate: '2026-04-07T18:00:00',
        location: 'BITS Pilani',
        participants: 45,
        maxParticipants: 400,
        tags: ['Blockchain', 'Security', 'Conference', 'DeFi'],
        organizer: 'Karthik Raja',
        image: '',
    },
    {
        id: '5',
        title: 'Red Team vs Blue Team Exercise',
        description: 'Live adversarial simulation with red team attackers vs blue team defenders.',
        longDescription: 'Experience real-world attack and defense in a sandboxed enterprise environment. Red team will attempt to breach the simulated banking infrastructure while blue team defends. Role assignment is random. Debrief includes full kill chain analysis.',
        category: 'Workshop',
        status: 'upcoming',
        date: '2026-04-15T09:00:00',
        endDate: '2026-04-15T18:00:00',
        location: 'Cyber Range Lab, Delhi',
        participants: 23,
        maxParticipants: 60,
        tags: ['Red Team', 'Blue Team', 'Simulation', 'Workshop'],
        organizer: 'Ananya Singh',
        image: '',
    },
    {
        id: '6',
        title: 'Cloud Security Summit 2025',
        description: 'Annual summit on cloud-native security, zero-trust and DevSecOps best practices.',
        longDescription: 'Two-day summit featuring keynotes from AWS, GCP, and Azure security teams. Sessions on container security, Kubernetes hardening, IAM misconfiguration, and serverless attacks. Networking dinner on Day 1.',
        category: 'Conference',
        status: 'past',
        date: '2025-11-10T09:00:00',
        endDate: '2025-11-11T18:00:00',
        location: 'Hyderabad International Convention Centre',
        participants: 380,
        maxParticipants: 400,
        tags: ['Cloud', 'Security', 'DevSecOps', 'Conference'],
        organizer: 'Sneha Patel',
        image: '',
    },
    {
        id: '7',
        title: 'ML Security Bootcamp',
        description: 'Intensive 3-day bootcamp on adversarial machine learning and model security.',
        longDescription: 'Comprehensive hands-on training covering adversarial examples, model poisoning, model stealing attacks, and defenses. Participants built a complete adversarial robustness pipeline using PyTorch.',
        category: 'Workshop',
        status: 'past',
        date: '2025-12-05T09:00:00',
        endDate: '2025-12-07T18:00:00',
        location: 'IIT Bombay',
        participants: 150,
        maxParticipants: 150,
        tags: ['ML', 'AI', 'Security', 'Workshop'],
        organizer: 'Priya Menon',
        image: '',
    },
    {
        id: '8',
        title: 'Bug Bounty Bootcamp 2025',
        description: 'Intensive hunting sessions with live bounty platforms and expert guidance.',
        longDescription: 'Week-long bootcamp with HackerOne and Bugcrowd hunters. Teams formed attack strategy, learned recon techniques, exploited real (legal) programs, and submitted 23 valid vulnerabilities in total.',
        category: 'Hackathon',
        status: 'past',
        date: '2025-10-20T09:00:00',
        endDate: '2025-10-25T18:00:00',
        location: 'Online',
        participants: 200,
        maxParticipants: 250,
        prize: '₹2,50,000',
        tags: ['Bug Bounty', 'Hacking', 'Security', 'Competition'],
        organizer: 'Rahul Verma',
        image: '',
    },
];
