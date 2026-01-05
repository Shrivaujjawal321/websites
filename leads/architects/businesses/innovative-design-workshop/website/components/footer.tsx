import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-alegreya font-bold text-primary">
              Innovative Design Workshop
            </h3>
            <p className="font-alegreyaSans text-primary-light text-sm">
              Timeless architecture rooted in contextual sensitivity
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/innovative-design-workshop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-light hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/innovativedesignworkshop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-light hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/innovativedesignworkshop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-light hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-alegreya font-semibold text-primary mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 font-alegreyaSans">
              <li>
                <Link
                  href="/about"
                  className="text-primary-light hover:text-primary transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-primary-light hover:text-primary transition-colors text-sm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-primary-light hover:text-primary transition-colors text-sm"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-primary-light hover:text-primary transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-alegreya font-semibold text-primary mb-4">
              Contact
            </h4>
            <ul className="space-y-3 font-alegreyaSans">
              <li className="flex items-start space-x-2 text-sm">
                <MapPin size={16} className="text-secondary mt-1 flex-shrink-0" />
                <span className="text-primary-light">
                  Hauz Khas, Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-2 text-sm">
                <Phone size={16} className="text-secondary flex-shrink-0" />
                <a
                  href="tel:+911140889258"
                  className="text-primary-light hover:text-primary transition-colors"
                >
                  +91-11-40889258
                </a>
              </li>
              <li className="flex items-center space-x-2 text-sm">
                <Phone size={16} className="text-secondary flex-shrink-0" />
                <a
                  href="tel:+918836213597"
                  className="text-primary-light hover:text-primary transition-colors"
                >
                  +91-8836213597
                </a>
              </li>
              <li className="flex items-center space-x-2 text-sm">
                <Mail size={16} className="text-secondary flex-shrink-0" />
                <a
                  href="mailto:contact@innovativedesig@rediffmail.com"
                  className="text-primary-light hover:text-primary transition-colors break-all"
                >
                  contact@innovativedesig@rediffmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Professional Affiliations */}
          <div>
            <h4 className="text-lg font-alegreya font-semibold text-primary mb-4">
              Affiliations
            </h4>
            <ul className="space-y-2 font-alegreyaSans text-sm text-primary-light">
              <li>IGBC - Indian Green Building Council</li>
              <li>IIID - Institute of Indian Interior Designers</li>
              <li>IIA - Indian Institute of Architects</li>
              <li className="mt-4 pt-2 border-t border-primary/20">
                <span className="text-xs">Council of Architecture</span>
                <br />
                <span className="text-xs">Reg: CA/78210/2004</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-alegreyaSans text-sm text-primary-light text-center md:text-left">
              &copy; {new Date().getFullYear()} Innovative Design Workshop. All rights reserved.
            </p>
            <p className="font-alegreyaSans text-sm text-primary-light text-center md:text-right">
              10+ Years of Excellence | 141+ Projects Completed
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
