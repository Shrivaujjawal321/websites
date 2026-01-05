import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-lavender-900 to-violet-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-lg">
                <span className="text-white font-heading font-bold text-xl">GP</span>
              </div>
              <div>
                <div className="font-heading text-lg font-bold">Green Park</div>
                <div className="text-xs text-lavender-200 -mt-1">Urban Designers</div>
              </div>
            </div>
            <p className="font-body text-sm text-lavender-200 leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal. 13 years of architectural excellence in Mayur Vihar.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-lavender-200 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-lavender-200 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-lavender-200 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 font-body text-sm">
              <li>
                <Link href="/about" className="text-lavender-200 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-lavender-200 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-lavender-200 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-lavender-200 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-4">Our Services</h3>
            <ul className="space-y-2 font-body text-sm">
              <li className="text-lavender-200">Urban Planning</li>
              <li className="text-lavender-200">Educational Spaces</li>
              <li className="text-lavender-200">Interior Architecture</li>
              <li className="text-lavender-200">Hospitality Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3 font-body text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-lavender-300 mt-0.5 flex-shrink-0" />
                <span className="text-lavender-200">
                  Mayur Vihar<br />Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-lavender-300 flex-shrink-0" />
                <div className="text-lavender-200">
                  <div>+91-11-66234511</div>
                  <div>+91-7021965287</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-lavender-300 flex-shrink-0" />
                <a
                  href="mailto:contact@greenparkurband@outlook.com"
                  className="text-lavender-200 hover:text-white transition-colors break-all"
                >
                  contact@greenparkurband@outlook.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="font-body text-sm text-lavender-200">
              &copy; {new Date().getFullYear()} Green Park Urban Designers. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 font-body text-sm text-lavender-200">
              <span>COA Reg: CA/7084/2007</span>
              <span className="hidden md:inline">|</span>
              <span>IGBC Member</span>
              <span className="hidden md:inline">|</span>
              <span>IIA Associate</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
