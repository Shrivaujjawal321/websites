"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

const contactInfo = [
  { icon: MapPin, text: "Dwarka, Delhi NCR" },
  { icon: Phone, text: "+91-11-94566481" },
  { icon: Mail, text: "info@vaastudesignstu.com" },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-mulberry-900 via-mulberry-800 to-mulberry-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-serif text-2xl font-bold mb-4 text-mulberry-100">
              Vaastu Design Studio
            </h3>
            <p className="text-mulberry-200 leading-relaxed">
              Sustainable design that respects environment and culture. 21 years of architectural excellence in Dwarka.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-serif text-xl font-bold mb-4 text-mulberry-100">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-mulberry-200 hover:text-white transition-colors duration-300 inline-block hover:translate-x-1 transform"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-serif text-xl font-bold mb-4 text-mulberry-100">
              Contact
            </h4>
            <ul className="space-y-3">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li key={index} className="flex items-start space-x-3">
                    <Icon className="w-5 h-5 text-mulberry-300 mt-0.5 flex-shrink-0" />
                    <span className="text-mulberry-200">{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 pt-8 border-t border-mulberry-700 text-center"
        >
          <p className="text-mulberry-200">
            &copy; {new Date().getFullYear()} Vaastu Design Studio. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
