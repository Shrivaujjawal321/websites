import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="font-heading text-2xl font-bold text-primary-light">
              Nikhil Malhotra Urban Designers
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal.
              Award-winning architecture firm with 15 years of excellence.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/20 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/20 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/20 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/20 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-primary-light">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-primary-light transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-primary-light transition-colors text-sm">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-300 hover:text-primary-light transition-colors text-sm">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-primary-light transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-primary-light">Our Services</h4>
            <ul className="space-y-2">
              <li className="text-gray-300 text-sm">Hospitality Design</li>
              <li className="text-gray-300 text-sm">Heritage Conservation</li>
              <li className="text-gray-300 text-sm">Urban Planning</li>
              <li className="text-gray-300 text-sm">Interior Architecture</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-primary-light">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-primary-light mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  Green Park, Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-primary-light flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  <div>+91-11-95985986</div>
                  <div>+91-8883206681</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-primary-light flex-shrink-0" />
                <a
                  href="mailto:contact@nikhilmalhotrau@rediffmail.com"
                  className="text-gray-300 hover:text-primary-light transition-colors text-sm break-all"
                >
                  contact@nikhilmalhotrau@rediffmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; 2025 Nikhil Malhotra Urban Designers. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="#" className="text-gray-400 hover:text-primary-light transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-primary-light transition-colors text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
