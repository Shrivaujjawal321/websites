import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ebony-900 text-ebony-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-3xl font-bold mb-4 text-white">
              Vikram Mehta Space Designers
            </h3>
            <p className="font-sans text-ebony-200 mb-6 leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal.
              With 10 years of experience and 87+ completed projects, we transform
              architectural visions into reality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="font-sans text-ebony-200 hover:text-white transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="font-sans text-ebony-200 hover:text-white transition-colors duration-200">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="font-sans text-ebony-200 hover:text-white transition-colors duration-200">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-sans text-ebony-200 hover:text-white transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-4 text-white">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-ebony-300 mt-0.5 flex-shrink-0" />
                <span className="font-sans text-ebony-200">
                  Vasant Vihar, Delhi NCR
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-ebony-300 mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+911161952421"
                  className="font-sans text-ebony-200 hover:text-white transition-colors duration-200"
                >
                  +91-11-61952421
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-ebony-300 mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:contact@vikrammehtaspac@gmail.com"
                  className="font-sans text-ebony-200 hover:text-white transition-colors duration-200 break-all"
                >
                  contact@vikrammehtaspac@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-ebony-700 mt-12 pt-8">
          <p className="font-sans text-center text-ebony-300">
            &copy; 2025 Vikram Mehta Space Designers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
