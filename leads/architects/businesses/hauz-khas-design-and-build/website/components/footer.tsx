import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-heading text-2xl font-bold text-white mb-4">
              Hauz Khas Design & Build
            </h3>
            <p className="font-body text-sm mb-4">
              Creating spaces that blend functionality with aesthetic appeal. 15 years of architectural excellence in Noida Sector 18.
            </p>
            <div className="flex flex-col space-y-2">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm">Noida Sector 18, Delhi NCR</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-sm">+91-9910395364</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-sm">contact@hauzkhasdesigna@rediffmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-sm hover:text-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Professional Affiliations */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">
              Affiliations
            </h4>
            <ul className="space-y-2">
              <li className="text-sm">
                IIA - Indian Institute of Architects
              </li>
              <li className="text-sm">
                IIID - Institute of Indian Interior Designers
              </li>
              <li className="text-sm">
                IGBC - Indian Green Building Council
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-xs">Council of Architecture</p>
              <p className="text-xs text-gray-400">Reg: CA/77006/2007</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; {currentYear} Hauz Khas Design & Build. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
