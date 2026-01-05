import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="font-serif text-xl font-bold mb-4">
              Blueprint Architects
            </h4>
            <p className="font-sans text-sm text-gray-300 leading-relaxed">
              Sustainable design that respects environment and culture
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="font-sans text-sm text-gray-300 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="font-sans text-sm text-gray-300 hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="font-sans text-sm text-gray-300 hover:text-white transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-sans text-sm text-gray-300 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="font-sans text-sm text-gray-300">
                  Dwarka, Delhi NCR
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-1 flex-shrink-0" />
                <a
                  href="tel:+911175623417"
                  className="font-sans text-sm text-gray-300 hover:text-white transition-colors"
                >
                  +91-11-75623417
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-1 flex-shrink-0" />
                <a
                  href="mailto:info@blueprintarchit.com"
                  className="font-sans text-sm text-gray-300 hover:text-white transition-colors"
                >
                  info@blueprintarchit.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-700 pt-6">
          <p className="font-sans text-sm text-gray-400 text-center">
            &copy; 2025 Blueprint Architects. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
