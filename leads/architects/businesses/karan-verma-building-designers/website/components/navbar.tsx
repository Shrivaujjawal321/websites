"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about/", label: "About" },
    { href: "/services/", label: "Services" },
    { href: "/portfolio/", label: "Portfolio" },
    { href: "/contact/", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/95 backdrop-blur-sm border-b border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="font-aleo text-2xl font-bold text-white hover:text-vermillion transition-colors"
          >
            Karan Verma
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mukta text-gray-300 hover:text-vermillion transition-colors text-sm uppercase tracking-wider"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact/"
              className="bg-vermillion hover:bg-vermillion-600 text-white px-6 py-2.5 rounded-md font-mukta font-medium transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white hover:text-vermillion transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-96 border-t border-dark-800" : "max-h-0"
        )}
      >
        <div className="px-4 py-4 space-y-3 bg-dark-950">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block font-mukta text-gray-300 hover:text-vermillion transition-colors py-2 uppercase tracking-wider"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact/"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-vermillion hover:bg-vermillion-600 text-white px-6 py-2.5 rounded-md font-mukta font-medium transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
