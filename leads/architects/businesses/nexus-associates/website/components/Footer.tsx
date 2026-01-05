import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h4 className="text-2xl font-heading font-bold mb-4">
              Nexus Associates
            </h4>
            <p className="text-primary-light font-body">
              Creating spaces that blend functionality with aesthetic appeal.
              16 years of architectural excellence in Vasant Kunj.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-heading font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link
                  href="/about"
                  className="text-primary-light hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-primary-light hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-primary-light hover:text-white transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-primary-light hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-heading font-semibold mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-light mt-1 flex-shrink-0" />
                <span className="text-primary-light">
                  Vasant Kunj, Delhi NCR
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-light flex-shrink-0" />
                <a
                  href="tel:+911144974997"
                  className="text-primary-light hover:text-white transition-colors"
                >
                  +91-11-44974997
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-light flex-shrink-0" />
                <a
                  href="mailto:info@nexusassociates.com"
                  className="text-primary-light hover:text-white transition-colors"
                >
                  info@nexusassociates.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary pt-8">
          <div className="text-center text-primary-light font-body">
            <p>
              &copy; {new Date().getFullYear()} Nexus Associates. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
