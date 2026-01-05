import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-palatinate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-philosopher font-bold text-white mb-4">
              Sanjay Malhotra Urban Designers
            </h3>
            <p className="font-exo text-palatinate-100 mb-4 max-w-md">
              Transforming urban landscapes with innovative design solutions.
              We create sustainable, functional, and beautiful spaces that enhance
              communities and improve quality of life.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-palatinate-100 hover:text-white transition-colors duration-200">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-palatinate-100 hover:text-white transition-colors duration-200">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-palatinate-100 hover:text-white transition-colors duration-200">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-philosopher font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-exo">
              <li>
                <Link href="/" className="text-palatinate-100 hover:text-white transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-palatinate-100 hover:text-white transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-palatinate-100 hover:text-white transition-colors duration-200">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-palatinate-100 hover:text-white transition-colors duration-200">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-palatinate-100 hover:text-white transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-philosopher font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 font-exo">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-palatinate-light mt-1 flex-shrink-0" />
                <span className="text-palatinate-100">
                  123 Design Street, Urban Center, City 110001
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-palatinate-light flex-shrink-0" />
                <a href="tel:+919876543210" className="text-palatinate-100 hover:text-white transition-colors duration-200">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-palatinate-light flex-shrink-0" />
                <a href="mailto:info@sanjaymalhotra.com" className="text-palatinate-100 hover:text-white transition-colors duration-200">
                  info@sanjaymalhotra.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-palatinate-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-exo text-palatinate-100 text-sm">
              &copy; {new Date().getFullYear()} Sanjay Malhotra Urban Designers. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#" className="font-exo text-palatinate-100 hover:text-white text-sm transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="#" className="font-exo text-palatinate-100 hover:text-white text-sm transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
