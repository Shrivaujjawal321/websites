import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-tangerine-400 to-tangerine-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl font-cardo">H</span>
              </div>
              <span className="font-cardo font-bold text-lg">
                Hauz Khas Architects
              </span>
            </div>
            <p className="text-white/70 font-karla leading-relaxed">
              Transforming Ideas Into Reality with 16+ years of architectural excellence in Defence Colony.
            </p>
            <div className="mt-6">
              <p className="text-sm text-white/60 font-karla">Member of IGBC</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-cardo font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3 font-karla">
              <li>
                <Link href="/about" className="text-white/70 hover:text-tangerine-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/70 hover:text-tangerine-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-white/70 hover:text-tangerine-400 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/70 hover:text-tangerine-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-cardo font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-3 font-karla">
              <li className="text-white/70">Heritage Conservation</li>
              <li className="text-white/70">Educational Spaces</li>
              <li className="text-white/70">Healthcare Architecture</li>
              <li className="text-white/70">Hospitality Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-cardo font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-4 font-karla">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-tangerine-400 flex-shrink-0 mt-0.5" />
                <span className="text-white/70">
                  Defence Colony<br />Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-tangerine-400 flex-shrink-0" />
                <div className="text-white/70">
                  <div>+91-11-75007607</div>
                  <div>+91-8780822083</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-tangerine-400 flex-shrink-0" />
                <a
                  href="mailto:contact@hauzkhasarchite@yahoo.com"
                  className="text-white/70 hover:text-tangerine-400 transition-colors break-all"
                >
                  contact@hauzkhasarchite@yahoo.com
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              <a
                href="https://linkedin.com/company/hauz-khas-architects"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-tangerine-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com/hauzkhasarchitects"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-tangerine-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/hauzkhasarchitects"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-tangerine-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/60 text-sm font-karla text-center md:text-left">
              © {new Date().getFullYear()} Hauz Khas Architects. All rights reserved.
            </p>
            <p className="text-white/60 text-sm font-karla text-center md:text-right">
              Council of Architecture Registration: CA/16958/2014
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
