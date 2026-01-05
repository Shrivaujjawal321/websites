import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-feldgrau-800 text-feldgrau-100">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-heading font-bold text-feldgrau-50 mb-4">
              Premium Design & Build
            </h3>
            <p className="text-sm text-feldgrau-300 mb-4">
              Timeless architecture rooted in contextual sensitivity. 18+ years of excellence in Chanakyapuri.
            </p>
            <p className="text-xs text-feldgrau-400">
              Member of IIID
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-feldgrau-50 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-feldgrau-300 hover:text-feldgrau-100 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-feldgrau-300 hover:text-feldgrau-100 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-sm text-feldgrau-300 hover:text-feldgrau-100 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-feldgrau-300 hover:text-feldgrau-100 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-feldgrau-50 mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              <li className="text-sm text-feldgrau-300">Interior Architecture</li>
              <li className="text-sm text-feldgrau-300">Healthcare Architecture</li>
              <li className="text-sm text-feldgrau-300">Hospitality Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-feldgrau-50 mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-feldgrau-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-feldgrau-300">
                  Chanakyapuri<br />Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-feldgrau-400 flex-shrink-0" />
                <a href="tel:+911181363539" className="text-sm text-feldgrau-300 hover:text-feldgrau-100">
                  +91-11-81363539
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-feldgrau-400 flex-shrink-0" />
                <a href="tel:+918869357278" className="text-sm text-feldgrau-300 hover:text-feldgrau-100">
                  +91-8869357278
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-feldgrau-400 flex-shrink-0" />
                <a href="mailto:contact@premiumdesignan@rediffmail.com" className="text-sm text-feldgrau-300 hover:text-feldgrau-100 break-all">
                  contact@premiumdesignan@rediffmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-feldgrau-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-feldgrau-400">
            © 2025 Premium Design & Build. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="https://linkedin.com/company/premium-design---build"
              target="_blank"
              rel="noopener noreferrer"
              className="text-feldgrau-400 hover:text-feldgrau-100 transition-colors"
            >
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a
              href="https://instagram.com/premiumdesignbuild"
              target="_blank"
              rel="noopener noreferrer"
              className="text-feldgrau-400 hover:text-feldgrau-100 transition-colors"
            >
              <Instagram className="h-5 w-5" />
              <span className="sr-only">Instagram</span>
            </a>
            <a
              href="https://facebook.com/premiumdesignbuild"
              target="_blank"
              rel="noopener noreferrer"
              className="text-feldgrau-400 hover:text-feldgrau-100 transition-colors"
            >
              <Facebook className="h-5 w-5" />
              <span className="sr-only">Facebook</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
