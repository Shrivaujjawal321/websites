"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Instagram,
  Facebook,
  Clock
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Quick Links",
      links: [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Portfolio", href: "/portfolio" },
        { name: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { name: "Healthcare Architecture", href: "/services#healthcare" },
        { name: "Residential Design", href: "/services#residential" },
        { name: "Hospitality Design", href: "/services#hospitality" },
      ],
    },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-caribbean-primary to-caribbean-light bg-clip-text text-transparent">
              Sanjay Chopra Planning Studio
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal. 20 years of architectural excellence in Gurugram DLF Phase 1.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href="https://linkedin.com/company/sanjay-chopra-planning-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 hover:bg-caribbean-primary rounded-full transition-colors duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/sanjaychopraplanningstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 hover:bg-caribbean-primary rounded-full transition-colors duration-300"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/sanjaychopraplanningstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 hover:bg-caribbean-primary rounded-full transition-colors duration-300"
              >
                <Facebook size={20} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links and Services */}
          {footerLinks.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h4 className="text-lg font-semibold text-caribbean-light">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-caribbean-primary transition-colors duration-300 text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold text-caribbean-light">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-sm">
                <MapPin size={18} className="text-caribbean-primary mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">
                  Gurugram DLF Phase 1<br />Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Phone size={18} className="text-caribbean-primary flex-shrink-0" />
                <div className="text-gray-300">
                  <a href="tel:+911139404299" className="hover:text-caribbean-primary transition-colors">
                    +91-11-39404299
                  </a>
                  <br />
                  <a href="tel:+918766310181" className="hover:text-caribbean-primary transition-colors">
                    +91-8766310181
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Mail size={18} className="text-caribbean-primary flex-shrink-0" />
                <a
                  href="mailto:contact@sanjaychoprapla@rediffmail.com"
                  className="text-gray-300 hover:text-caribbean-primary transition-colors break-all"
                >
                  contact@sanjaychoprapla@rediffmail.com
                </a>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <Clock size={18} className="text-caribbean-primary mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">
                  Mon-Fri: 10:00 AM - 6:00 PM<br />
                  Sat: 10:00 AM - 2:00 PM
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-700"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              {currentYear} Sanjay Chopra Planning Studio. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <span>Council of Architecture: CA/63378/2017</span>
              <span className="hidden md:inline">|</span>
              <span>IIID Member</span>
              <span className="hidden md:inline">|</span>
              <span>IIA Associate</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
