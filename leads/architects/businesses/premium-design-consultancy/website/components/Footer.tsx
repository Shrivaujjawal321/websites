import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="font-fraunces text-2xl font-bold text-white mb-4 bg-gradient-to-r from-amaranth to-amaranth-light bg-clip-text text-transparent">
              Premium Design Consultancy
            </h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Sustainable design that respects environment and culture. Transforming spaces with minimalist design excellence.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amaranth transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amaranth transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amaranth transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amaranth transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-fraunces text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="hover:text-amaranth transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-amaranth transition-colors duration-300">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-amaranth transition-colors duration-300">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amaranth transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-fraunces text-lg font-semibold text-white mb-4">Our Services</h4>
            <ul className="space-y-3">
              <li className="hover:text-amaranth transition-colors duration-300 cursor-pointer">
                Educational Spaces
              </li>
              <li className="hover:text-amaranth transition-colors duration-300 cursor-pointer">
                Commercial Spaces
              </li>
              <li className="hover:text-amaranth transition-colors duration-300 cursor-pointer">
                Healthcare Architecture
              </li>
              <li className="hover:text-amaranth transition-colors duration-300 cursor-pointer">
                Heritage Conservation
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-fraunces text-lg font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amaranth flex-shrink-0 mt-1" />
                <span className="text-gray-400">Vasant Vihar, Delhi NCR</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-amaranth flex-shrink-0" />
                <a href="tel:+911154595694" className="text-gray-400 hover:text-amaranth transition-colors">
                  +91-11-54595694
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-amaranth flex-shrink-0" />
                <a href="mailto:contact@premiumdesignco@gmail.com" className="text-gray-400 hover:text-amaranth transition-colors break-all">
                  contact@premiumdesignco@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-gray-800">
          <div className="text-center">
            <div className="font-fraunces text-3xl font-bold text-amaranth mb-1">114+</div>
            <div className="text-sm text-gray-400">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="font-fraunces text-3xl font-bold text-amaranth mb-1">19</div>
            <div className="text-sm text-gray-400">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="font-fraunces text-3xl font-bold text-amaranth mb-1">3</div>
            <div className="text-sm text-gray-400">Team Members</div>
          </div>
          <div className="text-center">
            <div className="font-fraunces text-3xl font-bold text-amaranth mb-1">95%</div>
            <div className="text-sm text-gray-400">Client Satisfaction</div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              &copy; 2025 Premium Design Consultancy. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-amaranth transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-amaranth transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
