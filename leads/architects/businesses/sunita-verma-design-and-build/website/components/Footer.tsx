import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold font-arvo text-jasper-300 mb-4">
              Sunita Verma Design & Build
            </h3>
            <p className="text-sm font-lato mb-4">
              Human-centric design focused on user experience. Crafting architectural excellence since 2012.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="hover:text-jasper-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="hover:text-jasper-400 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="hover:text-jasper-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="hover:text-jasper-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold font-arvo text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 font-lato">
              <li>
                <Link href="/about" className="hover:text-jasper-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-jasper-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-jasper-400 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-jasper-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold font-arvo text-white mb-4">Our Services</h4>
            <ul className="space-y-2 font-lato">
              <li className="hover:text-jasper-400 transition-colors cursor-pointer">
                Educational Spaces
              </li>
              <li className="hover:text-jasper-400 transition-colors cursor-pointer">
                Landscape Architecture
              </li>
              <li className="hover:text-jasper-400 transition-colors cursor-pointer">
                Hospitality Design
              </li>
              <li className="hover:text-jasper-400 transition-colors cursor-pointer">
                Urban Planning
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold font-arvo text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 font-lato">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-jasper-400 mt-0.5 flex-shrink-0" />
                <span>Vasant Kunj, Delhi NCR</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-jasper-400 flex-shrink-0" />
                <a href="tel:+911172504667" className="hover:text-jasper-400 transition-colors">
                  +91-11-72504667
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-jasper-400 flex-shrink-0" />
                <a
                  href="mailto:contact@sunitavermadesi@yahoo.com"
                  className="hover:text-jasper-400 transition-colors break-all"
                >
                  contact@sunitavermadesi@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm font-lato">
            &copy; 2025 Sunita Verma Design & Build. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
