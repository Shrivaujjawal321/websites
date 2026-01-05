import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-heading font-bold text-primary mb-4">
              Sanjay Rao Design Associates
            </h3>
            <p className="text-gray-400 mb-4">
              Sustainable design that respects environment and culture
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <MapPin size={18} className="text-primary" />
                <span>Karol Bagh, Delhi NCR</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={18} className="text-primary" />
                <span>+91-11-88514539</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={18} className="text-primary" />
                <span>info@sanjayraodesign.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-gray-400">Landscape Architecture</li>
              <li className="text-gray-400">Interior Architecture</li>
              <li className="text-gray-400">Educational Spaces</li>
              <li className="text-gray-400">Design Consultation</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; 2025 Sanjay Rao Design Associates. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
