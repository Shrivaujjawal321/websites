import Link from "next/link";
import { MapPin, Phone, Mail, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-rose-dark text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Section */}
          <div>
            <h3 className="font-cinzel text-2xl font-bold text-rose-dusty mb-4">
              Nehru Place Design Workshop
            </h3>
            <p className="font-lato text-sm text-gray-300 leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal. 13+ years of architectural excellence in Noida Sector 18.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-cinzel text-lg font-semibold text-rose-dusty mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="font-lato text-sm text-gray-300 hover:text-rose-dusty transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="font-lato text-sm text-gray-300 hover:text-rose-dusty transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="font-lato text-sm text-gray-300 hover:text-rose-dusty transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="font-lato text-sm text-gray-300 hover:text-rose-dusty transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-lato text-sm text-gray-300 hover:text-rose-dusty transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-cinzel text-lg font-semibold text-rose-dusty mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-rose-dusty mt-1 flex-shrink-0" />
                <span className="font-lato text-sm text-gray-300">
                  Noida Sector 18, Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-rose-dusty flex-shrink-0" />
                <a
                  href="tel:+919961731969"
                  className="font-lato text-sm text-gray-300 hover:text-rose-dusty transition-colors"
                >
                  +91-9961731969
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-rose-dusty flex-shrink-0" />
                <a
                  href="mailto:contact@nehruplacedesig@outlook.com"
                  className="font-lato text-sm text-gray-300 hover:text-rose-dusty transition-colors break-all"
                >
                  contact@nehruplacedesig@outlook.com
                </a>
              </li>
            </ul>
          </div>

          {/* Professional Affiliations & Social */}
          <div>
            <h4 className="font-cinzel text-lg font-semibold text-rose-dusty mb-4">
              Connect With Us
            </h4>
            <div className="flex gap-4 mb-6">
              <a
                href="https://linkedin.com/company/nehru-place-design-workshop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-rose-dusty transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://instagram.com/nehruplacedesignworkshop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-rose-dusty transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://facebook.com/nehruplacedesignworkshop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-rose-dusty transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
            </div>
            <div>
              <p className="font-lato text-sm text-gray-300 mb-2">
                Professional Memberships:
              </p>
              <p className="font-lato text-sm text-rose-dusty font-semibold">
                IIA - Indian Institute of Architects
              </p>
              <p className="font-lato text-xs text-gray-400 mt-1">
                COA Reg: CA/30629/2020
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-lato text-sm text-gray-400">
              &copy; {currentYear} Nehru Place Design Workshop. All rights reserved.
            </p>
            <p className="font-lato text-sm text-gray-400">
              Designed with care and craftsmanship
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
