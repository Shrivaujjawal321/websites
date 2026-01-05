import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-midnight-900 text-steel-200 border-t border-steel-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="font-outfit font-bold text-2xl text-white mb-4">
              Deepa Malhotra Urban Designers
            </h3>
            <p className="font-source text-steel-300 mb-4">
              Creating spaces that blend functionality with aesthetic appeal.
              Based in Karol Bagh with 10 years of architectural excellence.
            </p>
            <div className="text-sm text-steel-400 font-source">
              61+ Completed Projects | 4 Team Members | 10 Years Experience
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-outfit font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 font-source">
              <li>
                <Link href="/about" className="text-steel-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-steel-300 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-steel-300 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-steel-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-outfit font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-3 font-source">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="text-steel-400 mt-1 flex-shrink-0" />
                <span className="text-steel-300">Karol Bagh, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-steel-400 flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+911154171556" className="text-steel-300 hover:text-white transition-colors">
                    +91-11-54171556
                  </a>
                  <a href="tel:+919987911941" className="text-steel-300 hover:text-white transition-colors">
                    +91-9987911941
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-steel-400 flex-shrink-0" />
                <a href="mailto:info@deepamalhotraur.com" className="text-steel-300 hover:text-white transition-colors">
                  info@deepamalhotraur.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-steel-800/30 mt-8 pt-8 text-center font-source">
          <p className="text-steel-400">
            &copy; 2025 Deepa Malhotra Urban Designers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
