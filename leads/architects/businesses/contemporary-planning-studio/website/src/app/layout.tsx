import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Contemporary Planning Studio - Premium Architecture',
  description: 'Contemporary Planning Studio - Healthcare Architecture, Residential Design, Commercial Spaces in Okhla. 24 years of architectural excellence.',
  keywords: 'architecture, design, contemporary, planning, Okhla, Delhi, residential, commercial, healthcare',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ paddingTop: '80px' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
