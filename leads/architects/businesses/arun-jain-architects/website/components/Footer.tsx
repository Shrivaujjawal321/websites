import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 border-t border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-display font-bold text-white mb-4">
              Arun Jain <span className="text-primary">Architects</span>
            </h3>
            <p className="text-sm mb-4 font-sans">
              Sustainable design that respects environment and culture
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-display font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 font-sans">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-display font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2 font-sans">
              <li className="hover:text-primary transition-colors cursor-pointer">
                Landscape Architecture
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Sustainable Architecture
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Urban Planning
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Interior Design
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-display font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 font-sans">
              <li className="flex items-start space-x-2">
                <MapPin size={20} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm">Okhla, Delhi NCR</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={20} className="text-primary flex-shrink-0" />
                <a href="tel:+911151888705" className="text-sm hover:text-primary transition-colors">
                  +91-11-51888705
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={20} className="text-primary flex-shrink-0" />
                <a
                  href="mailto:info@arunjainarchite.com"
                  className="text-sm hover:text-primary transition-colors"
                >
                  info@arunjainarchite.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center font-sans">
          <p className="text-sm text-gray-400">
            &copy; 2025 Arun Jain Architects. All rights reserved. | Crafting architectural excellence since 2000
          </p>
        </div>
      </div>
    </footer>
  );
}
