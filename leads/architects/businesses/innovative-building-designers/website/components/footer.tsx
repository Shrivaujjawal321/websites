import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold font-heading text-cerise-400 mb-4">
              Innovative Building Designers
            </h3>
            <p className="text-sm font-body mb-4">
              Building Tomorrow's Landmarks with 15 years of architectural excellence in Paschim Vihar.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com/innovativebuildingdesigners"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cerise-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com/innovativebuildingdesigners"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cerise-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://linkedin.com/company/innovative-building-designers"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cerise-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold font-heading text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body text-sm">
              <li>
                <Link href="/about" className="hover:text-cerise-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-cerise-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-cerise-400 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cerise-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold font-heading text-white mb-4">Our Services</h4>
            <ul className="space-y-2 font-body text-sm">
              <li className="hover:text-cerise-400 transition-colors cursor-pointer">
                Sustainable Architecture
              </li>
              <li className="hover:text-cerise-400 transition-colors cursor-pointer">
                Healthcare Architecture
              </li>
              <li className="hover:text-cerise-400 transition-colors cursor-pointer">
                Heritage Conservation
              </li>
              <li className="hover:text-cerise-400 transition-colors cursor-pointer">
                Residential Design
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold font-heading text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 font-body text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-cerise-400 flex-shrink-0 mt-1" />
                <span>Paschim Vihar, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-cerise-400 flex-shrink-0" />
                <div>
                  <div>+91-11-61233331</div>
                  <div>+91-8825879158</div>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-cerise-400 flex-shrink-0" />
                <a
                  href="mailto:contact@innovativebuild@rediffmail.com"
                  className="hover:text-cerise-400 transition-colors"
                >
                  contact@innovativebuild@rediffmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm font-body text-gray-400">
              &copy; {new Date().getFullYear()} Innovative Building Designers. All rights reserved.
            </p>
            <div className="flex items-center space-x-2 text-sm font-body text-gray-400">
              <span>CoA Registration:</span>
              <span className="text-cerise-400 font-semibold">CA/6183/2014</span>
            </div>
            <div className="flex items-center space-x-2 text-sm font-body">
              <span className="text-gray-400">Member:</span>
              <span className="text-cerise-400 font-semibold">IGBC</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
