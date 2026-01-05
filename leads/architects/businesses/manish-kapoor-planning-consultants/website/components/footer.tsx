import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-arvo font-bold text-white mb-4">
              MKPC
            </h3>
            <p className="font-lato text-sm mb-4">
              Manish Kapoor Planning Consultants
            </p>
            <p className="font-lato text-sm leading-relaxed">
              Creating spaces that tell stories with 18+ years of architectural excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-arvo font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 font-lato">
              <li>
                <Link
                  href="/about"
                  className="hover:text-cerulean-400 transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-cerulean-400 transition-colors duration-200"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-cerulean-400 transition-colors duration-200"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-cerulean-400 transition-colors duration-200"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-arvo font-semibold text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2 font-lato">
              <li>Healthcare Architecture</li>
              <li>Hospitality Design</li>
              <li>Planning Consultancy</li>
              <li>Project Management</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-arvo font-semibold text-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 font-lato">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-cerulean-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm">
                  Vasant Kunj, Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-cerulean-400 flex-shrink-0" />
                <div className="text-sm">
                  <div>+91-11-45853658</div>
                  <div>+91-7091522575</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-cerulean-400 flex-shrink-0" />
                <a
                  href="mailto:contact@manishkapoorpla@rediffmail.com"
                  className="text-sm hover:text-cerulean-400 transition-colors duration-200"
                >
                  contact@manishkapoorpla@rediffmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Professional Affiliations */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <h4 className="text-sm font-arvo font-semibold text-white mb-3">
            Professional Affiliations
          </h4>
          <div className="flex flex-wrap gap-4 font-lato text-sm">
            <span className="px-3 py-1 bg-gray-800 rounded-full">IIID Member</span>
            <span className="px-3 py-1 bg-gray-800 rounded-full">IIA Associate Member</span>
            <span className="px-3 py-1 bg-gray-800 rounded-full">IGBC Certified Professional</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-lato text-sm">
              &copy; {currentYear} Manish Kapoor Planning Consultants. All rights reserved.
            </p>
            <p className="font-lato text-sm">
              Council of Architecture Registration: CA/74841/1999
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
