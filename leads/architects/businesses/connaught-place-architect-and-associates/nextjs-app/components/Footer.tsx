import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-clay-900 text-cream-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-spectral text-2xl font-bold mb-4 text-terracotta-300">
              Connaught Place Architect & Associates
            </h3>
            <p className="font-poppins text-cream-200 mb-4">
              Crafting architectural excellence with sustainable green design since 2000.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-4 text-terracotta-300">
              Quick Links
            </h4>
            <ul className="space-y-2 font-poppins">
              <li>
                <Link href="/" className="text-cream-200 hover:text-terracotta-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-cream-200 hover:text-terracotta-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-cream-200 hover:text-terracotta-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-cream-200 hover:text-terracotta-400 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-cream-200 hover:text-terracotta-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-4 text-terracotta-300">
              Our Services
            </h4>
            <ul className="space-y-2 font-poppins text-cream-200">
              <li>Educational Spaces</li>
              <li>Healthcare Architecture</li>
              <li>Hospitality Design</li>
              <li>Sustainable Green Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-4 text-terracotta-300">
              Contact Us
            </h4>
            <ul className="space-y-3 font-poppins text-cream-200">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-terracotta-400" />
                <span>Connaught Place, New Delhi</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} className="flex-shrink-0 text-terracotta-400" />
                <span>+91 99999 99999</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} className="flex-shrink-0 text-terracotta-400" />
                <span>info@cparchitects.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-clay-700 mt-8 pt-8 text-center font-poppins text-cream-300">
          <p>&copy; {currentYear} Connaught Place Architect & Associates. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
