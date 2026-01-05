import Link from "next/link";
import { Facebook, Linkedin, Instagram, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-teal-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              Urban Design Associates
            </h3>
            <p className="text-teal-100 mb-4 font-body">
              Transforming spaces with traditional and modern architectural design since 2015.
            </p>
            <div className="space-y-2">
              <p className="text-sm text-teal-200">
                Council of Architecture: CA/99966/2001
              </p>
              <p className="text-sm text-teal-200">
                IGBC Certified | IIID Member
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/" className="text-teal-100 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-teal-100 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-teal-100 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-teal-100 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-teal-100 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 font-body">
              <li className="text-teal-100">Urban Planning</li>
              <li className="text-teal-100">Educational Spaces</li>
              <li className="text-teal-100">Residential Design</li>
              <li className="text-teal-100">Commercial Spaces</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 text-primary-light flex-shrink-0 mt-0.5" />
                <span className="text-teal-100">Defence Colony, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-primary-light flex-shrink-0" />
                <a href="tel:+919823917428" className="text-teal-100 hover:text-white transition-colors">
                  +91-9823917428
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-primary-light flex-shrink-0" />
                <a href="mailto:info@urbandesignasso.com" className="text-teal-100 hover:text-white transition-colors">
                  info@urbandesignasso.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-teal-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-teal-200 text-sm font-body">
              © 2025 Urban Design Associates. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a
                href="https://facebook.com/urbandesignassociates"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-100 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="https://linkedin.com/company/urban-design-associates"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-100 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://instagram.com/urbandesignassociates"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-100 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
