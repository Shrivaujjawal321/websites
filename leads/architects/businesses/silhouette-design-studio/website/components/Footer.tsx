"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-mauve-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-display text-2xl md:text-3xl text-primary-light mb-4">
              Silhouette Design Studio
            </h3>
            <p className="text-mauve-200 font-sans text-sm leading-relaxed">
              Sustainable design that respects environment and culture
            </p>
            <div className="mt-6 space-y-2">
              <p className="text-mauve-300 text-sm">
                <span className="font-medium">36+</span> Completed Projects
              </p>
              <p className="text-mauve-300 text-sm">
                <span className="font-medium">19</span> Years of Excellence
              </p>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-display text-xl text-primary-light mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-mauve-200 hover:text-primary-light transition-colors font-sans text-sm inline-flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-primary-light transition-all duration-300 mr-0 group-hover:mr-2" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-display text-xl text-primary-light mb-4">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-light mt-0.5 flex-shrink-0" />
                <span className="text-mauve-200 font-sans text-sm">
                  Punjabi Bagh, Delhi NCR
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-primary-light mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+911139283399"
                  className="text-mauve-200 hover:text-primary-light transition-colors font-sans text-sm"
                >
                  +91-11-39283399
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary-light mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:info@silhouettedesig.com"
                  className="text-mauve-200 hover:text-primary-light transition-colors font-sans text-sm"
                >
                  info@silhouettedesig.com
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 pt-8 border-t border-mauve-800"
        >
          <p className="text-center text-mauve-300 font-sans text-sm">
            &copy; 2025 Silhouette Design Studio. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
