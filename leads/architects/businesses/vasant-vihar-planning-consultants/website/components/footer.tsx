"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-zaffre-900 to-zaffre-800 text-white">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="font-heading text-2xl font-bold">
              Vasant Vihar Planning Consultants
            </h3>
            <p className="font-body text-white/80 text-sm leading-relaxed">
              14 years of architectural excellence in Pitampura, transforming visions into iconic structures.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2 font-body text-sm">
              <li>
                <Link href="/about" className="text-white/80 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/80 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-white/80 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/80 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold">Our Services</h4>
            <ul className="space-y-2 font-body text-sm">
              <li className="text-white/80">Hospitality Design</li>
              <li className="text-white/80">Educational Spaces</li>
              <li className="text-white/80">Landscape Architecture</li>
            </ul>
            <div className="pt-4">
              <h5 className="font-heading text-sm font-semibold mb-2">Affiliations</h5>
              <p className="text-white/80 text-sm">IIA | IIID</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold">Contact Us</h4>
            <ul className="space-y-3 font-body text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-white/60 mt-1 flex-shrink-0" />
                <span className="text-white/80">Pitampura, Delhi NCR</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-white/60 flex-shrink-0" />
                <a href="tel:+911170604977" className="text-white/80 hover:text-white transition-colors">
                  +91-11-70604977
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-white/60 flex-shrink-0" />
                <a href="tel:+919981654208" className="text-white/80 hover:text-white transition-colors">
                  +91-9981654208
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-white/60 flex-shrink-0" />
                <a
                  href="mailto:vasantviharplan@yahoo.com"
                  className="text-white/80 hover:text-white transition-colors break-all"
                >
                  vasantviharplan@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-body text-sm text-white/60 text-center md:text-left">
              {currentYear} Vasant Vihar Planning Consultants. All rights reserved.
            </p>
            <div className="flex space-x-6 font-body text-sm">
              <Link href="#" className="text-white/60 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-white/60 hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
