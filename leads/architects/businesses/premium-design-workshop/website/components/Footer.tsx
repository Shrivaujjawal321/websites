"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-glaucous-dark text-white">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="font-heading text-2xl font-bold text-glaucous-light">
              Premium Design Workshop
            </h3>
            <p className="font-body text-glaucous-100 text-sm leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal. 20 years of architectural excellence in Vasant Vihar.
            </p>
            <div className="flex space-x-4 pt-2">
              <motion.a
                href="https://linkedin.com/company/premium-design-workshop"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 bg-glaucous-600 hover:bg-glaucous-primary rounded-lg transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a
                href="https://instagram.com/premiumdesignworkshop"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 bg-glaucous-600 hover:bg-glaucous-primary rounded-lg transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href="https://facebook.com/premiumdesignworkshop"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 bg-glaucous-600 hover:bg-glaucous-primary rounded-lg transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-bold text-glaucous-light">
              Quick Links
            </h4>
            <ul className="space-y-2 font-body text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-glaucous-100 hover:text-glaucous-light transition-colors duration-300 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-bold text-glaucous-light">
              Our Services
            </h4>
            <ul className="space-y-2 font-body text-sm">
              {[
                "Sustainable Architecture",
                "Commercial Spaces",
                "Urban Planning",
                "Heritage Conservation",
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-glaucous-100 hover:text-glaucous-light transition-colors duration-300 inline-block"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-bold text-glaucous-light">
              Contact Us
            </h4>
            <ul className="space-y-3 font-body text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-glaucous-light mt-1 flex-shrink-0" />
                <span className="text-glaucous-100">
                  Vasant Vihar, Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-glaucous-light flex-shrink-0" />
                <div className="text-glaucous-100">
                  <a href="tel:+911158614621" className="block hover:text-glaucous-light transition-colors">
                    +91-11-58614621
                  </a>
                  <a href="tel:+919984602011" className="block hover:text-glaucous-light transition-colors">
                    +91-9984602011
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-glaucous-light flex-shrink-0" />
                <a
                  href="mailto:info@premiumdesignwo.com"
                  className="text-glaucous-100 hover:text-glaucous-light transition-colors"
                >
                  info@premiumdesignwo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-glaucous-600 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-body text-sm text-glaucous-100 text-center md:text-left">
              &copy; {new Date().getFullYear()} Premium Design Workshop. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 font-body text-sm text-glaucous-100">
              <span>Council of Architecture: CA/33443/2008</span>
              <div className="flex space-x-4">
                <span className="border-l border-glaucous-600 pl-4">IIID Member</span>
                <span>IGBC Certified</span>
                <span>IIA Associate</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
