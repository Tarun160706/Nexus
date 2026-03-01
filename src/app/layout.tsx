import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { AuthProvider } from '@/context/AuthContext';

export const metadata: Metadata = {
  title: 'CyberAI Nexus – The Digital Headquarters of AI × Cybersecurity',
  description: 'CyberAI Nexus is the premier community platform for AI and Cybersecurity enthusiasts. Join events, build teams, compete on leaderboards, and grow together.',
  keywords: 'cybersecurity, AI, machine learning, CTF, hackathon, security community',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen cyber-grid">
        <AuthProvider>
          <Navbar />
          <main className="pt-16">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
