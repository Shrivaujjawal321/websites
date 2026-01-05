import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold text-primary">
              Elite Planning Studio
            </h3>
            <p className="text-gray-300 font-body text-sm">
              21 years of architectural excellence in Connaught Place, creating spaces that inspire and endure.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href="https://linkedin.com/company/elite-planning-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/eliteplanningstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/eliteplanningstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/" className="text-gray-300 hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-300 hover:text-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Our Services</h4>
            <ul className="space-y-2 font-body text-gray-300">
              <li>Commercial Spaces</li>
              <li>Sustainable Architecture</li>
              <li>Hospitality Design</li>
              <li>Interior Design</li>
              <li>Planning & Consultation</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start space-x-3 text-gray-300">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-primary" />
                <span className="text-sm">Connaught Place, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="flex-shrink-0 text-primary" />
                <div className="text-sm">
                  <a href="tel:+911170963800" className="text-gray-300 hover:text-primary transition-colors block">
                    +91-11-70963800
                  </a>
                  <a href="tel:+919993084906" className="text-gray-300 hover:text-primary transition-colors block">
                    +91-9993084906
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-3 text-gray-300">
                <Mail size={18} className="flex-shrink-0 text-primary" />
                <a href="mailto:contact@eliteplanningst@hotmail.com" className="text-sm hover:text-primary transition-colors">
                  contact@eliteplanningst@hotmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm font-body">
              © {currentYear} Elite Planning Studio. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm font-body">
              <span className="text-gray-400">IIA Member</span>
              <span className="text-gray-400">|</span>
              <span className="text-gray-400">IGBC Certified</span>
              <span className="text-gray-400">|</span>
              <span className="text-gray-400">CA/81195/2010</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
