import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-lg font-bold font-josefin text-mint-400 mb-4">
              Connaught Place Architecture Studio
            </h4>
            <p className="text-slate-400 font-openSans text-sm">
              Innovative solutions for modern living challenges
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold font-josefin text-mint-400 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-slate-400 hover:text-mint-400 font-openSans text-sm transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-slate-400 hover:text-mint-400 font-openSans text-sm transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-slate-400 hover:text-mint-400 font-openSans text-sm transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-400 hover:text-mint-400 font-openSans text-sm transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold font-josefin text-mint-400 mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-slate-400 font-openSans text-sm">
                <MapPin size={16} className="mt-1 text-mint-400 flex-shrink-0" />
                <span>Malviya Nagar, Delhi NCR</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400 font-openSans text-sm">
                <Phone size={16} className="text-mint-400 flex-shrink-0" />
                <span>+91-11-62428505</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400 font-openSans text-sm">
                <Mail size={16} className="text-mint-400 flex-shrink-0" />
                <span>info@connaughtplacea.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800">
          <p className="text-center text-slate-500 font-openSans text-sm">
            &copy; 2025 Connaught Place Architecture Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
