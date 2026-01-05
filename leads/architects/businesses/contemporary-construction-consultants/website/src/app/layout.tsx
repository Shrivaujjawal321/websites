import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Contemporary Construction Consultants | Residential Design in Chanakyapuri',
  description:
    'Contemporary Construction Consultants is a 13-year-old architecture firm in Chanakyapuri specializing in Residential Design and Educational Spaces. 39+ projects completed. Contact for free consultation.',
  keywords: [
    'Chanakyapuri architects',
    'residential design',
    'educational spaces',
    'landscape architecture',
    'architecture firm delhi',
    'contemporary construction consultants',
  ],
  authors: [{ name: 'Contemporary Construction Consultants' }],
  openGraph: {
    title: 'Contemporary Construction Consultants | Architecture Firm in Chanakyapuri',
    description:
      '13+ years of architectural excellence. Specializing in Residential Design, Educational Spaces, and Landscape Architecture.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
