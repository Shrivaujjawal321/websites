import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-ash-200">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="font-chivo text-xl font-bold text-white mb-4">
              Karan Reddy Design Consultancy
            </h3>
            <p className="font-catamaran text-ash-300">
              Creating spaces that blend functionality with aesthetic appeal. 16 years of architectural excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-chivo text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 font-catamaran">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-chivo text-lg font-semibold text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2 font-catamaran">
              <li>Healthcare Architecture</li>
              <li>Urban Planning</li>
              <li>Landscape Architecture</li>
              <li>Interior Architecture</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-chivo text-lg font-semibold text-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 font-catamaran">
              <li className="flex items-start">
                <MapPin size={20} className="mr-2 mt-1 flex-shrink-0" />
                <span>Punjabi Bagh, Delhi NCR, India</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-2 flex-shrink-0" />
                <span>+91-11-31129173</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-2 flex-shrink-0" />
                <span>contact@karanreddydesig@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-pewter/30 mt-8 pt-8 text-center font-catamaran">
          <p className="text-ash-400">
            © 2025 Karan Reddy Design Consultancy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
