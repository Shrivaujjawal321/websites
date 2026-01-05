import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-500 text-white/80 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About Column */}
          <div>
            <h3 className="font-heading text-xl font-bold text-mustard-500 mb-4">
              Greater Kailash Design Workshop
            </h3>
            <p className="font-body text-sm leading-relaxed mb-4">
              Creating spaces that blend functionality with aesthetic appeal. 16 years of architectural excellence in Defence Colony.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/greater-kailash-design-workshop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-mustard-500 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/greaterkailashdesignworkshop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-mustard-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com/greaterkailashdesignworkshop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-mustard-500 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="font-body text-sm space-y-2">
              <li>
                <Link href="/about" className="hover:text-mustard-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-mustard-500 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-mustard-500 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-mustard-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">Our Services</h4>
            <ul className="font-body text-sm space-y-2">
              <li>Landscape Architecture</li>
              <li>Healthcare Architecture</li>
              <li>Residential Design</li>
              <li>Commercial Projects</li>
              <li>Institutional Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">Contact Us</h4>
            <ul className="font-body text-sm space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-mustard-500 flex-shrink-0 mt-0.5" />
                <span>Defence Colony, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-mustard-500 flex-shrink-0" />
                <div>
                  <div>+91-11-37333629</div>
                  <div>+91-8791243760</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-mustard-500 flex-shrink-0" />
                <a
                  href="mailto:contact@greaterkailashd@hotmail.com"
                  className="hover:text-mustard-500 transition-colors"
                >
                  contact@greaterkailashd@hotmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="font-body text-sm text-white/60">
            &copy; {new Date().getFullYear()} Greater Kailash Design Workshop. All rights reserved.
          </p>
          <div className="flex space-x-6 font-body text-sm">
            <span className="text-white/60">IGBC Certified</span>
            <span className="text-white/60">IIID Member</span>
            <span className="text-white/60">IIA Associate</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
