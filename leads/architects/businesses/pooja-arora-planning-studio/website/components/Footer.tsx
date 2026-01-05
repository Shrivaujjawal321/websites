import Link from "next/link";
import { Building2, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-carmine-900 via-carmine-800 to-carmine-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <Building2 className="w-8 h-8 text-carmine-300 mr-2" />
              <h3 className="text-xl font-serif font-bold">Pooja Arora Planning Studio</h3>
            </div>
            <p className="text-carmine-100 font-sans mb-4">
              Timeless architecture rooted in contextual sensitivity
            </p>
            <p className="text-sm text-carmine-200 font-sans">
              Crafting architectural excellence since 2000
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-sans">
              <li>
                <Link href="/about" className="text-carmine-100 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-carmine-100 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-carmine-100 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-carmine-100 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-4">Our Services</h4>
            <ul className="space-y-2 font-sans text-carmine-100">
              <li>Heritage Conservation</li>
              <li>Hospitality Design</li>
              <li>Healthcare Architecture</li>
              <li>Urban Planning</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-4">Contact</h4>
            <ul className="space-y-3 font-sans">
              <li className="flex items-start text-carmine-100">
                <MapPin className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                <span>Chanakyapuri, Delhi NCR, India</span>
              </li>
              <li className="flex items-center text-carmine-100">
                <Phone className="w-5 h-5 mr-2 flex-shrink-0" />
                <a href="tel:+911172156383" className="hover:text-white transition-colors">
                  +91-11-72156383
                </a>
              </li>
              <li className="flex items-center text-carmine-100">
                <Mail className="w-5 h-5 mr-2 flex-shrink-0" />
                <a href="mailto:contact@poojaaroraplann@rediffmail.com" className="hover:text-white transition-colors break-all">
                  contact@poojaaroraplann@rediffmail.com
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-carmine-100 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-carmine-100 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-carmine-100 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-carmine-100 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-carmine-700 mt-12 pt-8 text-center">
          <p className="text-carmine-200 font-sans text-sm">
            &copy; 2025 Pooja Arora Planning Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
