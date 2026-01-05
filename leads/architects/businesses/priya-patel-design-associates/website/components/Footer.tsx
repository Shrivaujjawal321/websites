import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-heading font-bold text-white mb-4">
              Priya Patel Design Associates
            </h3>
            <p className="text-gray-400 mb-4 font-body">
              Creating spaces that blend functionality with aesthetic appeal. 20+ years of architectural excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-frenchrose-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-frenchrose-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-frenchrose-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-frenchrose-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="hover:text-frenchrose-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-frenchrose-400 transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-frenchrose-400 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-frenchrose-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 font-body">
              <li className="hover:text-frenchrose-400 transition-colors cursor-pointer">
                Urban Planning
              </li>
              <li className="hover:text-frenchrose-400 transition-colors cursor-pointer">
                Residential Design
              </li>
              <li className="hover:text-frenchrose-400 transition-colors cursor-pointer">
                Hospitality Design
              </li>
              <li className="hover:text-frenchrose-400 transition-colors cursor-pointer">
                Heritage Conservation
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-bold text-white mb-4">Contact Info</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 mt-0.5 text-frenchrose-400 flex-shrink-0" />
                <span>Defence Colony, Delhi NCR, India</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-2 text-frenchrose-400 flex-shrink-0" />
                <a href="tel:+919838740606" className="hover:text-frenchrose-400 transition-colors">
                  +91-9838740606
                </a>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-2 text-frenchrose-400 flex-shrink-0" />
                <a href="tel:+911168329883" className="hover:text-frenchrose-400 transition-colors">
                  +91-11-68329883
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-2 text-frenchrose-400 flex-shrink-0" />
                <a href="mailto:contact@priyapateldesig@yahoo.com" className="hover:text-frenchrose-400 transition-colors">
                  contact@priyapateldesig@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm font-body mb-4 md:mb-0">
              © {currentYear} Priya Patel Design Associates. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm font-body">
              <Link href="#" className="hover:text-frenchrose-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-frenchrose-400 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
