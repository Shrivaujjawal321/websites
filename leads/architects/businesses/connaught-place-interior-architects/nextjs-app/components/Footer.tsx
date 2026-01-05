import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-burgundy-950 text-burgundy-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4 text-white">
              Connaught Place
            </h3>
            <p className="font-body text-burgundy-200 mb-4">
              Innovative solutions for modern living challenges
            </p>
            <p className="font-body text-sm text-burgundy-300">
              Crafting architectural excellence since 2010
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="text-burgundy-200 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-burgundy-200 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-burgundy-200 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-burgundy-200 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-white">Services</h4>
            <ul className="space-y-2 font-body text-burgundy-200">
              <li>Commercial Spaces</li>
              <li>Heritage Conservation</li>
              <li>Educational Spaces</li>
              <li>Urban Planning</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-white">Contact</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start gap-2 text-burgundy-200">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span>Karol Bagh, Delhi NCR</span>
              </li>
              <li className="flex items-center gap-2 text-burgundy-200">
                <Phone size={20} className="flex-shrink-0" />
                <span>+91-11-44926356</span>
              </li>
              <li className="flex items-center gap-2 text-burgundy-200">
                <Mail size={20} className="flex-shrink-0" />
                <span className="break-all">contact@connaughtplace.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-burgundy-800 mt-8 pt-8 text-center">
          <p className="font-body text-burgundy-300 text-sm">
            &copy; 2025 Connaught Place Interior Architects. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
