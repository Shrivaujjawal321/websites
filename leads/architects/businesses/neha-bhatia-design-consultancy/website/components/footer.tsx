import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-plum-950 text-plum-50">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold font-vidaloka text-white mb-4">
              Neha Bhatia Design Consultancy
            </h3>
            <p className="text-plum-200 font-rubik mb-4">
              Innovative solutions for modern living challenges
            </p>
            <p className="text-plum-300 font-rubik text-sm">
              Crafting architectural excellence since 2012
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold font-vidaloka text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 font-rubik">
              <li>
                <Link href="/about" className="text-plum-200 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-plum-200 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-plum-200 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-plum-200 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold font-vidaloka text-white mb-4">Services</h4>
            <ul className="space-y-2 font-rubik text-plum-200">
              <li>Healthcare Architecture</li>
              <li>Commercial Spaces</li>
              <li>Interior Architecture</li>
              <li>Heritage Conservation</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold font-vidaloka text-white mb-4">Contact</h4>
            <ul className="space-y-3 font-rubik">
              <li className="flex items-start text-plum-200">
                <MapPin size={20} className="mr-2 mt-1 flex-shrink-0 text-berry-400" />
                <span>Civil Lines, Delhi NCR, India</span>
              </li>
              <li className="flex items-center text-plum-200">
                <Phone size={20} className="mr-2 flex-shrink-0 text-berry-400" />
                <a href="tel:+911136014899" className="hover:text-white transition-colors">
                  +91-11-36014899
                </a>
              </li>
              <li className="flex items-center text-plum-200">
                <Mail size={20} className="mr-2 flex-shrink-0 text-berry-400" />
                <a href="mailto:contact@nehabhatiadesig@outlook.com" className="hover:text-white transition-colors break-all">
                  contact@nehabhatiadesig@outlook.com
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex items-center space-x-4 mt-6">
              <a
                href="#"
                className="text-plum-200 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-plum-200 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-plum-200 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-plum-800 mt-12 pt-8 text-center">
          <p className="text-plum-300 font-rubik text-sm">
            © 2025 Neha Bhatia Design Consultancy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
