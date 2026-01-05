import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div>
            <h4 className="font-heading text-2xl font-bold mb-4">
              Innovative Space Designers
            </h4>
            <p className="font-body text-cream-dark leading-relaxed">
              Innovative solutions for modern living challenges
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3 font-body">
              <li>
                <Link href="/about" className="text-cream-dark hover:text-mocha transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-cream-dark hover:text-mocha transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-cream-dark hover:text-mocha transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-cream-dark hover:text-mocha transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-xl font-bold mb-4">Contact</h4>
            <ul className="space-y-4 font-body text-cream-dark">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="mt-1 flex-shrink-0 text-mocha" />
                <span>Connaught Place, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="flex-shrink-0 text-mocha" />
                <div className="flex flex-col">
                  <span>+91-11-69133122</span>
                  <span>+91-9989895631</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="flex-shrink-0 text-mocha" />
                <span>info@innovativespace.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-mocha-700 mt-12 pt-8 text-center">
          <p className="font-body text-cream-dark">
            &copy; 2025 Innovative Space Designers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
