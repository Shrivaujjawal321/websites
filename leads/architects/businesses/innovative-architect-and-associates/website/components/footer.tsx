import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white border-t border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-heading text-primary mb-4">
              Innovative Architect & Associates
            </h3>
            <p className="font-body text-gray-300 mb-4 leading-relaxed">
              Building Tomorrow's Landmarks with 10 years of architectural excellence in Shahdara.
              Creating spaces that inspire, function flawlessly, and stand the test of time.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/innovative-architect---associates"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://instagram.com/innovativearchitectassociates"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://facebook.com/innovativearchitectassociates"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading text-chartreuse mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 font-body">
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

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading text-chartreuse mb-4 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-3 font-body text-gray-300">
              <li className="flex items-start space-x-2">
                <MapPin size={20} className="text-primary mt-1 flex-shrink-0" />
                <span>Shahdara, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={20} className="text-primary flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+911161372446" className="hover:text-primary transition-colors">
                    +91-11-61372446
                  </a>
                  <a href="tel:+919985688777" className="hover:text-primary transition-colors">
                    +91-9985688777
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <Mail size={20} className="text-primary mt-1 flex-shrink-0" />
                <div className="flex flex-col">
                  <a
                    href="mailto:contact@innovativearchi@outlook.com"
                    className="hover:text-primary transition-colors break-all"
                  >
                    contact@innovativearchi@outlook.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-body text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Innovative Architect & Associates. All rights reserved.
            </p>
            <div className="flex space-x-4 font-body text-gray-400 text-sm">
              <span>IIA Member | CA/73328/2011</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
