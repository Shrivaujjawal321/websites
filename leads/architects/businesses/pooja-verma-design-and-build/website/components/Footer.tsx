import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-sepia-900 text-sepia-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-xl font-bold text-sepia-50 mb-4">
              Pooja Verma Design & Build
            </h3>
            <p className="font-body text-sepia-200 mb-4">
              Innovative solutions for modern living challenges. Creating architectural excellence since 2002.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-sepia-300 hover:text-sepia-50 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-sepia-300 hover:text-sepia-50 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-sepia-300 hover:text-sepia-50 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-sepia-300 hover:text-sepia-50 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold text-sepia-50 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link
                  href="/about"
                  className="text-sepia-200 hover:text-sepia-50 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sepia-200 hover:text-sepia-50 transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-sepia-200 hover:text-sepia-50 transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sepia-200 hover:text-sepia-50 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold text-sepia-50 mb-4">
              Our Services
            </h4>
            <ul className="space-y-2 font-body text-sepia-200">
              <li>Landscape Architecture</li>
              <li>Hospitality Design</li>
              <li>Urban Planning</li>
              <li>Interior Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold text-sepia-50 mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-sepia-400 mt-1 flex-shrink-0" />
                <span className="text-sepia-200">
                  Karol Bagh, Delhi NCR
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-sepia-400 flex-shrink-0" />
                <a
                  href="tel:+911192334344"
                  className="text-sepia-200 hover:text-sepia-50 transition-colors"
                >
                  +91-11-92334344
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-sepia-400 flex-shrink-0" />
                <a
                  href="mailto:info@poojavermadesig.com"
                  className="text-sepia-200 hover:text-sepia-50 transition-colors"
                >
                  info@poojavermadesig.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-sepia-800 pt-8 text-center">
          <p className="font-body text-sepia-300">
            &copy; 2025 Pooja Verma Design & Build. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
