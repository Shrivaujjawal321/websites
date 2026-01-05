import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-platinum/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-xl text-platinum mb-4">
              Matrix Architects
            </h3>
            <p className="font-body text-silver text-sm mb-4">
              Sustainable design that respects environment and culture
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-silver hover:text-platinum transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-silver hover:text-platinum transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-silver hover:text-platinum transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-silver hover:text-platinum transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg text-platinum mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="font-body text-silver hover:text-platinum transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="font-body text-silver hover:text-platinum transition-colors text-sm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="font-body text-silver hover:text-platinum transition-colors text-sm"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-body text-silver hover:text-platinum transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg text-platinum mb-4">
              Our Services
            </h4>
            <ul className="space-y-2">
              <li className="font-body text-silver text-sm">
                Landscape Architecture
              </li>
              <li className="font-body text-silver text-sm">
                Heritage Conservation
              </li>
              <li className="font-body text-silver text-sm">
                Residential Design
              </li>
              <li className="font-body text-silver text-sm">
                Urban Planning
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg text-platinum mb-4">
              Contact Info
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="text-silver mt-0.5 flex-shrink-0" />
                <span className="font-body text-silver text-sm">
                  Rohini, Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} className="text-silver flex-shrink-0" />
                <a
                  href="tel:+911131091170"
                  className="font-body text-silver hover:text-platinum transition-colors text-sm"
                >
                  +91-11-31091170
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} className="text-silver flex-shrink-0" />
                <a
                  href="mailto:contact@matrixarchitect@outlook.com"
                  className="font-body text-silver hover:text-platinum transition-colors text-sm"
                >
                  contact@matrixarchitect@outlook.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-platinum/10 mt-8 pt-8 text-center">
          <p className="font-body text-silver text-sm">
            &copy; {new Date().getFullYear()} Matrix Architects. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
