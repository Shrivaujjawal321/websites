import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-feldgrau-800 text-feldgrau-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-display text-white mb-4">
              Vikram Arora Architects
            </h3>
            <p className="text-feldgrau-300 text-sm mb-4">
              Redefining Urban Landscapes with 18 years of architectural
              excellence in Paschim Vihar.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/vikram-arora-architects"
                target="_blank"
                rel="noopener noreferrer"
                className="text-feldgrau-300 hover:text-white transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/vikramaroraarchitects"
                target="_blank"
                rel="noopener noreferrer"
                className="text-feldgrau-300 hover:text-white transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/vikramaroraarchitects"
                target="_blank"
                rel="noopener noreferrer"
                className="text-feldgrau-300 hover:text-white transition-colors"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-sans font-medium text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-feldgrau-300 hover:text-white text-sm transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-feldgrau-300 hover:text-white text-sm transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-feldgrau-300 hover:text-white text-sm transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-feldgrau-300 hover:text-white text-sm transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-sans font-medium text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              <li className="text-feldgrau-300 text-sm">Hospitality Design</li>
              <li className="text-feldgrau-300 text-sm">Educational Spaces</li>
              <li className="text-feldgrau-300 text-sm">
                Sustainable Architecture
              </li>
              <li className="text-feldgrau-300 text-sm">
                Healthcare Architecture
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-sans font-medium text-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-feldgrau-400 mt-0.5 flex-shrink-0" />
                <span className="text-feldgrau-300 text-sm">
                  Paschim Vihar, Delhi NCR
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-feldgrau-400 flex-shrink-0" />
                <span className="text-feldgrau-300 text-sm">
                  +91-8854313804
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-feldgrau-400 mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:contact@vikramaroraarch@yahoo.com"
                  className="text-feldgrau-300 hover:text-white text-sm transition-colors"
                >
                  contact@vikramaroraarch@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-feldgrau-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-feldgrau-400 text-sm mb-4 md:mb-0">
              2024 Vikram Arora Architects. All rights reserved.
            </p>
            <div className="flex items-center space-x-4">
              <span className="text-feldgrau-400 text-sm">
                Council of Architecture: CA/46933/2000
              </span>
              <span className="text-feldgrau-400 text-sm">IGBC Certified</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
