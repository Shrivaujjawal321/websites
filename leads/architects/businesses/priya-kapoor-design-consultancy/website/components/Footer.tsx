import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-rifle-dark text-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-2xl text-stone-50 mb-4">
              Priya Kapoor Design Consultancy
            </h3>
            <p className="text-stone-300 mb-6 max-w-md">
              Human-centric design focused on user experience. Creating sustainable,
              beautiful spaces that inspire and endure for over 23 years.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-rifle flex items-center justify-center hover:bg-rifle-light transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-rifle flex items-center justify-center hover:bg-rifle-light transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-rifle flex items-center justify-center hover:bg-rifle-light transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-rifle flex items-center justify-center hover:bg-rifle-light transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg text-stone-50 mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-stone-300 hover:text-rifle-lighter transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-stone-300 hover:text-rifle-lighter transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-stone-300 hover:text-rifle-lighter transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-stone-300 hover:text-rifle-lighter transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg text-stone-50 mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-rifle-lighter mt-1 flex-shrink-0" />
                <span className="text-stone-300">
                  Vasant Vihar<br />
                  Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-rifle-lighter flex-shrink-0" />
                <div className="text-stone-300">
                  <a href="tel:+911146629681" className="block hover:text-rifle-lighter transition-colors">
                    +91-11-46629681
                  </a>
                  <a href="tel:+917036880159" className="block hover:text-rifle-lighter transition-colors">
                    +91-7036880159
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-rifle-lighter flex-shrink-0" />
                <a
                  href="mailto:contact@priyakapoordesi@yahoo.com"
                  className="text-stone-300 hover:text-rifle-lighter transition-colors break-all"
                >
                  contact@priyakapoordesi@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-rifle/50">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-stone-400 text-sm">
              &copy; {new Date().getFullYear()} Priya Kapoor Design Consultancy. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="#" className="text-stone-400 hover:text-rifle-lighter transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-stone-400 hover:text-rifle-lighter transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
