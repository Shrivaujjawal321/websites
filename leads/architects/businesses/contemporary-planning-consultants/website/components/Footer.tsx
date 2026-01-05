import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-mauve-950 text-mauve-100">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <h3 className="text-2xl font-heading font-bold text-mauve-50 mb-4">
              Contemporary Planning Consultants
            </h3>
            <p className="text-mauve-300 mb-4">
              Creating spaces that blend functionality with aesthetic appeal for over 24 years.
            </p>
            <div className="flex space-x-2">
              <span className="text-mauve-400 text-sm">IIA</span>
              <span className="text-mauve-600">|</span>
              <span className="text-mauve-400 text-sm">IIID</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-mauve-50 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-mauve-300 hover:text-mauve-100 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about/" className="text-mauve-300 hover:text-mauve-100 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services/" className="text-mauve-300 hover:text-mauve-100 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio/" className="text-mauve-300 hover:text-mauve-100 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="text-mauve-300 hover:text-mauve-100 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-mauve-50 mb-4">
              Our Services
            </h4>
            <ul className="space-y-2">
              <li className="text-mauve-300">Sustainable Architecture</li>
              <li className="text-mauve-300">Hospitality Design</li>
              <li className="text-mauve-300">Residential Projects</li>
              <li className="text-mauve-300">Commercial Projects</li>
              <li className="text-mauve-300">Institutional Projects</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-mauve-50 mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-mauve-400 mt-1 flex-shrink-0" />
                <span className="text-mauve-300">
                  Mayur Vihar<br />Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-mauve-400 flex-shrink-0" />
                <div className="text-mauve-300">
                  <div>+91-11-96026359</div>
                  <div>+91-7036116069</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-mauve-400 flex-shrink-0" />
                <a
                  href="mailto:info@contemporarypla.com"
                  className="text-mauve-300 hover:text-mauve-100 transition-colors"
                >
                  info@contemporarypla.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-mauve-800 mt-12 pt-8 text-center">
          <p className="text-mauve-400 text-sm">
            © {currentYear} Contemporary Planning Consultants. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
