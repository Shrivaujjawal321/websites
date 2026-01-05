import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-wisteria-dark text-wisteria-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-heading font-bold text-wisteria-primary mb-4">
              Meera Arora Design & Build
            </h3>
            <p className="font-body text-wisteria-light/80 mb-4">
              Innovative solutions for modern living challenges through sustainable green architecture.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/meera-arora-design---build"
                target="_blank"
                rel="noopener noreferrer"
                className="text-wisteria-light hover:text-wisteria-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://instagram.com/meeraaroradesignbuild"
                target="_blank"
                rel="noopener noreferrer"
                className="text-wisteria-light hover:text-wisteria-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://facebook.com/meeraaroradesignbuild"
                target="_blank"
                rel="noopener noreferrer"
                className="text-wisteria-light hover:text-wisteria-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-heading font-bold text-wisteria-primary mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="hover:text-wisteria-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-wisteria-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-wisteria-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-wisteria-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-heading font-bold text-wisteria-primary mb-4">
              Services
            </h4>
            <ul className="space-y-2 font-body">
              <li className="hover:text-wisteria-primary transition-colors">Educational Spaces</li>
              <li className="hover:text-wisteria-primary transition-colors">Interior Architecture</li>
              <li className="hover:text-wisteria-primary transition-colors">Residential Design</li>
              <li className="hover:text-wisteria-primary transition-colors">Hospitality Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-heading font-bold text-wisteria-primary mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start space-x-2">
                <MapPin size={20} className="text-wisteria-primary mt-1 flex-shrink-0" />
                <span>Defence Colony, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={20} className="text-wisteria-primary flex-shrink-0" />
                <a href="tel:+918860007523" className="hover:text-wisteria-primary transition-colors">
                  +91-8860007523
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={20} className="text-wisteria-primary flex-shrink-0" />
                <a
                  href="mailto:contact@meeraaroradesig@yahoo.com"
                  className="hover:text-wisteria-primary transition-colors break-all"
                >
                  contact@meeraaroradesig@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Professional Affiliations */}
        <div className="mt-8 pt-8 border-t border-wisteria-primary/20">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-body text-wisteria-light/80 mb-4 md:mb-0">
              Professional Affiliations: IIA | IGBC | IIID
            </p>
            <p className="font-body text-wisteria-light/80">
              © 2025 Meera Arora Design & Build. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
