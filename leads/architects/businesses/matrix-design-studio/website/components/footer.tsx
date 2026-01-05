import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-dark-950 text-mint-100 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold font-righteous text-mint-300">
              Matrix Design Studio
            </h3>
            <p className="text-mint-100/80 font-asap">
              Modern Design, Timeless Value
            </p>
            <p className="text-mint-100/80 font-asap text-sm">
              22 years of architectural excellence in Mayur Vihar
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 font-righteous text-mint-300">
              Quick Links
            </h4>
            <ul className="space-y-2 font-asap">
              <li>
                <Link
                  href="/"
                  className="hover:text-seafoam-300 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-seafoam-300 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-seafoam-300 transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-seafoam-300 transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-seafoam-300 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 font-righteous text-mint-300">
              Services
            </h4>
            <ul className="space-y-2 font-asap">
              <li className="hover:text-seafoam-300 transition-colors cursor-pointer">
                Hospitality Design
              </li>
              <li className="hover:text-seafoam-300 transition-colors cursor-pointer">
                Sustainable Architecture
              </li>
              <li className="hover:text-seafoam-300 transition-colors cursor-pointer">
                Residential Design
              </li>
            </ul>
            <div className="mt-6">
              <h5 className="text-sm font-semibold mb-2 font-righteous text-mint-300">
                Affiliations
              </h5>
              <p className="text-sm font-asap">IGBC Member</p>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 font-righteous text-mint-300">
              Contact Us
            </h4>
            <ul className="space-y-3 font-asap">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="mt-1 text-seafoam-400 flex-shrink-0" />
                <span className="text-sm">Mayur Vihar, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-seafoam-400 flex-shrink-0" />
                <div className="text-sm">
                  <div>+91-11-99298892</div>
                  <div>+91-9811676862</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-seafoam-400 flex-shrink-0" />
                <a
                  href="mailto:info@matrixdesignstu.com"
                  className="text-sm hover:text-seafoam-300 transition-colors"
                >
                  info@matrixdesignstu.com
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              <a
                href="https://linkedin.com/company/matrix-design-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-seafoam-300 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://facebook.com/matrixdesignstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-seafoam-300 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com/matrixdesignstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-seafoam-300 transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-mint-300/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 font-asap">
            <p className="text-sm text-mint-100/60">
              &copy; {new Date().getFullYear()} Matrix Design Studio. All rights
              reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <p className="text-mint-100/60">
                Council of Architecture: CA/54573/1999
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
