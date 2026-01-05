import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-xanadu-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-cardo font-bold mb-4">
              Premium Planning Studio
            </h3>
            <p className="text-xanadu-100 font-quicksand text-sm leading-relaxed">
              Sustainable design that respects environment and culture. Creating
              exceptional architectural solutions for over 17 years.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-cardo font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-quicksand text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-xanadu-100 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-xanadu-100 hover:text-white transition-colors"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-xanadu-100 hover:text-white transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-xanadu-100 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-cardo font-bold mb-4">Services</h4>
            <ul className="space-y-2 font-quicksand text-sm text-xanadu-100">
              <li>Interior Architecture</li>
              <li>Commercial Spaces</li>
              <li>Hospitality Design</li>
              <li>Urban Planning</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-cardo font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 font-quicksand text-sm">
              <li className="flex items-start gap-2 text-xanadu-100">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>Vasant Kunj, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2 text-xanadu-100">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a href="tel:+917035595667" className="hover:text-white transition-colors">
                  +91-7035595667
                </a>
              </li>
              <li className="flex items-center gap-2 text-xanadu-100">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <a
                  href="mailto:info@premiumplanning.com"
                  className="hover:text-white transition-colors"
                >
                  info@premiumplanning.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="mt-12 pt-8 border-t border-xanadu-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xanadu-200 font-quicksand text-sm">
              &copy; {new Date().getFullYear()} Premium Planning Studio. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com/company/premium-planning-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xanadu-200 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com/premiumplanningstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xanadu-200 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com/premiumplanningstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xanadu-200 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
