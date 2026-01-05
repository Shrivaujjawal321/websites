import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-light border-t border-amber/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber to-gold flex items-center justify-center rounded-md">
                <span className="text-dark font-heading font-bold text-xl">M</span>
              </div>
              <span className="font-heading text-lg text-white">
                Modern Architecture Studio
              </span>
            </div>
            <p className="font-body text-gray-400 mb-4 max-w-md">
              Creating Timeless Spaces. With 16 years of architectural excellence
              in Karol Bagh, we transform visions into iconic structures.
            </p>
            <div className="space-y-2">
              <div className="flex items-start space-x-3 text-gray-400">
                <MapPin size={18} className="mt-1 text-amber flex-shrink-0" />
                <span className="font-body text-sm">Karol Bagh, Delhi NCR, India</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone size={18} className="text-amber flex-shrink-0" />
                <div className="font-body text-sm">
                  <div>+91-11-24555665</div>
                  <div>+91-8813288293</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail size={18} className="text-amber flex-shrink-0" />
                <a
                  href="mailto:info@modernarchitect.com"
                  className="font-body text-sm hover:text-amber transition-colors"
                >
                  info@modernarchitect.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-white text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="font-body text-gray-400 hover:text-amber transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="font-body text-gray-400 hover:text-amber transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="font-body text-gray-400 hover:text-amber transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-body text-gray-400 hover:text-amber transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Professional Affiliations */}
          <div>
            <h3 className="font-heading text-white text-lg mb-4">Affiliations</h3>
            <ul className="space-y-2 font-body text-gray-400">
              <li>Council of Architecture</li>
              <li>IIA Member</li>
              <li>IIID Member</li>
              <li>IGBC Certified</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-amber/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-body text-gray-400 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Modern Architecture Studio. All rights reserved.
            </p>
            <p className="font-body text-gray-400 text-sm">
              Registration: CA/69158/1998
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
