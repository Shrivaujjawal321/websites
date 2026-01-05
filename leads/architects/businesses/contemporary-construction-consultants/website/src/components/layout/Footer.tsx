'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', href: '/about/' },
      { name: 'Services', href: '/services/' },
      { name: 'Portfolio', href: '/portfolio/' },
      { name: 'Contact', href: '/contact/' },
    ],
    services: [
      { name: 'Residential Design', href: '/services/' },
      { name: 'Educational Spaces', href: '/services/' },
      { name: 'Landscape Architecture', href: '/services/' },
    ],
    contact: [
      { name: 'Chanakyapuri, Delhi NCR', icon: '📍' },
      { name: '+91-8865335511', icon: '📞', href: 'tel:+918865335511' },
      { name: 'info@contemporarycon.com', icon: '✉️', href: 'mailto:info@contemporarycon.com' },
    ],
  };

  const affiliations = ['IIID', 'IGBC', 'IIA'];

  return (
    <footer className="relative bg-dark-900 border-t border-primary/20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-electric-cyan/5 pointer-events-none" />

      <div className="relative container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-electric-cyan rounded-lg flex items-center justify-center">
                <span className="text-white font-heading text-3xl font-bold">C</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-heading text-xl tracking-tight leading-none">
                  CONTEMPORARY
                </span>
                <span className="text-primary text-xs font-body tracking-widest">
                  CONSTRUCTION
                </span>
              </div>
            </div>
            <p className="text-white/60 font-body text-sm leading-relaxed mb-6">
              Spaces That Tell Stories. 13+ years of architectural excellence in Chanakyapuri.
            </p>
            <div className="flex flex-wrap gap-2">
              {affiliations.map((affiliation) => (
                <span
                  key={affiliation}
                  className="px-3 py-1 bg-dark-800 border border-primary/30 rounded-full text-primary text-xs font-body"
                >
                  {affiliation}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-white font-heading text-xl mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-primary font-body transition-colors duration-300 inline-flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-primary transition-all duration-300 mr-0 group-hover:mr-2" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-white font-heading text-xl mb-6">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-primary font-body transition-colors duration-300 inline-flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-primary transition-all duration-300 mr-0 group-hover:mr-2" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-white font-heading text-xl mb-6">Contact</h3>
            <ul className="space-y-3">
              {footerLinks.contact.map((item) => (
                <li key={item.name}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-white/60 hover:text-primary font-body transition-colors duration-300 flex items-start group"
                    >
                      <span className="mr-2 text-primary">{item.icon}</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        {item.name}
                      </span>
                    </a>
                  ) : (
                    <div className="text-white/60 font-body flex items-start">
                      <span className="mr-2 text-primary">{item.icon}</span>
                      <span>{item.name}</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-8 border-t border-primary/10 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0"
        >
          <p className="text-white/40 font-body text-sm">
            &copy; {currentYear} Contemporary Construction Consultants. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <a
              href="#"
              className="text-white/40 hover:text-primary font-body text-sm transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-white/40 hover:text-primary font-body text-sm transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-electric-cyan to-electric-indigo" />
    </footer>
  );
}
