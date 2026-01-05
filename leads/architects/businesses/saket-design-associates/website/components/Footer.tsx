import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gamboge-900 to-gamboge-800 text-white">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4 text-gamboge-100">
              Saket Design Associates
            </h3>
            <p className="font-body text-gamboge-200 mb-4">
              Innovative solutions for modern living challenges
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gamboge-700 hover:bg-primary-light hover:text-gamboge-900 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gamboge-700 hover:bg-primary-light hover:text-gamboge-900 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gamboge-700 hover:bg-primary-light hover:text-gamboge-900 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gamboge-700 hover:bg-primary-light hover:text-gamboge-900 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-gamboge-100">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="text-gamboge-200 hover:text-primary-light transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gamboge-200 hover:text-primary-light transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gamboge-200 hover:text-primary-light transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gamboge-200 hover:text-primary-light transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-gamboge-100">Our Services</h4>
            <ul className="space-y-2 font-body text-gamboge-200">
              <li>Residential Design</li>
              <li>Urban Planning</li>
              <li>Commercial Spaces</li>
              <li>Interior Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-gamboge-100">Contact Us</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start gap-3 text-gamboge-200">
                <MapPin size={20} className="mt-1 flex-shrink-0 text-primary-light" />
                <span>Mayur Vihar, Delhi NCR</span>
              </li>
              <li className="flex items-center gap-3 text-gamboge-200">
                <Phone size={20} className="flex-shrink-0 text-primary-light" />
                <a href="tel:+911171049614" className="hover:text-primary-light transition-colors">
                  +91-11-71049614
                </a>
              </li>
              <li className="flex items-center gap-3 text-gamboge-200">
                <Mail size={20} className="flex-shrink-0 text-primary-light" />
                <a href="mailto:info@saketdesignasso.com" className="hover:text-primary-light transition-colors">
                  info@saketdesignasso.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gamboge-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-gamboge-300 text-center md:text-left">
              &copy; {currentYear} Saket Design Associates. All rights reserved.
            </p>
            <div className="flex gap-6 font-body text-sm">
              <Link href="#" className="text-gamboge-300 hover:text-primary-light transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gamboge-300 hover:text-primary-light transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
