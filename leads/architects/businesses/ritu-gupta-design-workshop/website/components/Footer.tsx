import Link from "next/link";
import { Mail, Phone, MapPin, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-wenge-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-heading font-bold mb-4">
              Ritu Gupta Design Workshop
            </h3>
            <p className="text-gray-300 font-body mb-4">
              Innovative solutions for modern living challenges
            </p>
            <p className="text-sm text-gray-400 font-body">
              Crafting architectural excellence since 2006
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-wenge-light transition-colors duration-300"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-300 hover:text-wenge-light transition-colors duration-300"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-gray-300 hover:text-wenge-light transition-colors duration-300"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-wenge-light transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Our Services</h4>
            <ul className="space-y-2 font-body text-gray-300">
              <li>Residential Design</li>
              <li>Hospitality Design</li>
              <li>Landscape Architecture</li>
              <li>Sustainable Architecture</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-wenge-light flex-shrink-0 mt-1" />
                <span className="text-gray-300">
                  Rajouri Garden, Delhi NCR
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-wenge-light flex-shrink-0" />
                <a
                  href="tel:+911152306171"
                  className="text-gray-300 hover:text-wenge-light transition-colors"
                >
                  +91-11-52306171
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-wenge-light flex-shrink-0" />
                <a
                  href="mailto:info@rituguptadesign.com"
                  className="text-gray-300 hover:text-wenge-light transition-colors"
                >
                  info@rituguptadesign.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-wenge/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 font-body text-sm mb-4 md:mb-0">
              &copy; 2025 Ritu Gupta Design Workshop. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a
                href="#"
                className="text-gray-400 hover:text-wenge-light transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-wenge-light transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-wenge-light transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
