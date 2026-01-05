import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-payne-dark text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-neuton text-2xl font-bold mb-4">
              Sanjay Verma Architectural Services
            </h3>
            <p className="text-payne-200 font-chivo mb-4">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-payne-300 hover:text-payne-light transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-payne-300 hover:text-payne-light transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-payne-300 hover:text-payne-light transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-payne-300 hover:text-payne-light transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-neuton text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-chivo">
              <li>
                <Link
                  href="/about"
                  className="text-payne-200 hover:text-payne-light transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-payne-200 hover:text-payne-light transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-payne-200 hover:text-payne-light transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-payne-200 hover:text-payne-light transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-neuton text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2 font-chivo">
              <li className="text-payne-200">Heritage Conservation</li>
              <li className="text-payne-200">Residential Design</li>
              <li className="text-payne-200">Commercial Spaces</li>
              <li className="text-payne-200">Interior Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-neuton text-lg font-bold mb-4">Contact</h4>
            <ul className="space-y-3 font-chivo">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-payne-light mt-1 flex-shrink-0" />
                <span className="text-payne-200">Mayur Vihar, Delhi NCR</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={20} className="text-payne-light mt-1 flex-shrink-0" />
                <a
                  href="tel:+911123761837"
                  className="text-payne-200 hover:text-payne-light transition-colors"
                >
                  +91-11-23761837
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={20} className="text-payne-light mt-1 flex-shrink-0" />
                <a
                  href="mailto:contact@sanjayvermaarch@gmail.com"
                  className="text-payne-200 hover:text-payne-light transition-colors break-all"
                >
                  contact@sanjayvermaarch@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-payne-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-payne-300 font-chivo text-sm mb-4 md:mb-0">
              &copy; 2025 Sanjay Verma Architectural Services. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm font-chivo">
              <a href="#" className="text-payne-300 hover:text-payne-light transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-payne-300 hover:text-payne-light transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
