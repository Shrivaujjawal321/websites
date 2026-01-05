import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-emerald-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-serif font-bold text-white mb-4">
              Amit Agarwal Building Designers
            </h3>
            <p className="text-neutral-400 text-sm">
              Innovative solutions for modern living challenges. Crafting architectural excellence since 2000.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-neutral-400 hover:text-emerald-400 transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-neutral-400 hover:text-emerald-400 transition-colors text-sm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-neutral-400 hover:text-emerald-400 transition-colors text-sm"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-neutral-400 hover:text-emerald-400 transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-neutral-400 text-sm">Hospitality Design</li>
              <li className="text-neutral-400 text-sm">Sustainable Architecture</li>
              <li className="text-neutral-400 text-sm">Residential Design</li>
              <li className="text-neutral-400 text-sm">Commercial Projects</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-neutral-400 text-sm">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-emerald-400" />
                <span>Nehru Place, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2 text-neutral-400 text-sm">
                <Phone className="w-4 h-4 flex-shrink-0 text-emerald-400" />
                <span>+91-11-34122089</span>
              </li>
              <li className="flex items-center gap-2 text-neutral-400 text-sm">
                <Mail className="w-4 h-4 flex-shrink-0 text-emerald-400" />
                <span>info@amitagarwalbuil.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800 mt-8 pt-8 text-center">
          <p className="text-neutral-500 text-sm">
            © 2025 Amit Agarwal Building Designers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
