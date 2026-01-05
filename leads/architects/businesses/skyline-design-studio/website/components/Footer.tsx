import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-primary/20">
      <div className="container mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h4 className="font-heading text-2xl font-bold text-primary mb-4">
              Skyline Design Studio
            </h4>
            <p className="font-body text-accent-dark leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal. 22 years of architectural excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xl font-bold text-accent mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="font-body text-accent-dark hover:text-primary transition-colors duration-300"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="font-body text-accent-dark hover:text-primary transition-colors duration-300"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="font-body text-accent-dark hover:text-primary transition-colors duration-300"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-body text-accent-dark hover:text-primary transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-xl font-bold text-accent mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 font-body text-accent-dark">
                <MapPin className="text-primary mt-1 flex-shrink-0" size={20} />
                <span>Nehru Place, Delhi NCR</span>
              </li>
              <li className="flex items-center gap-3 font-body text-accent-dark">
                <Phone className="text-primary flex-shrink-0" size={20} />
                <a
                  href="tel:+911152189987"
                  className="hover:text-primary transition-colors duration-300"
                >
                  +91-11-52189987
                </a>
              </li>
              <li className="flex items-center gap-3 font-body text-accent-dark">
                <Mail className="text-primary flex-shrink-0" size={20} />
                <a
                  href="mailto:info@skylinedesignst.com"
                  className="hover:text-primary transition-colors duration-300"
                >
                  info@skylinedesignst.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/20 pt-6 text-center">
          <p className="font-body text-accent-dark text-sm">
            &copy; {new Date().getFullYear()} Skyline Design Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
