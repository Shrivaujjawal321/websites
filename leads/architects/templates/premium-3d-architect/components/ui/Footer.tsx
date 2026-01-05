"use client";

import { Facebook, Instagram, Linkedin, Twitter, ArrowUp } from 'lucide-react';

const footerLinks = {
  company: [
    { name: 'About Us', href: '#about' },
    { name: 'Our Team', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Press', href: '#' },
  ],
  services: [
    { name: 'Architectural Design', href: '#services' },
    { name: 'Interior Design', href: '#services' },
    { name: 'Urban Planning', href: '#services' },
    { name: 'Consulting', href: '#services' },
  ],
  projects: [
    { name: 'Residential', href: '#portfolio' },
    { name: 'Commercial', href: '#portfolio' },
    { name: 'Hospitality', href: '#portfolio' },
    { name: 'Cultural', href: '#portfolio' },
  ],
};

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-raisin-black border-t border-gold/10">
      {/* Back to top button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gold hover:bg-gold-light text-raisin-black flex items-center justify-center transition-colors group"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
      </button>

      <div className="container-custom pt-20 pb-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#" className="font-display text-3xl text-cream inline-block mb-6">
              Arch<span className="text-gold">Studio</span>
            </a>
            <p className="text-cream-muted leading-relaxed max-w-sm mb-6">
              Creating architectural masterpieces that stand the test of time.
              Where visionary design meets timeless craftsmanship.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 border border-gold/30 hover:border-gold hover:bg-gold/10 flex items-center justify-center transition-all group"
                  aria-label={social.name}
                >
                  <social.icon className="w-4 h-4 text-gold group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display text-lg text-cream mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-cream-muted hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-display text-lg text-cream mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-cream-muted hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects Links */}
          <div>
            <h4 className="font-display text-lg text-cream mb-6">Projects</h4>
            <ul className="space-y-3">
              {footerLinks.projects.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-cream-muted hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Gold line separator */}
        <div className="gold-line mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-cream-muted">
            &copy; {currentYear} ArchStudio. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="text-cream-muted hover:text-gold transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-cream-muted hover:text-gold transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-cream-muted hover:text-gold transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>

      {/* Decorative corner elements */}
      <div className="absolute bottom-0 left-0 w-32 h-32 border-l border-b border-gold/10" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r border-b border-gold/10" />
    </footer>
  );
}
