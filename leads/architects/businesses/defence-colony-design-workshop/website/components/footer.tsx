import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-heading font-bold text-primary mb-4">
              Defence Colony Design Workshop
            </h3>
            <p className="font-body text-sm text-gray-300 mb-4">
              Transforming visions into iconic structures with 12 years of architectural excellence in Shahdara.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/defence-colony-design-workshop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/defencecolonydesignworkshop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/defencecolonydesignworkshop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="font-body text-sm text-gray-300 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="font-body text-sm text-gray-300 hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="font-body text-sm text-gray-300 hover:text-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-body text-sm text-gray-300 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="font-body text-sm text-gray-300">Hospitality Design</li>
              <li className="font-body text-sm text-gray-300">Educational Spaces</li>
              <li className="font-body text-sm text-gray-300">Residential Design</li>
            </ul>
            <div className="mt-4">
              <h5 className="text-sm font-heading font-semibold mb-2">Affiliations</h5>
              <ul className="space-y-1">
                <li className="font-body text-xs text-gray-400">IIA - Associate Member</li>
                <li className="font-body text-xs text-gray-400">IIID - Member</li>
                <li className="font-body text-xs text-gray-400">IGBC - Certified Professional</li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-primary flex-shrink-0 mt-0.5" />
                <span className="font-body text-sm text-gray-300">
                  Shahdara, Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-primary flex-shrink-0" />
                <div className="font-body text-sm text-gray-300">
                  <div>+91-11-29413776</div>
                  <div>+91-8851614453</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-primary flex-shrink-0" />
                <a
                  href="mailto:contact@defencecolonyde@hotmail.com"
                  className="font-body text-sm text-gray-300 hover:text-primary transition-colors"
                >
                  contact@defencecolonyde@hotmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="font-body text-sm text-gray-400">
            © {new Date().getFullYear()} Defence Colony Design Workshop. All rights reserved.
          </p>
          <p className="font-body text-xs text-gray-500 mt-2">
            Council of Architecture Registration: CA/28898/2003
          </p>
        </div>
      </div>
    </footer>
  );
}
