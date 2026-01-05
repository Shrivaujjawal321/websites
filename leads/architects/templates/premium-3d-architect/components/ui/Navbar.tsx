"use client";

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', pageIndex: 0 },
  { name: 'About', pageIndex: 1 },
  { name: 'Services', pageIndex: 2 },
  { name: 'Portfolio', pageIndex: 3 },
  { name: 'Contact', pageIndex: 4 },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const viewportHeight = window.innerHeight;
      const scrollY = window.scrollY;
      const page = Math.round(scrollY / viewportHeight);

      setIsScrolled(scrollY > 50);
      setCurrentPage(page);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToPage = (pageIndex: number) => {
    setIsMobileMenuOpen(false);
    const viewportHeight = window.innerHeight;
    const targetScroll = pageIndex * viewportHeight;

    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    });
  };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-[250] transition-all duration-500',
          isScrolled
            ? 'bg-raisin-black/90 backdrop-blur-lg border-b border-gold/10 py-4'
            : 'bg-transparent py-6'
        )}
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToPage(0)}
            className="font-display text-2xl text-cream hover:text-gold transition-colors"
          >
            Arch<span className="text-gold">Studio</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToPage(link.pageIndex)}
                className={cn(
                  "text-sm tracking-wider uppercase transition-colors",
                  currentPage === link.pageIndex
                    ? "text-gold"
                    : "text-cream-muted hover:text-gold"
                )}
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => scrollToPage(4)}
              className="btn-premium text-sm py-3 px-6"
            >
              <span>Get Quote</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center text-cream hover:text-gold transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          'fixed inset-0 z-[240] md:hidden transition-all duration-500',
          isMobileMenuOpen ? 'visible' : 'invisible'
        )}
      >
        {/* Overlay */}
        <div
          className={cn(
            'absolute inset-0 bg-raisin-black/95 backdrop-blur-xl transition-opacity duration-500',
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Content */}
        <div
          className={cn(
            'absolute right-0 top-0 bottom-0 w-full max-w-sm bg-raisin-dark border-l border-gold/10 transition-transform duration-500',
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <div className="flex flex-col h-full pt-24 px-8">
            {navLinks.map((link, index) => (
              <button
                key={link.name}
                onClick={() => scrollToPage(link.pageIndex)}
                className={cn(
                  "py-4 text-xl font-display text-left transition-colors border-b border-gold/10",
                  currentPage === link.pageIndex
                    ? "text-gold"
                    : "text-cream hover:text-gold"
                )}
                style={{
                  transitionDelay: isMobileMenuOpen ? `${index * 50}ms` : '0ms',
                }}
              >
                {link.name}
              </button>
            ))}

            <div className="mt-8">
              <button
                onClick={() => scrollToPage(4)}
                className="btn-premium w-full text-center"
              >
                <span>Get Quote</span>
              </button>
            </div>

            {/* Decorative element */}
            <div className="mt-auto pb-8">
              <div className="w-16 h-[2px] bg-gold/30" />
              <p className="text-cream-muted text-sm mt-4">
                Creating architectural excellence since 1998
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
