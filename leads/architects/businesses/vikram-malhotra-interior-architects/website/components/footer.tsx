import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-verdigris-900 via-verdigris-800 to-teal-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-heading font-bold mb-4">Vikram Malhotra</h3>
            <p className="text-verdigris-100 mb-4 leading-relaxed">
              Timeless architecture rooted in contextual sensitivity. Creating spaces that inspire and endure.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="hover:text-teal-300 transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-teal-300 transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-teal-300 transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-teal-300 transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-verdigris-100 hover:text-teal-300 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-verdigris-100 hover:text-teal-300 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-verdigris-100 hover:text-teal-300 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-verdigris-100 hover:text-teal-300 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-verdigris-100">Commercial Spaces</li>
              <li className="text-verdigris-100">Urban Planning</li>
              <li className="text-verdigris-100">Interior Design</li>
              <li className="text-verdigris-100">Architectural Consultation</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-teal-300 mt-1 flex-shrink-0" />
                <span className="text-verdigris-100">Gurugram DLF Phase 1, Delhi NCR</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-teal-300 flex-shrink-0" />
                <a href="tel:+911140272441" className="text-verdigris-100 hover:text-teal-300 transition-colors">
                  +91-11-40272441
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-teal-300 flex-shrink-0" />
                <a href="mailto:contact@vikrammalhotrai@rediffmail.com" className="text-verdigris-100 hover:text-teal-300 transition-colors break-all">
                  contact@vikrammalhotrai@rediffmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-verdigris-700 mt-12 pt-8 text-center">
          <p className="text-verdigris-200">
            &copy; {new Date().getFullYear()} Vikram Malhotra Interior Architects. All rights reserved.
          </p>
          <p className="text-verdigris-300 text-sm mt-2">
            Crafting architectural excellence since 2012
          </p>
        </div>
      </div>
    </footer>
  );
}
