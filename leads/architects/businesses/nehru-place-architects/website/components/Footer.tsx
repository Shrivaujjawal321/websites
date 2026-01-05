import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ocean-900 text-ocean-50 border-t border-ocean-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-philosopher text-ocean-50">
              Nehru Place Architects
            </h3>
            <p className="font-sourceSans text-ocean-200 text-sm leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal.
              15+ years of architectural excellence in Preet Vihar.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold font-philosopher text-ocean-50">
              Quick Links
            </h4>
            <ul className="space-y-2 font-sourceSans">
              <li>
                <Link
                  href="/about"
                  className="text-ocean-200 hover:text-ocean-50 transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-ocean-200 hover:text-ocean-50 transition-colors text-sm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-ocean-200 hover:text-ocean-50 transition-colors text-sm"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-ocean-200 hover:text-ocean-50 transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold font-philosopher text-ocean-50">
              Contact
            </h4>
            <ul className="space-y-3 font-sourceSans text-sm">
              <li className="flex items-start space-x-3 text-ocean-200">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>Preet Vihar, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3 text-ocean-200">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+911178385241" className="hover:text-ocean-50 transition-colors">
                  +91-11-78385241
                </a>
              </li>
              <li className="flex items-center space-x-3 text-ocean-200">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+918816231048" className="hover:text-ocean-50 transition-colors">
                  +91-8816231048
                </a>
              </li>
              <li className="flex items-center space-x-3 text-ocean-200">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:info@nehruplacearchi.com" className="hover:text-ocean-50 transition-colors">
                  info@nehruplacearchi.com
                </a>
              </li>
            </ul>
          </div>

          {/* Professional Affiliations */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold font-philosopher text-ocean-50">
              Affiliations
            </h4>
            <ul className="space-y-2 font-sourceSans text-sm text-ocean-200">
              <li>Indian Institute of Interior Designers (IIID)</li>
              <li>Indian Institute of Architects (IIA)</li>
              <li>Council of Architecture</li>
              <li>CA/84865/2004</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-ocean-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-sourceSans text-ocean-300 text-sm">
              &copy; {new Date().getFullYear()} Nehru Place Architects. All rights reserved.
            </p>
            <div className="flex space-x-6 font-sourceSans text-sm text-ocean-300">
              <Link href="#" className="hover:text-ocean-50 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-ocean-50 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
