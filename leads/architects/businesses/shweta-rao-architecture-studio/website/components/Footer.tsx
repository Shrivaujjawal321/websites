import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-hunter-900 text-hunter-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-heading text-2xl mb-4 text-white">
              Shweta Rao Architecture Studio
            </h3>
            <p className="font-body text-hunter-100 mb-4 leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal.
              With 16 years of experience and 86+ completed projects, we deliver
              architectural excellence across Delhi NCR.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/shweta-rao-architecture-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-hunter-300 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://instagram.com/shwetaraoarchitecturestudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-hunter-300 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://facebook.com/shwetaraoarchitecturestudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-hunter-300 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/" className="text-hunter-100 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-hunter-100 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-hunter-100 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-hunter-100 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-hunter-100 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg mb-4 text-white">Contact Us</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start space-x-2">
                <MapPin size={20} className="text-hunter-300 mt-1 flex-shrink-0" />
                <span className="text-hunter-100">
                  Malviya Nagar<br />Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={20} className="text-hunter-300 flex-shrink-0" />
                <a href="tel:+919943184205" className="text-hunter-100 hover:text-white transition-colors">
                  +91-9943184205
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={20} className="text-hunter-300 flex-shrink-0" />
                <a href="mailto:info@shwetaraoarchit.com" className="text-hunter-100 hover:text-white transition-colors">
                  info@shwetaraoarchit.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-hunter-700 mt-8 pt-8 text-center font-body">
          <p className="text-hunter-200">
            &copy; {new Date().getFullYear()} Shweta Rao Architecture Studio. All rights reserved.
          </p>
          <p className="text-hunter-300 text-sm mt-2">
            Council of Architecture Registration: CA/29066/2013
          </p>
        </div>
      </div>
    </footer>
  );
}
