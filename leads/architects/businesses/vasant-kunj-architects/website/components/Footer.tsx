"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-coffee-900 text-coffee-100 border-t border-coffee-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bodoni font-bold mb-4">
              Vasant Kunj Architects
            </h3>
            <p className="text-coffee-300 font-work mb-4">
              Human-centric design focused on user experience. Creating architecture that transcends the ordinary and enriches lives.
            </p>
            <p className="text-coffee-400 text-sm font-work">
              22 Years of Excellence | 43+ Projects Completed
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bodoni font-semibold mb-4 text-coffee-200">
              Quick Links
            </h4>
            <ul className="space-y-2 font-work">
              <li>
                <Link href="/about" className="text-coffee-300 hover:text-coffee-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-coffee-300 hover:text-coffee-500 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-coffee-300 hover:text-coffee-500 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-coffee-300 hover:text-coffee-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bodoni font-semibold mb-4 text-coffee-200">
              Contact
            </h4>
            <ul className="space-y-3 font-work">
              <li className="flex items-start gap-2 text-coffee-300">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="text-sm">Defence Colony, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2 text-coffee-300">
                <Phone size={18} className="flex-shrink-0" />
                <a href="tel:+911196968909" className="text-sm hover:text-coffee-500 transition-colors">
                  +91-11-96968909
                </a>
              </li>
              <li className="flex items-center gap-2 text-coffee-300">
                <Mail size={18} className="flex-shrink-0" />
                <a href="mailto:contact@vasantkunjarchi@hotmail.com" className="text-sm hover:text-coffee-500 transition-colors">
                  contact@vasantkunjarchi@hotmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-coffee-700 mt-8 pt-8 text-center">
          <p className="text-coffee-400 text-sm font-work">
            &copy; 2025 Vasant Kunj Architects. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
