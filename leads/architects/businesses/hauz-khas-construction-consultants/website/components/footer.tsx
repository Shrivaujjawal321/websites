import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-cream py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-heading font-bold mb-4">
              Hauz Khas Construction Consultants
            </h3>
            <p className="text-cream/70 font-body mb-6 max-w-md">
              Creating spaces that blend functionality with aesthetic appeal.
              16 years of architectural excellence in Rohini.
            </p>
            <div className="flex flex-col space-y-3">
              <div className="flex items-center space-x-3 text-cream/80">
                <MapPin size={18} />
                <span className="font-body">Rohini, Delhi NCR</span>
              </div>
              <div className="flex items-center space-x-3 text-cream/80">
                <Phone size={18} />
                <a href="tel:+918770860208" className="hover:text-cream transition-colors">
                  +91-8770860208
                </a>
              </div>
              <div className="flex items-center space-x-3 text-cream/80">
                <Mail size={18} />
                <a href="mailto:contact@hauzkhasconstru@yahoo.com" className="hover:text-cream transition-colors">
                  contact@hauzkhasconstru@yahoo.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-heading font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-cream/70 hover:text-cream font-body transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-cream/70 hover:text-cream font-body transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-cream/70 hover:text-cream font-body transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-cream/70 hover:text-cream font-body transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-heading font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-cream/70 font-body">Urban Planning</li>
              <li className="text-cream/70 font-body">Hospitality Design</li>
              <li className="text-cream/70 font-body">Educational Spaces</li>
              <li className="text-cream/70 font-body">Interior Architecture</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-cream/60 font-body text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Hauz Khas Construction Consultants. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <p className="text-cream/60 font-body text-sm">
              Council of Architecture: CA/31208/2007
            </p>
            <p className="text-cream/60 font-body text-sm">IGBC Member</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
