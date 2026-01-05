import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-silver-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-xl font-bold text-white mb-4">
              Contemporary Architect
            </h3>
            <p className="font-body text-sm text-silver-400 mb-4">
              Transforming spaces with sustainable green architecture design. Crafting excellence since 2000.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-silver-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-silver-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-silver-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-silver-400 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-sm font-bold text-white mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="font-body text-sm text-silver-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="font-body text-sm text-silver-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="font-body text-sm text-silver-400 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="font-body text-sm text-silver-400 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-body text-sm text-silver-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-body text-sm font-bold text-white mb-4 uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-2">
              <li className="font-body text-sm text-silver-400">Residential Design</li>
              <li className="font-body text-sm text-silver-400">Commercial Architecture</li>
              <li className="font-body text-sm text-silver-400">Interior Design</li>
              <li className="font-body text-sm text-silver-400">Urban Planning</li>
              <li className="font-body text-sm text-silver-400">3D Visualization</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-body text-sm font-bold text-white mb-4 uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-silver-400 mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-silver-400">
                  123 Architecture Lane, Design City, 12345
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-silver-400 flex-shrink-0" />
                <span className="font-body text-sm text-silver-400">
                  +1 (555) 123-4567
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-silver-400 flex-shrink-0" />
                <span className="font-body text-sm text-silver-400">
                  info@contemporaryarchitect.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-pewter-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-body text-sm text-silver-500">
              {currentYear} Contemporary Architect & Associates. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#" className="font-body text-sm text-silver-500 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="font-body text-sm text-silver-500 hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
