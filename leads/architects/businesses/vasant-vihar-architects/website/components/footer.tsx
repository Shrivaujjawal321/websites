import Link from "next/link";
import { Building2, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <Building2 className="w-8 h-8 text-smaragdine-400 mr-2" />
              <span className="font-heading text-xl font-bold text-white">
                Vasant Vihar Architects
              </span>
            </div>
            <p className="font-body text-sm mb-4">
              Human-centric design focused on user experience
            </p>
            <p className="font-body text-xs text-gray-400">
              &copy; 2025 Vasant Vihar Architects. All rights reserved.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="font-body space-y-2">
              <li>
                <Link href="/about" className="hover:text-smaragdine-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-smaragdine-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-smaragdine-400 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-smaragdine-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">
              Services
            </h4>
            <ul className="font-body space-y-2">
              <li className="hover:text-smaragdine-400 transition-colors cursor-pointer">
                Commercial Spaces
              </li>
              <li className="hover:text-smaragdine-400 transition-colors cursor-pointer">
                Healthcare Architecture
              </li>
              <li className="hover:text-smaragdine-400 transition-colors cursor-pointer">
                Residential Design
              </li>
              <li className="hover:text-smaragdine-400 transition-colors cursor-pointer">
                Urban Planning
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">
              Contact
            </h4>
            <ul className="font-body space-y-3">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-smaragdine-400 mr-2 flex-shrink-0 mt-0.5" />
                <span>Rohini, Delhi NCR</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-smaragdine-400 mr-2 flex-shrink-0" />
                <a href="tel:+911190156216" className="hover:text-smaragdine-400 transition-colors">
                  +91-11-90156216
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-smaragdine-400 mr-2 flex-shrink-0" />
                <a href="mailto:info@vasantvihararch.com" className="hover:text-smaragdine-400 transition-colors">
                  info@vasantvihararch.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
