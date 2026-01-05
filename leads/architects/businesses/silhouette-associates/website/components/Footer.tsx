import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h4 className="text-xl font-heading font-bold mb-4">
              Silhouette Associates
            </h4>
            <p className="text-fern-100 font-body leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-heading font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link
                  href="/about"
                  className="text-fern-100 hover:text-accent transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-fern-100 hover:text-accent transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-fern-100 hover:text-accent transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-fern-100 hover:text-accent transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-heading font-bold mb-4">Contact</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start gap-2 text-fern-100">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span>Defence Colony, Delhi NCR</span>
              </li>
              <li className="flex items-center gap-2 text-fern-100">
                <Phone size={20} className="flex-shrink-0" />
                <span>+91-11-86055812</span>
              </li>
              <li className="flex items-center gap-2 text-fern-100">
                <Mail size={20} className="flex-shrink-0" />
                <span>info@silhouetteassoc.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-fern-700 mt-8 pt-8 text-center">
          <p className="text-fern-200 font-body">
            &copy; 2025 Silhouette Associates. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
