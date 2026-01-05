import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="font-heading text-2xl font-bold text-persianrose-400">
              Shweta Jain Architect & Associates
            </h3>
            <p className="text-gray-400">
              Crafting architectural excellence since 2000. Transforming spaces with traditional and modern design elements.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-persianrose-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-persianrose-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-persianrose-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-400 hover:text-persianrose-400 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-persianrose-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold">Our Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Landscape Architecture</li>
              <li>Heritage Conservation</li>
              <li>Interior Architecture</li>
              <li>Residential Design</li>
              <li>Commercial Projects</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold">Contact Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 text-persianrose-400 flex-shrink-0" />
                <span>Rajouri Garden, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-persianrose-400 flex-shrink-0" />
                <a href="tel:+917065140066" className="hover:text-persianrose-400 transition-colors">
                  +91-7065140066
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-persianrose-400 flex-shrink-0" />
                <a href="mailto:contact@shwetajainarchi@outlook.com" className="hover:text-persianrose-400 transition-colors break-all">
                  contact@shwetajainarchi@outlook.com
                </a>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex gap-4 pt-4">
              <a
                href="https://facebook.com/shwetajainarchitectassociates"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-persianrose-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/company/shweta-jain-architect---associates"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-persianrose-600 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/shwetajainarchitectassociates"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-persianrose-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; {currentYear} Shweta Jain Architect & Associates. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
