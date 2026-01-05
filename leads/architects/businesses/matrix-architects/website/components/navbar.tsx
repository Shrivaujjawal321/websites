"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/95 backdrop-blur-md border-b border-platinum/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="font-heading text-2xl text-platinum hover:text-silver transition-colors"
          >
            Matrix Architects
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="font-body text-platinum hover:text-silver transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="font-body text-platinum hover:text-silver transition-colors"
            >
              About
            </Link>
            <Link
              href="/services"
              className="font-body text-platinum hover:text-silver transition-colors"
            >
              Services
            </Link>
            <Link
              href="/portfolio"
              className="font-body text-platinum hover:text-silver transition-colors"
            >
              Portfolio
            </Link>
            <Link
              href="/contact"
              className="font-body bg-platinum text-dark px-6 py-2 rounded-sm hover:bg-silver transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-platinum hover:text-silver transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-dark border-t border-platinum/10">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="/"
              className="block px-3 py-2 font-body text-platinum hover:text-silver hover:bg-platinum/5 rounded-sm transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block px-3 py-2 font-body text-platinum hover:text-silver hover:bg-platinum/5 rounded-sm transition-colors"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              href="/services"
              className="block px-3 py-2 font-body text-platinum hover:text-silver hover:bg-platinum/5 rounded-sm transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/portfolio"
              className="block px-3 py-2 font-body text-platinum hover:text-silver hover:bg-platinum/5 rounded-sm transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Portfolio
            </Link>
            <Link
              href="/contact"
              className="block px-3 py-2 font-body text-platinum hover:text-silver hover:bg-platinum/5 rounded-sm transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
