import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-pacific-900 via-pacific-800 to-pacific-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold font-cinzel text-pacific-100">
              Urban Urban Designers
            </h3>
            <p className="text-pacific-200 font-raleway leading-relaxed">
              Human-centric design focused on user experience. Transforming spaces with minimalist elegance since 2000.
            </p>
            <div className="flex space-x-4 pt-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-pacific-700 hover:bg-pacific-500 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-pacific-700 hover:bg-pacific-500 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-pacific-700 hover:bg-pacific-500 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-pacific-700 hover:bg-pacific-500 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold font-cinzel mb-6 text-pacific-100">
              Quick Links
            </h4>
            <ul className="space-y-3 font-raleway">
              <li>
                <Link
                  href="/about"
                  className="text-pacific-200 hover:text-pacific-400 transition-colors duration-300 flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-pacific-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-pacific-200 hover:text-pacific-400 transition-colors duration-300 flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-pacific-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-pacific-200 hover:text-pacific-400 transition-colors duration-300 flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-pacific-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-pacific-200 hover:text-pacific-400 transition-colors duration-300 flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-pacific-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold font-cinzel mb-6 text-pacific-100">
              Our Services
            </h4>
            <ul className="space-y-3 font-raleway text-pacific-200">
              <li className="hover:text-pacific-400 transition-colors cursor-pointer">
                Landscape Architecture
              </li>
              <li className="hover:text-pacific-400 transition-colors cursor-pointer">
                Heritage Conservation
              </li>
              <li className="hover:text-pacific-400 transition-colors cursor-pointer">
                Commercial Spaces
              </li>
              <li className="hover:text-pacific-400 transition-colors cursor-pointer">
                Residential Design
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold font-cinzel mb-6 text-pacific-100">
              Contact Info
            </h4>
            <ul className="space-y-4 font-raleway">
              <li className="flex items-start space-x-3 text-pacific-200">
                <MapPin size={20} className="mt-1 flex-shrink-0 text-pacific-400" />
                <span>Greater Kailash, Delhi NCR</span>
              </li>
              <li className="flex items-center space-x-3 text-pacific-200">
                <Phone size={20} className="flex-shrink-0 text-pacific-400" />
                <a
                  href="tel:+911139321343"
                  className="hover:text-pacific-400 transition-colors"
                >
                  +91-11-39321343
                </a>
              </li>
              <li className="flex items-center space-x-3 text-pacific-200">
                <Mail size={20} className="flex-shrink-0 text-pacific-400" />
                <a
                  href="mailto:contact@urbanurbandesig@yahoo.com"
                  className="hover:text-pacific-400 transition-colors break-all"
                >
                  contact@urbanurbandesig@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-pacific-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-pacific-300 font-raleway text-sm">
              © {currentYear} Urban Urban Designers. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm font-raleway">
              <a
                href="#"
                className="text-pacific-300 hover:text-pacific-400 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-pacific-300 hover:text-pacific-400 transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
