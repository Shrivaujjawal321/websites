import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/50 text-slate-300">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Section */}
          <div>
            <h3 className="text-2xl font-serif font-bold text-slate-50 mb-4">
              Arun Chopra <span className="text-yellow-500">Architects</span>
            </h3>
            <p className="text-sm leading-relaxed mb-4">
              Sustainable design that respects environment and culture. Creating architectural excellence since 2013.
            </p>
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-yellow-500">★★★★★</span>
              <span>12 Years Experience</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-slate-50 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-yellow-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-yellow-500 transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-yellow-500 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-yellow-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-slate-50 mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>Heritage Conservation</li>
              <li>Commercial Spaces</li>
              <li>Educational Spaces</li>
              <li>Healthcare Architecture</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-slate-50 mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-yellow-500 mt-0.5 flex-shrink-0" />
                <span>Civil Lines, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-yellow-500 flex-shrink-0" />
                <div>
                  <div>+91-11-85876935</div>
                  <div>+91-9885846679</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-yellow-500 flex-shrink-0" />
                <span className="break-all">contact@arunchopraarchi@rediffmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/50 text-center text-sm">
          <p>&copy; 2025 Arun Chopra Architects. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
