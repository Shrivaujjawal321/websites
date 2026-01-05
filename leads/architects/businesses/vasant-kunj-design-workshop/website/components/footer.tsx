import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-2xl font-bold text-white mb-4">
              Vasant Kunj Design Workshop
            </h3>
            <p className="font-body text-gray-400 mb-6 leading-relaxed">
              Human-centric design focused on user experience. Transforming spaces with industrial chic aesthetics.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-celadon-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-celadon-600 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-celadon-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-celadon-600 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="font-body hover:text-celadon-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="font-body hover:text-celadon-400 transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="font-body hover:text-celadon-400 transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-body hover:text-celadon-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-4">
              Our Services
            </h4>
            <ul className="space-y-3">
              <li className="font-body">Healthcare Architecture</li>
              <li className="font-body">Hospitality Design</li>
              <li className="font-body">Industrial Chic Interiors</li>
              <li className="font-body">3D Visualization</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-4">
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-celadon-400 mt-1 flex-shrink-0" />
                <span className="font-body">Vasant Kunj, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-celadon-400 flex-shrink-0" />
                <a
                  href="tel:+911190772759"
                  className="font-body hover:text-celadon-400 transition-colors"
                >
                  +91-11-90772759
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-celadon-400 flex-shrink-0" />
                <a
                  href="mailto:info@vasantkunjdesig.com"
                  className="font-body hover:text-celadon-400 transition-colors"
                >
                  info@vasantkunjdesig.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="font-body text-gray-400">
            &copy; {new Date().getFullYear()} Vasant Kunj Design Workshop. All rights reserved.
            <span className="block md:inline md:ml-4 mt-2 md:mt-0">
              18 Years of Architectural Excellence
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
