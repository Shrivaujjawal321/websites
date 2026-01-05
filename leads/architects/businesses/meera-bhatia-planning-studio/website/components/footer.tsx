import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="md:col-span-2">
            <h3 className="font-heading text-2xl text-primary-light mb-4">
              Meera Bhatia Planning Studio
            </h3>
            <p className="font-body text-gray-400 mb-4">
              With 17 years of architectural excellence in Malviya Nagar, we transform visions into iconic structures through innovative design and sustainable practices.
            </p>
            <div className="flex items-center space-x-2 text-sm">
              <span className="font-body text-primary">IGBC Member</span>
              <span className="text-gray-600">|</span>
              <span className="font-body text-gray-400">CA/34202/2011</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body">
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

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg text-white mb-4">Contact</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-sm">Malviya Nagar, Delhi NCR</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} className="text-primary flex-shrink-0" />
                <span className="text-sm">+91-9949136106</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} className="text-primary flex-shrink-0" />
                <span className="text-sm">info@meerabhatiaplan.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="font-body text-sm text-gray-400">
            &copy; 2024 Meera Bhatia Planning Studio. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 font-body text-sm">
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
