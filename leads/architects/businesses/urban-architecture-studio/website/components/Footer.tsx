import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-eigengrau-primary border-t border-eigengrau-light/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-heading font-bold text-white mb-4">
              Urban Architecture Studio
            </h3>
            <p className="text-gray-400 mb-4">
              Timeless architecture rooted in contextual sensitivity
            </p>
            <p className="text-sm text-gray-500">
              Crafting architectural excellence since 2015
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-400 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-white mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-eigengrau-muted mt-0.5" />
                <span className="text-gray-400">Greater Kailash, Delhi NCR</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-eigengrau-muted mt-0.5" />
                <a href="tel:+911186819597" className="text-gray-400 hover:text-white transition-colors">
                  +91-11-86819597
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-eigengrau-muted mt-0.5" />
                <a href="mailto:contact@urbanarchitectu@yahoo.com" className="text-gray-400 hover:text-white transition-colors break-all">
                  contact@urbanarchitectu@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-eigengrau-light/20">
          <p className="text-center text-gray-500 text-sm">
            &copy; 2025 Urban Architecture Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
