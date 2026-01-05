import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-teal-dark text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold font-spectral mb-4">
              Vasant Kunj Architectural Services
            </h3>
            <p className="text-teal-light font-assistant mb-4">
              Transforming spaces with sustainable green architecture design since 2005
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-teal-light hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-teal-light hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-teal-light hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-teal-light hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold font-spectral mb-4">Quick Links</h4>
            <ul className="space-y-2 font-assistant">
              <li>
                <Link href="/" className="text-teal-light hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-teal-light hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-teal-light hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-teal-light hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-teal-light hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold font-spectral mb-4">Our Services</h4>
            <ul className="space-y-2 font-assistant text-teal-light">
              <li>Sustainable Architecture</li>
              <li>Healthcare Architecture</li>
              <li>Residential Design</li>
              <li>Commercial Projects</li>
              <li>Interior Design</li>
              <li>Urban Planning</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold font-spectral mb-4">Contact Us</h4>
            <ul className="space-y-3 font-assistant">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-teal-light flex-shrink-0 mt-1" />
                <span className="text-teal-light">
                  Janakpuri, New Delhi, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-teal-light flex-shrink-0" />
                <a
                  href="tel:+919999999999"
                  className="text-teal-light hover:text-white transition-colors"
                >
                  +91 99999 99999
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-teal-light flex-shrink-0" />
                <a
                  href="mailto:info@vasantkunj-arch.com"
                  className="text-teal-light hover:text-white transition-colors"
                >
                  info@vasantkunj-arch.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-teal mt-8 pt-8 text-center">
          <p className="text-teal-light font-assistant text-sm">
            &copy; {new Date().getFullYear()} Vasant Kunj Architectural Services. All rights reserved.
          </p>
          <p className="text-teal-light font-assistant text-xs mt-2">
            19 years of excellence in sustainable green architecture
          </p>
        </div>
      </div>
    </footer>
  );
}
