import Link from "next/link";
import { Building2, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-indanthrone-dark text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="text-2xl font-bold font-spectral mb-4 flex items-center gap-2">
              <Building2 className="text-indanthrone-light" />
              Premium Construction Consultants
            </h3>
            <p className="font-assistant text-gray-300 mb-4">
              Timeless architecture rooted in contextual sensitivity
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="hover:text-indanthrone-light transition-colors"
                aria-label="Facebook"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
              <a
                href="#"
                className="hover:text-indanthrone-light transition-colors"
                aria-label="Twitter"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
              <a
                href="#"
                className="hover:text-indanthrone-light transition-colors"
                aria-label="LinkedIn"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold font-spectral mb-4">Quick Links</h4>
            <ul className="space-y-2 font-assistant">
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-indanthrone-light transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-300 hover:text-indanthrone-light transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-gray-300 hover:text-indanthrone-light transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-indanthrone-light transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold font-spectral mb-4">Services</h4>
            <ul className="space-y-2 font-assistant text-gray-300">
              <li>Interior Architecture</li>
              <li>Landscape Architecture</li>
              <li>Heritage Conservation</li>
              <li>Educational Spaces</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold font-spectral mb-4">Contact</h4>
            <ul className="space-y-3 font-assistant text-gray-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-indanthrone-light flex-shrink-0 mt-0.5" />
                <span>Hauz Khas, Delhi NCR</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-indanthrone-light flex-shrink-0" />
                <a
                  href="tel:+911121045419"
                  className="hover:text-indanthrone-light transition-colors"
                >
                  +91-11-21045419
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-indanthrone-light flex-shrink-0" />
                <a
                  href="mailto:contact@premiumconstruc@yahoo.com"
                  className="hover:text-indanthrone-light transition-colors break-all"
                >
                  contact@premiumconstruc@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-indanthrone/30 mt-12 pt-8 text-center font-assistant text-gray-400">
          <p>
            &copy; 2025 Premium Construction Consultants. All rights reserved.
          </p>
          <p className="mt-2 text-sm">21 years of architectural excellence</p>
        </div>
      </div>
    </footer>
  );
}
