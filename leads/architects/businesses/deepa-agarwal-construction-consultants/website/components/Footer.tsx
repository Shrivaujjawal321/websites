import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-aubergine-950 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Section */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4 text-mauve-light">
              Deepa Agarwal
            </h3>
            <p className="font-body text-mauve mb-4">
              12 years of architectural excellence in Model Town, creating spaces that inspire and endure.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/deepa-agarwal-construction-consultants"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-aubergine-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/deepaagarwalconstructionconsultants"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-aubergine-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/deepaagarwalconstructionconsultants"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-aubergine-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-mauve-light">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/" className="hover:text-aubergine-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-aubergine-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services/" className="hover:text-aubergine-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio/" className="hover:text-aubergine-400 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-aubergine-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-mauve-light">Our Services</h4>
            <ul className="space-y-2 font-body text-mauve">
              <li>Heritage Conservation</li>
              <li>Educational Spaces</li>
              <li>Interior Architecture</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-mauve-light">Contact Us</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-aubergine-400 flex-shrink-0 mt-1" />
                <span className="text-mauve">Model Town, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-aubergine-400 flex-shrink-0" />
                <a href="tel:+919878787639" className="text-mauve hover:text-aubergine-400 transition-colors">
                  +91-9878787639
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-aubergine-400 flex-shrink-0" />
                <a href="mailto:info@deepaagarwalcon.com" className="text-mauve hover:text-aubergine-400 transition-colors">
                  info@deepaagarwalcon.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-aubergine-800 mt-12 pt-8 text-center">
          <p className="font-body text-mauve text-sm">
            &copy; {new Date().getFullYear()} Deepa Agarwal Construction Consultants. All rights reserved.
          </p>
          <div className="mt-2 text-sm text-mauve">
            <span>IIID Member</span>
            <span className="mx-2">•</span>
            <span>IIA Associate</span>
            <span className="mx-2">•</span>
            <span>CA/64869/2009</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
