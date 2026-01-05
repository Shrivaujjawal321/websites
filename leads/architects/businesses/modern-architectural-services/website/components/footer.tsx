import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-heading font-bold text-white mb-4">
              Modern Architectural Services
            </h3>
            <p className="font-body text-light/80 mb-4">
              12 years of architectural excellence in Model Town, creating spaces that inspire and endure.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/modern-architectural-services"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/modernarchitecturalservices"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/modernarchitecturalservices"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-bold text-white mb-4">
              Our Services
            </h4>
            <ul className="space-y-2 font-body">
              <li className="text-light/80">Commercial Spaces</li>
              <li className="text-light/80">Healthcare Architecture</li>
              <li className="text-light/80">Sustainable Architecture</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-bold text-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="text-light/80">
                  Model Town<br />Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="flex-shrink-0" />
                <span className="text-light/80">+91-9922275522</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="flex-shrink-0" />
                <a
                  href="mailto:info@modernarchitect.com"
                  className="text-light/80 hover:text-white transition-colors"
                >
                  info@modernarchitect.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-light/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-body text-light/60 text-sm">
              &copy; {currentYear} Modern Architectural Services. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0 font-body text-sm">
              <span className="text-light/60">COA Reg: CA/58123/2014</span>
              <span className="text-light/60">IIID Member</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
