import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-taupe text-sand-light">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-heading font-bold text-sand">
              Innovative Architecture Studio
            </h3>
            <p className="font-body text-sm leading-relaxed opacity-90">
              15 years of architectural excellence in Janakpuri. Creating spaces
              that inspire, function flawlessly, and stand the test of time.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/innovative-architecture-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sand transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/innovativearchitecturestudio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sand transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/innovativearchitecturestudio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sand transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-heading font-bold text-sand">
              Quick Links
            </h4>
            <ul className="space-y-2 font-body text-sm">
              <li>
                <Link
                  href="/"
                  className="hover:text-sand transition-colors duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-sand transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-sand transition-colors duration-200"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-sand transition-colors duration-200"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-sand transition-colors duration-200"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-heading font-bold text-sand">
              Our Services
            </h4>
            <ul className="space-y-2 font-body text-sm">
              <li className="opacity-90">Educational Spaces</li>
              <li className="opacity-90">Interior Architecture</li>
              <li className="opacity-90">Sustainable Green Architecture</li>
              <li className="opacity-90">Design Consultation</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-heading font-bold text-sand">
              Contact Us
            </h4>
            <ul className="space-y-3 font-body text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="opacity-90">
                  Janakpuri<br />Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="flex-shrink-0" />
                <div className="flex flex-col opacity-90">
                  <a
                    href="tel:+911189728459"
                    className="hover:text-sand transition-colors duration-200"
                  >
                    +91-11-89728459
                  </a>
                  <a
                    href="tel:+917027482638"
                    className="hover:text-sand transition-colors duration-200"
                  >
                    +91-7027482638
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="flex-shrink-0" />
                <a
                  href="mailto:contact@innovativearchi@gmail.com"
                  className="hover:text-sand transition-colors duration-200 opacity-90 break-all"
                >
                  contact@innovativearchi@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-sand/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-body text-sm opacity-80 text-center md:text-left">
              {currentYear} Innovative Architecture Studio. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 font-body text-sm opacity-80">
              <span>COA Reg: CA/32100/1998</span>
              <span>|</span>
              <span>IGBC Member</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
