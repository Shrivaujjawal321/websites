import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4 text-primary">
              Vikram Jain Architecture Studio
            </h3>
            <p className="text-gray-300 mb-4">
              Sustainable design that respects environment and culture
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-primary">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-300 hover:text-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-primary">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Residential Design</li>
              <li>Healthcare Architecture</li>
              <li>Interior Architecture</li>
              <li>Sustainable Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-primary">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start text-gray-300">
                <MapPin size={20} className="mr-2 mt-1 flex-shrink-0 text-primary" />
                <span>Mayur Vihar, Delhi NCR, India</span>
              </li>
              <li className="flex items-center text-gray-300">
                <Phone size={20} className="mr-2 flex-shrink-0 text-primary" />
                <div>
                  <div>+91-11-45106710</div>
                  <div>+91-9949523806</div>
                </div>
              </li>
              <li className="flex items-center text-gray-300">
                <Mail size={20} className="mr-2 flex-shrink-0 text-primary" />
                <span>info@vikramjainarchi.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6">
          <p className="text-center text-gray-400">
            &copy; 2025 Vikram Jain Architecture Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
