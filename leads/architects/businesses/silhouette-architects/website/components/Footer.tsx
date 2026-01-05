import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-light to-white/20 rounded-lg flex items-center justify-center">
                <span className="text-white font-heading text-xl font-bold">S</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-xl font-bold leading-none">
                  Silhouette
                </span>
                <span className="font-body text-xs text-white/70 leading-none mt-0.5">
                  Architects
                </span>
              </div>
            </div>
            <p className="font-body text-sm text-white/80 leading-relaxed">
              Creating exceptional architectural solutions for over 22 years. Transforming visions into iconic structures in Nehru Place and beyond.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/silhouette-architects"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://instagram.com/silhouettearchitects"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com/silhouettearchitects"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="font-body text-sm text-white/80 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="font-body text-sm text-white/80 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="font-body text-sm text-white/80 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-body text-sm text-white/80 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-primary-light mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-white/80">
                  Nehru Place<br />Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-primary-light flex-shrink-0" />
                <div className="font-body text-sm text-white/80">
                  <a href="tel:+911146315925" className="hover:text-white transition-colors">
                    +91-11-46315925
                  </a>
                  <br />
                  <a href="tel:+918790243459" className="hover:text-white transition-colors">
                    +91-8790243459
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-primary-light flex-shrink-0" />
                <a
                  href="mailto:info@silhouettearchi.com"
                  className="font-body text-sm text-white/80 hover:text-white transition-colors"
                >
                  info@silhouettearchi.com
                </a>
              </li>
            </ul>
          </div>

          {/* Professional Affiliations */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-6">Affiliations</h3>
            <ul className="space-y-3">
              <li className="font-body text-sm text-white/80">
                <strong className="text-white">IGBC</strong> - Indian Green Building Council
              </li>
              <li className="font-body text-sm text-white/80">
                <strong className="text-white">IIID</strong> - Institute of Indian Interior Designers
              </li>
              <li className="font-body text-sm text-white/80">
                <strong className="text-white">IIA</strong> - Indian Institute of Architects
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="font-body text-xs text-white/60">
                COA Reg: CA/2534/2001
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-body text-sm text-white/60 text-center md:text-left">
              © {currentYear} Silhouette Architects. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="font-body text-sm text-white/60 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="font-body text-sm text-white/60 hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
