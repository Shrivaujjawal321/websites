import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-midnight text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-xl font-bold mb-4">
              Modern Planning Studio
            </h3>
            <p className="font-body text-light-100 text-sm leading-relaxed">
              Innovative solutions for modern living challenges. 19 years of architectural excellence in Delhi NCR.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="text-light-100 hover:text-white transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-light-100 hover:text-white transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-light-100 hover:text-white transition-colors text-sm">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-light-100 hover:text-white transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 font-body">
              <li className="text-light-100 text-sm">Healthcare Architecture</li>
              <li className="text-light-100 text-sm">Interior Architecture</li>
              <li className="text-light-100 text-sm">Urban Planning</li>
              <li className="text-light-100 text-sm">Commercial Spaces</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start gap-2 text-light-100 text-sm">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Malviya Nagar, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2 text-light-100 text-sm">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+911132377609" className="hover:text-white transition-colors">
                    +91-11-32377609
                  </a>
                  <a href="tel:+919873458557" className="hover:text-white transition-colors">
                    +91-9873458557
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2 text-light-100 text-sm">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a
                  href="mailto:contact@modernplannings@gmail.com"
                  className="hover:text-white transition-colors break-all"
                >
                  contact@modernplannings@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-light-100 text-sm">
              &copy; 2025 Modern Planning Studio. All rights reserved.
            </p>
            <div className="flex gap-4 font-body text-sm">
              <p className="text-light-100">78+ Projects Completed</p>
              <span className="text-light-100">•</span>
              <p className="text-light-100">19 Years Experience</p>
              <span className="text-light-100">•</span>
              <p className="text-light-100">14 Team Members</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
