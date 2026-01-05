"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/contact", label: "Contact" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <footer className="bg-gradient-to-b from-gray-50 to-gray-100 border-t border-gray-200">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Company Info */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-2xl font-heading font-bold text-primary">
              Priya Kapoor
            </h3>
            <p className="text-sm text-gray-600 font-body">
              Architect & Associates
            </p>
            <p className="text-gray-700 font-body leading-relaxed">
              19 years of architectural excellence in Saket, creating spaces that inspire and function flawlessly.
            </p>
            <div className="flex space-x-4 pt-4">
              <a
                href="https://linkedin.com/company/priya-kapoor-architect---associates"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://facebook.com/priyakapoorarchitectassociates"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
              <a
                href="https://instagram.com/priyakapoorarchitectassociates"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="text-lg font-heading font-bold text-gray-800">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-700 hover:text-primary transition-colors font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="text-lg font-heading font-bold text-gray-800">
              Contact Info
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-gray-700 font-body">
                  Saket, Delhi NCR, India
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={20} className="text-primary mt-1 flex-shrink-0" />
                <div className="flex flex-col">
                  <a
                    href="tel:+911146876179"
                    className="text-gray-700 hover:text-primary transition-colors font-body"
                  >
                    +91-11-46876179
                  </a>
                  <a
                    href="tel:+919888619700"
                    className="text-gray-700 hover:text-primary transition-colors font-body"
                  >
                    +91-9888619700
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={20} className="text-primary mt-1 flex-shrink-0" />
                <a
                  href="mailto:contact@priyakapoorarch@outlook.com"
                  className="text-gray-700 hover:text-primary transition-colors font-body break-all"
                >
                  contact@priyakapoorarch@outlook.com
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Professional Info */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="text-lg font-heading font-bold text-gray-800">
              Professional Info
            </h4>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-semibold text-gray-800 font-body">
                  Council of Architecture
                </p>
                <p className="text-sm text-gray-600 font-body">
                  CA/86839/2007
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800 font-body">
                  Memberships
                </p>
                <ul className="text-sm text-gray-600 font-body">
                  <li>IIA - Associate Member</li>
                  <li>IIID - Member</li>
                </ul>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-body mt-4">
                  <span className="font-semibold">Experience:</span> 19 years
                </p>
                <p className="text-sm text-gray-600 font-body">
                  <span className="font-semibold">Projects:</span> 31+
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="mt-12 pt-8 border-t border-gray-300"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-600 text-sm font-body text-center md:text-left">
              © {currentYear} Priya Kapoor Architect & Associates. All rights reserved.
            </p>
            <p className="text-gray-600 text-sm font-body">
              Excellence In Every Blueprint
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
