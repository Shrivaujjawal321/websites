import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-indigo-950 text-indigo-100 border-t border-indigo-800/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-oswald font-bold text-white mb-4">
              Matrix Associates
            </h3>
            <p className="text-indigo-200 font-questrial mb-4">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-indigo-300 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-indigo-300 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-indigo-300 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="text-indigo-300 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-oswald font-bold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 font-questrial">
              <li>
                <Link
                  href="/about"
                  className="text-indigo-200 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-indigo-200 hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-indigo-200 hover:text-white transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-indigo-200 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-oswald font-bold text-white mb-4">
              Our Services
            </h4>
            <ul className="space-y-2 font-questrial">
              <li className="text-indigo-200">Interior Architecture</li>
              <li className="text-indigo-200">Hospitality Design</li>
              <li className="text-indigo-200">Heritage Conservation</li>
              <li className="text-indigo-200">Residential Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-oswald font-bold text-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 font-questrial">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-indigo-400" />
                <span className="text-indigo-200">
                  Greater Kailash, Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} className="flex-shrink-0 text-indigo-400" />
                <div className="text-indigo-200">
                  <div>+91-11-40841124</div>
                  <div>+91-8746397798</div>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <Mail size={18} className="mt-1 flex-shrink-0 text-indigo-400" />
                <span className="text-indigo-200 break-all">
                  contact@matrixassociate@rediffmail.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-indigo-800/30 pt-8">
          <div className="text-center text-indigo-300 font-questrial">
            <p>&copy; 2025 Matrix Associates. All rights reserved.</p>
            <p className="mt-2 text-sm">23 years of architectural excellence</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
