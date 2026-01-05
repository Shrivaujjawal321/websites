"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";

const footerLinks = {
  quickLinks: [
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "Healthcare Architecture", href: "/services" },
    { name: "Interior Architecture", href: "/services" },
    { name: "Landscape Architecture", href: "/services" },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-50 to-gray-100 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="font-fahkwang font-bold text-xl text-iris-primary mb-4">
              Skyline Associates
            </h3>
            <p className="font-nunito text-gray-600 text-sm mb-4">
              Creating innovative architectural solutions for modern living challenges. 11+ years of excellence in Pitampura.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://linkedin.com/company/skyline-associates"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-iris-primary transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://facebook.com/skylineassociates"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-iris-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://instagram.com/skylineassociates"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-iris-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-fahkwang font-bold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-nunito text-gray-600 hover:text-iris-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-fahkwang font-bold text-gray-900 mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="font-nunito text-gray-600 hover:text-iris-primary transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-fahkwang font-bold text-gray-900 mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-iris-primary flex-shrink-0 mt-0.5" />
                <span className="font-nunito text-gray-600 text-sm">
                  Pitampura, Delhi NCR, India
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-iris-primary flex-shrink-0 mt-0.5" />
                <div className="font-nunito text-gray-600 text-sm">
                  <div>+91-11-83216915</div>
                  <div>+91-9892937075</div>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-iris-primary flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:info@skylineassociat.com"
                  className="font-nunito text-gray-600 hover:text-iris-primary transition-colors text-sm"
                >
                  info@skylineassociat.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Professional Affiliations */}
        <div className="border-t border-gray-300 pt-6 mb-6">
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-600">
            <span className="font-nunito">Professional Affiliations:</span>
            <span className="font-fahkwang font-semibold text-iris-primary">IGBC</span>
            <span className="text-gray-400">•</span>
            <span className="font-fahkwang font-semibold text-iris-primary">IIA</span>
            <span className="text-gray-400">•</span>
            <span className="font-fahkwang font-semibold text-iris-primary">IIID</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-300 pt-6">
          <p className="font-nunito text-center text-gray-600 text-sm">
            &copy; {currentYear} Skyline Associates. All rights reserved. | Council of Architecture Reg: CA/40084/2010
          </p>
        </div>
      </div>
    </footer>
  );
}
