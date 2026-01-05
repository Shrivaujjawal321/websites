import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white font-bold text-xl mb-4 font-serif">
              Anjali Singh Construction
            </h3>
            <p className="text-sm leading-relaxed">
              Human-centric design focused on user experience. Creating architectural excellence since 2010.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-sky-400 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-sky-400 transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-sky-400 transition-colors text-sm">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sky-400 transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li>Hospitality Design</li>
              <li>Landscape Architecture</li>
              <li>Sustainable Architecture</li>
              <li>Healthcare Architecture</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="text-sky-400 flex-shrink-0 mt-0.5" />
                <span>Okhla, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-sky-400 flex-shrink-0" />
                <span>+91-11-25266274</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-sky-400 flex-shrink-0" />
                <span>info@anjalisinghcons.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2025 Anjali Singh Construction Consultants. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
