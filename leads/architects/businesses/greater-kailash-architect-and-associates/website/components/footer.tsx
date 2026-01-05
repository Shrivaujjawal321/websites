import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold font-heading text-primary mb-4">
              Greater Kailash Architect & Associates
            </h3>
            <p className="text-primary-200 font-body mb-4">
              Innovative solutions for modern living challenges
            </p>
            <p className="text-sm text-primary-300 font-body">
              11 years of architectural excellence
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold font-heading text-aqua mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="text-primary-200 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-primary-200 hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-primary-200 hover:text-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-primary-200 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold font-heading text-aqua mb-4">Our Services</h4>
            <ul className="space-y-2 font-body text-primary-200">
              <li>Hospitality Design</li>
              <li>Landscape Architecture</li>
              <li>Interior Architecture</li>
              <li>Urban Planning</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold font-heading text-aqua mb-4">Contact Us</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start gap-2 text-primary-200">
                <MapPin size={20} className="text-primary mt-1 flex-shrink-0" />
                <span>Hauz Khas, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2 text-primary-200">
                <Phone size={20} className="text-primary flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+911142485288" className="hover:text-primary transition-colors">
                    +91-11-42485288
                  </a>
                  <a href="tel:+917094215574" className="hover:text-primary transition-colors">
                    +91-7094215574
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2 text-primary-200">
                <Mail size={20} className="text-primary flex-shrink-0" />
                <a
                  href="mailto:contact@greaterkailasha@hotmail.com"
                  className="hover:text-primary transition-colors break-all"
                >
                  contact@greaterkailasha@hotmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-300 text-sm font-body text-center md:text-left">
              © 2025 Greater Kailash Architect & Associates. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Link
                href="/privacy"
                className="text-primary-300 hover:text-primary text-sm transition-colors font-body"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-primary-300 hover:text-primary text-sm transition-colors font-body"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
