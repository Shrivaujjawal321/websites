"use client";

import { Navbar } from '@/components/ui/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Services } from '@/components/sections/Services';
import { Portfolio } from '@/components/sections/Portfolio';
import { Contact } from '@/components/sections/Contact';
import { BookLayout } from '@/components/layout/BookLayout';

export default function Home() {
  return (
    <main className="relative">
      {/* Navigation - Fixed on top */}
      <Navbar />

      {/* Book Layout with Page Flip Animation */}
      <BookLayout>
        {/* Page 1: Hero */}
        <div className="book-page-content bg-raisin-black">
          <Hero />
        </div>

        {/* Page 2: About */}
        <div className="book-page-content bg-raisin-dark">
          <About />
        </div>

        {/* Page 3: Services */}
        <div className="book-page-content bg-raisin-black">
          <Services />
        </div>

        {/* Page 4: Portfolio */}
        <div className="book-page-content bg-raisin-dark">
          <Portfolio />
        </div>

        {/* Page 5: Contact */}
        <div className="book-page-content bg-raisin-black">
          <Contact />
        </div>
      </BookLayout>

      {/* Global decorative elements */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/20 to-transparent pointer-events-none z-[300]" />
    </main>
  );
}
