import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Company Info */}
          <div>
            <h4 className="font-heading text-xl font-bold mb-4 text-primary-light">
              Vaastu Associates
            </h4>
            <p className="font-body text-gray-300 mb-4">
              Creating spaces that blend functionality with aesthetic appeal.
              12 years of architectural excellence in Pitampura.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xl font-bold mb-4 text-primary-light">
              Quick Links
            </h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-primary-light transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-primary-light transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-300 hover:text-primary-light transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-primary-light transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-xl font-bold mb-4 text-primary-light">
              Contact
            </h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-light mt-1 flex-shrink-0" />
                <span className="text-gray-300">Pitampura, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-light flex-shrink-0" />
                <span className="text-gray-300">+91-11-54346133</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-light flex-shrink-0" />
                <a
                  href="mailto:info@vaastuassociate.com"
                  className="text-gray-300 hover:text-primary-light transition-colors"
                >
                  info@vaastuassociate.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center font-body">
          <p className="text-gray-400">
            &copy; 2025 Vaastu Associates. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
