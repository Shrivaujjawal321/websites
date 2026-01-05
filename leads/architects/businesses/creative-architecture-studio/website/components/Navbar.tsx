"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-deep-plum-950/95 backdrop-blur-md border-b border-gold-600/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-gold-500 to-gold-700 rounded-lg flex items-center justify-center">
              <span className="text-deep-plum-950 font-vollkorn font-bold text-xl">C</span>
            </div>
            <div className="flex flex-col">
              <span className="text-gold-500 font-vollkorn font-bold text-lg leading-none">
                Creative Architecture
              </span>
              <span className="text-gold-600/70 font-inter text-xs leading-none mt-0.5">
                Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-gold-100 hover:text-gold-400 font-inter text-sm font-medium transition-colors rounded-md hover:bg-deep-plum-900/50"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="px-6 py-2.5 bg-gold-600 text-white font-inter text-sm font-semibold rounded-md hover:bg-gold-700 transition-all shadow-lg shadow-gold-600/20 hover:shadow-gold-600/40"
            >
              Start Project
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-gold-400 hover:text-gold-300 hover:bg-deep-plum-900/50 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-gold-600/20 bg-deep-plum-950/98 backdrop-blur-lg">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-3 text-gold-100 hover:text-gold-400 font-inter text-base font-medium transition-colors rounded-md hover:bg-deep-plum-900/50"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="block text-center px-4 py-3 bg-gold-600 text-white font-inter text-base font-semibold rounded-md hover:bg-gold-700 transition-all mt-4"
              onClick={() => setIsOpen(false)}
            >
              Start Project
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
