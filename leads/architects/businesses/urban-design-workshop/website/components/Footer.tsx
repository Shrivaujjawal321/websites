"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-razzmatazz-900 via-razzmatazz-800 to-razzmatazz-700 text-white">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-heading text-2xl font-bold mb-4 text-razzmatazz-100">
              Urban Design Workshop
            </h3>
            <p className="font-body text-razzmatazz-200 mb-4 leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal. 19 years of architectural excellence in Saket.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/urban-design-workshop"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-razzmatazz-300 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://facebook.com/urbandesignworkshop"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-razzmatazz-300 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
              <a
                href="https://instagram.com/urbandesignworkshop"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-razzmatazz-300 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-heading text-xl font-bold mb-4 text-razzmatazz-100">
              Quick Links
            </h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/" className="hover:text-razzmatazz-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-razzmatazz-300 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-razzmatazz-300 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-razzmatazz-300 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-razzmatazz-300 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-heading text-xl font-bold mb-4 text-razzmatazz-100">
              Our Services
            </h4>
            <ul className="space-y-2 font-body text-razzmatazz-200">
              <li>Sustainable Architecture</li>
              <li>Healthcare Architecture</li>
              <li>Interior Architecture</li>
              <li>Hospitality Design</li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="font-heading text-xl font-bold mb-4 text-razzmatazz-100">
              Contact Us
            </h4>
            <ul className="space-y-3 font-body text-razzmatazz-200">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span>Saket, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="flex-shrink-0" />
                <div>
                  <div>+91-11-32845958</div>
                  <div>+91-8783290187</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="flex-shrink-0" />
                <a
                  href="mailto:contact@urbandesignwork@rediffmail.com"
                  className="hover:text-razzmatazz-300 transition-colors break-all"
                >
                  contact@urbandesignwork@rediffmail.com
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Professional Affiliations */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-razzmatazz-600"
        >
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-body text-razzmatazz-200">
            <span>Member: IIA</span>
            <span>•</span>
            <span>IIID</span>
            <span>•</span>
            <span>IGBC</span>
            <span>•</span>
            <span>COA Registration: CA/94050/2015</span>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 text-center text-sm font-body text-razzmatazz-300"
        >
          <p>
            © {currentYear} Urban Design Workshop. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
