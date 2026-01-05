import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-pewter-800 text-pewter-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-domine text-xl font-bold mb-4">
              Neha Verma Architecture Studio
            </h3>
            <p className="text-pewter-200 text-sm leading-relaxed mb-4">
              Creating spaces that blend functionality with aesthetic appeal. With 13 years of architectural excellence, we transform visions into iconic structures.
            </p>
            <div className="text-pewter-300 text-xs">
              Council of Architecture Reg. No: CA/74715/2019
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-domine font-semibold mb-4 text-pewter-100">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-pewter-200 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-pewter-200 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-pewter-200 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-pewter-200 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-domine font-semibold mb-4 text-pewter-100">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-pewter-200">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Connaught Place<br />Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2 text-pewter-200">
                <Phone size={16} className="flex-shrink-0" />
                <a href="tel:+919916447219" className="hover:text-white transition-colors">
                  +91-9916447219
                </a>
              </li>
              <li className="flex items-center gap-2 text-pewter-200">
                <Mail size={16} className="flex-shrink-0" />
                <a href="mailto:contact@nehavermaarchit@hotmail.com" className="hover:text-white transition-colors break-all">
                  contact@nehavermaarchit@hotmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Professional Affiliations */}
        <div className="border-t border-pewter-700 mt-8 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-pewter-300 text-xs">
              <span className="font-semibold">Professional Memberships:</span> IIID | IIA | IGBC
            </div>
            <div className="text-pewter-300 text-xs">
              World Architecture Festival Award Nominee 2024
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-pewter-700 mt-6 pt-6 text-center">
          <p className="text-pewter-300 text-sm">
            &copy; {new Date().getFullYear()} Neha Verma Architecture Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
