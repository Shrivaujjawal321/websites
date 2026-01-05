import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-playfair text-xl font-bold text-white mb-4">
              Nexus Architects
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Human-centric design focused on user experience. Creating spaces
              that inspire for 19 years.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/nexus-architects"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-malachite-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/nexusarchitects"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-malachite-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com/nexusarchitects"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-malachite-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about/"
                  className="text-sm hover:text-malachite-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services/"
                  className="text-sm hover:text-malachite-400 transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio/"
                  className="text-sm hover:text-malachite-400 transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="text-sm hover:text-malachite-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-white mb-4">
              Our Services
            </h4>
            <ul className="space-y-2">
              <li className="text-sm">Sustainable Architecture</li>
              <li className="text-sm">Healthcare Architecture</li>
              <li className="text-sm">Residential Design</li>
              <li className="text-sm">3D Visualizations</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-malachite-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm">Green Park, Delhi NCR, India</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-malachite-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div>+91-11-46896442</div>
                  <div>+91-9855790931</div>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-malachite-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div>info@nexusarchitects.com</div>
                  <div>projects@nexusarchitects.com</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Nexus Architects. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
