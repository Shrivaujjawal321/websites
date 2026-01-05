import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-burgundy-900 via-cordovan-800 to-wine-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              Vikram Khanna Architecture Studio
            </h3>
            <p className="font-body text-burgundy-100 mb-4">
              Innovative solutions for modern living challenges
            </p>
            <p className="font-body text-sm text-burgundy-200">
              Crafting architectural excellence since 2000
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="text-burgundy-100 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-burgundy-100 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-burgundy-100 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-burgundy-100 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Our Services</h4>
            <ul className="space-y-2 font-body text-burgundy-100">
              <li>Educational Spaces</li>
              <li>Healthcare Architecture</li>
              <li>Residential Design</li>
              <li>Commercial Projects</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start gap-2 text-burgundy-100">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span>Paschim Vihar, Delhi NCR</span>
              </li>
              <li className="flex items-center gap-2 text-burgundy-100">
                <Phone size={20} className="flex-shrink-0" />
                <a href="tel:+911191708154" className="hover:text-white transition-colors">
                  +91-11-91708154
                </a>
              </li>
              <li className="flex items-center gap-2 text-burgundy-100">
                <Mail size={20} className="flex-shrink-0" />
                <a href="mailto:contact@vikramkhannaarc@yahoo.com" className="hover:text-white transition-colors break-all">
                  vikramkhannaarc@yahoo.com
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="hover:text-cordovan-300 transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-cordovan-300 transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-cordovan-300 transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-burgundy-700 mt-12 pt-8 text-center font-body text-burgundy-200">
          <p>&copy; 2025 Vikram Khanna Architecture Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
