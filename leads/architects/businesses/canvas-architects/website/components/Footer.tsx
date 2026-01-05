import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-4">Canvas Architects</h4>
            <p className="font-sans text-forest-200">
              Innovative solutions for modern living challenges
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-sans">
              <li>
                <Link href="/about" className="text-forest-200 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-forest-200 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-forest-200 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-forest-200 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-4">Contact</h4>
            <ul className="space-y-3 font-sans">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-forest-400 mt-0.5" />
                <span className="text-forest-200">Dwarka, Delhi NCR</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-forest-400" />
                <span className="text-forest-200">+91-11-71321478</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-forest-400" />
                <span className="text-forest-200">info@canvasarchitect.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-forest-700 mt-8 pt-8 text-center">
          <p className="font-sans text-forest-300">
            &copy; 2025 Canvas Architects. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
