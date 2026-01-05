import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-oxblood-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              Vasant Kunj Planning Consultants
            </h3>
            <p className="font-body text-white/70 text-sm leading-relaxed">
              Innovative solutions for modern living challenges. 25 years of architectural excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="font-body text-white/70 hover:text-white transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="font-body text-white/70 hover:text-white transition-colors text-sm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="font-body text-white/70 hover:text-white transition-colors text-sm"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-body text-white/70 hover:text-white transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2 font-body text-white/70 text-sm">
              <li>Commercial Spaces</li>
              <li>Hospitality Design</li>
              <li>Educational Spaces</li>
              <li>Heritage Conservation</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="text-burgundy-300 mt-0.5 flex-shrink-0" />
                <span className="font-body text-white/70 text-sm">
                  Greater Kailash, Delhi NCR
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-burgundy-300 flex-shrink-0" />
                <a
                  href="tel:+911148015252"
                  className="font-body text-white/70 hover:text-white transition-colors text-sm"
                >
                  +91-11-48015252
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-burgundy-300 flex-shrink-0" />
                <a
                  href="mailto:contact@vasantkunjplann@hotmail.com"
                  className="font-body text-white/70 hover:text-white transition-colors text-sm break-all"
                >
                  contact@vasantkunjplann@hotmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8">
          <p className="font-body text-center text-white/60 text-sm">
            &copy; {currentYear} Vasant Kunj Planning Consultants. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
