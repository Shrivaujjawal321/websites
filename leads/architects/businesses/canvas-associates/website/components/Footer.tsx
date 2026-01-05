import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-zinc-100 py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* About Section */}
          <div>
            <h4 className="text-xl font-display font-bold mb-4 text-copper">
              Canvas Associates
            </h4>
            <p className="text-zinc-300 text-sm leading-relaxed">
              Timeless architecture rooted in contextual sensitivity. 17 years
              of architectural excellence in Heritage Conservation and
              Sustainable Architecture.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-semibold mb-4 text-zinc-100">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-zinc-300 hover:text-copper transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-zinc-300 hover:text-copper transition-colors text-sm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-zinc-300 hover:text-copper transition-colors text-sm"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-zinc-300 hover:text-copper transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-display font-semibold mb-4 text-zinc-100">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-copper mt-0.5 flex-shrink-0" />
                <span className="text-zinc-300 text-sm">
                  Vasant Vihar, Delhi NCR
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-copper flex-shrink-0" />
                <a
                  href="tel:+911141349438"
                  className="text-zinc-300 hover:text-copper transition-colors text-sm"
                >
                  +91-11-41349438
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-copper flex-shrink-0" />
                <a
                  href="mailto:contact@canvasassociate@outlook.com"
                  className="text-zinc-300 hover:text-copper transition-colors text-sm break-all"
                >
                  contact@canvasassociate@outlook.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-700 mt-8 pt-8">
          <p className="text-center text-zinc-400 text-sm">
            &copy; 2025 Canvas Associates. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
