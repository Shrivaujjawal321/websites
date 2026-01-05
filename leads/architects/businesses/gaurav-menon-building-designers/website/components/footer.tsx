import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-vollkorn font-bold text-primary">
              Gaurav Menon
            </h3>
            <p className="text-sm font-cabin text-gray-300">
              Building Designers
            </p>
            <p className="text-sm font-cabin text-gray-300">
              20 years of architectural excellence in Saket, creating spaces that inspire and endure.
            </p>
            <div className="flex space-x-4 pt-4">
              <a
                href="https://linkedin.com/company/gaurav-menon-building-designers"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-primary transition-colors duration-300"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com/gauravmenonbuildingdesigners"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-primary transition-colors duration-300"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com/gauravmenonbuildingdesigners"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-primary transition-colors duration-300"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-vollkorn font-semibold mb-4 text-primary">
              Quick Links
            </h4>
            <ul className="space-y-2 font-cabin">
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-primary transition-colors duration-300"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-300 hover:text-primary transition-colors duration-300"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-gray-300 hover:text-primary transition-colors duration-300"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-primary transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-vollkorn font-semibold mb-4 text-primary">
              Our Services
            </h4>
            <ul className="space-y-2 font-cabin text-gray-300">
              <li>Hospitality Design</li>
              <li>Urban Planning</li>
              <li>Landscape Architecture</li>
              <li>Residential Projects</li>
              <li>Commercial Projects</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-vollkorn font-semibold mb-4 text-primary">
              Contact Us
            </h4>
            <ul className="space-y-3 font-cabin">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Saket, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="text-gray-300">
                  <div>+91-11-36974148</div>
                  <div>+91-8894975062</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:info@gauravmenonbuil.com"
                  className="text-gray-300 hover:text-primary transition-colors duration-300"
                >
                  info@gauravmenonbuil.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-dark-light">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm font-cabin text-gray-400">
              &copy; {new Date().getFullYear()} Gaurav Menon Building Designers. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-sm font-cabin">
              <span className="text-gray-400">COA Reg: CA/12113/2001</span>
              <span className="text-gray-400">|</span>
              <span className="text-gray-400">IGBC Certified</span>
              <span className="text-gray-400">|</span>
              <span className="text-gray-400">IIID Member</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
