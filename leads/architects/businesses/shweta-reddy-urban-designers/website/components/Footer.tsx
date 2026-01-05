import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-heading font-bold text-copper-400 mb-4">
              Shweta Reddy
            </h3>
            <p className="text-sm mb-4">
              Sustainable design that respects environment and culture. Crafting architectural excellence since 2000.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-copper-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-copper-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-copper-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-copper-400 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-copper-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-copper-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-copper-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-copper-400 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-copper-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="hover:text-copper-400 transition-colors">Landscape Architecture</li>
              <li className="hover:text-copper-400 transition-colors">Urban Planning</li>
              <li className="hover:text-copper-400 transition-colors">Commercial Spaces</li>
              <li className="hover:text-copper-400 transition-colors">Educational Spaces</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-copper-400" />
                <span className="text-sm">Rajouri Garden, New Delhi</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} className="flex-shrink-0 text-copper-400" />
                <span className="text-sm">+91 99999 99999</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} className="flex-shrink-0 text-copper-400" />
                <span className="text-sm">info@shwetareddy.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Shweta Reddy Urban Designers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
