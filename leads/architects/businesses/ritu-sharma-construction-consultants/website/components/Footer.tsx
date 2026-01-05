"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from 'lucide-react';

const footerLinks = {
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ],
  services: [
    { name: 'Educational Spaces', href: '/services#educational' },
    { name: 'Commercial Spaces', href: '/services#commercial' },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="font-heading text-2xl font-bold text-zomp-400">
              Ritu Sharma
            </h3>
            <p className="text-sm text-gray-400">
              Construction Consultants
            </p>
            <p className="text-gray-300 text-sm leading-relaxed">
              Building Tomorrow&apos;s Landmarks with 16+ years of architectural excellence in Preet Vihar.
            </p>
            <div className="flex space-x-4 pt-4">
              <motion.a
                whileHover={{ scale: 1.1, color: '#39A78E' }}
                href="https://linkedin.com/company/ritu-sharma-construction-consultants"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-zomp-400 transition-colors"
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, color: '#39A78E' }}
                href="https://facebook.com/ritusharmaconstructionconsultants"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-zomp-400 transition-colors"
              >
                <Facebook size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, color: '#39A78E' }}
                href="https://instagram.com/ritusharmaconstructionconsultants"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-zomp-400 transition-colors"
              >
                <Instagram size={20} />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6 text-zomp-400">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-zomp-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6 text-zomp-400">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-zomp-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6 text-zomp-400">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-zomp-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  Preet Vihar<br />
                  Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-zomp-400 flex-shrink-0" />
                <div className="text-sm">
                  <a href="tel:+911152701855" className="text-gray-300 hover:text-zomp-400 transition-colors block">
                    +91-11-52701855
                  </a>
                  <a href="tel:+919886755841" className="text-gray-300 hover:text-zomp-400 transition-colors block">
                    +91-9886755841
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-zomp-400 mt-1 flex-shrink-0" />
                <a
                  href="mailto:contact@ritusharmaconst@rediffmail.com"
                  className="text-gray-300 hover:text-zomp-400 transition-colors text-sm break-all"
                >
                  contact@ritusharmaconst@rediffmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} Ritu Sharma Construction Consultants. All rights reserved.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>Member:</span>
              <span className="text-zomp-400 font-medium">IGBC</span>
              <span className="mx-2">|</span>
              <span>CA/6052/2020</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
