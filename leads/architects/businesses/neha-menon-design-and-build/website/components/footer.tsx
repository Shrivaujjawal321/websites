import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-950 border-t border-crimson/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-heading text-2xl font-bold text-white mb-4">
              Neha Menon <span className="text-crimson">Design & Build</span>
            </h3>
            <p className="font-body text-gray-400 mb-6 max-w-md">
              Creating timeless architecture rooted in contextual sensitivity.
              9+ years of excellence in Pitampura, delivering innovative and sustainable design solutions.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/neha-menon-design---build"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-crimson transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/nehamenondesignbuild"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-crimson transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/nehamenondesignbuild"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-crimson transition-colors"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="font-body text-gray-400 hover:text-crimson transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="font-body text-gray-400 hover:text-crimson transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="font-body text-gray-400 hover:text-crimson transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-body text-gray-400 hover:text-crimson transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-crimson mt-1 flex-shrink-0" />
                <span className="font-body text-gray-400">Pitampura, Delhi NCR</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-crimson flex-shrink-0" />
                <a href="tel:+918839988165" className="font-body text-gray-400 hover:text-crimson transition-colors">
                  +91-8839988165
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-crimson flex-shrink-0" />
                <a href="mailto:info@nehamenondesign.com" className="font-body text-gray-400 hover:text-crimson transition-colors">
                  info@nehamenondesign.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-crimson/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-body text-gray-500 text-sm">
              &copy; {currentYear} Neha Menon Design & Build. All rights reserved.
            </p>
            <div className="flex items-center space-x-2 text-gray-500 text-sm">
              <span className="font-body">COA Registration:</span>
              <span className="font-body text-gray-400">CA/31950/1999</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
