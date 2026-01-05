import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-prussian text-light border-t border-ocean/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="font-heading text-xl font-bold">
              Elite Interior Architects
            </h3>
            <p className="font-body text-light/80 text-sm">
              Where Vision Meets Structure. 19+ years of architectural excellence in Punjabi Bagh.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="font-body text-light/80 hover:text-light transition-colors duration-200 text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="font-body text-light/80 hover:text-light transition-colors duration-200 text-sm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="font-body text-light/80 hover:text-light transition-colors duration-200 text-sm"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-body text-light/80 hover:text-light transition-colors duration-200 text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-light/80 mt-1 flex-shrink-0" />
                <span className="font-body text-light/80 text-sm">
                  Punjabi Bagh, Delhi NCR
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-light/80 flex-shrink-0" />
                <div className="font-body text-light/80 text-sm">
                  <div>+91-11-55246096</div>
                  <div>+91-7050302046</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-light/80 flex-shrink-0" />
                <a
                  href="mailto:info@eliteinteriorar.com"
                  className="font-body text-light/80 hover:text-light transition-colors duration-200 text-sm"
                >
                  info@eliteinteriorar.com
                </a>
              </li>
            </ul>
          </div>

          {/* Professional Affiliations */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold">Affiliations</h4>
            <ul className="space-y-2">
              <li className="font-body text-light/80 text-sm">
                IGBC - Certified Professional Member
              </li>
              <li className="font-body text-light/80 text-sm">
                IIA - Associate Member
              </li>
              <li className="font-body text-light/80 text-sm">
                Council of Architecture: CA/30075/2013
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-ocean/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-body text-light/60 text-sm text-center md:text-left">
              {currentYear} Elite Interior Architects. All rights reserved.
            </p>
            <p className="font-body text-light/60 text-sm">
              44+ Projects | 171,825 sq.ft Completed
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
