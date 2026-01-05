import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold font-serif text-white">
              Vasant Kunj Design Consultancy
            </h3>
            <p className="text-sm font-sans">
              Timeless architecture rooted in contextual sensitivity
            </p>
            <p className="text-sm font-sans text-gray-400">
              9 years of architectural excellence
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold font-serif text-white">Quick Links</h4>
            <ul className="space-y-2 font-sans">
              <li>
                <Link href="/about" className="hover:text-vermillion-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-vermillion-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-vermillion-400 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-vermillion-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold font-serif text-white">Our Services</h4>
            <ul className="space-y-2 font-sans">
              <li className="hover:text-vermillion-400 transition-colors">Educational Spaces</li>
              <li className="hover:text-vermillion-400 transition-colors">Residential Design</li>
              <li className="hover:text-vermillion-400 transition-colors">Urban Planning</li>
              <li className="hover:text-vermillion-400 transition-colors">Landscape Architecture</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold font-serif text-white">Contact Us</h4>
            <ul className="space-y-3 font-sans">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-vermillion-400 flex-shrink-0 mt-1" />
                <span className="text-sm">Dwarka, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-vermillion-400 flex-shrink-0" />
                <div className="text-sm">
                  <div>+91-11-63392660</div>
                  <div>+91-8878508795</div>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-vermillion-400 flex-shrink-0 mt-1" />
                <span className="text-sm break-all">contact@vasantkunjdesig@yahoo.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm font-sans text-gray-400">
            &copy; 2025 Vasant Kunj Design Consultancy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
