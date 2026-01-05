import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold font-quicksand mb-4 text-jade-300">
              Elite Design Consultancy
            </h3>
            <p className="font-hind text-gray-300 mb-4">
              Crafting architectural excellence since 2001. Transforming visions into iconic structures.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-jade-300 transition-colors duration-200">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-jade-300 transition-colors duration-200">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-jade-300 transition-colors duration-200">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-quicksand font-bold text-lg mb-4 text-jade-300">
              Quick Links
            </h4>
            <ul className="space-y-3 font-hind">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-jade-300 transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-jade-300 transition-colors duration-200">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-300 hover:text-jade-300 transition-colors duration-200">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-jade-300 transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-quicksand font-bold text-lg mb-4 text-jade-300">
              Our Services
            </h4>
            <ul className="space-y-3 font-hind">
              <li className="text-gray-300">Heritage Conservation</li>
              <li className="text-gray-300">Hospitality Design</li>
              <li className="text-gray-300">Residential Projects</li>
              <li className="text-gray-300">Commercial Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-quicksand font-bold text-lg mb-4 text-jade-300">
              Contact Us
            </h4>
            <ul className="space-y-3 font-hind">
              <li className="flex items-start space-x-3 text-gray-300">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-jade-300" />
                <span>Okhla, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-300">
                <Phone size={18} className="flex-shrink-0 text-jade-300" />
                <span>+91-9827602156</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-300">
                <Mail size={18} className="flex-shrink-0 text-jade-300" />
                <span>info@elitedesigncons.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Professional Affiliations */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="font-hind text-gray-400 text-sm">
                Professional Memberships: IIA, IGBC, IIID
              </p>
            </div>
            <div>
              <p className="font-hind text-gray-400 text-sm">
                Registration: CA/90996/1998
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-700 text-center">
          <p className="font-hind text-gray-400 text-sm">
            © 2025 Elite Design Consultancy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
