import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-white text-lg font-bold mb-4">
              Defence Colony Planning Studio
            </h3>
            <p className="font-body text-sm mb-4">
              15 years of architectural excellence in Punjabi Bagh, creating spaces that inspire and endure.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/defence-colony-planning-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/defencecolonyplanningstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/defencecolonyplanningstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-white text-lg font-bold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 font-body text-sm">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-white text-lg font-bold mb-4">
              Our Services
            </h3>
            <ul className="space-y-2 font-body text-sm">
              <li>Interior Architecture</li>
              <li>Landscape Architecture</li>
              <li>Heritage Conservation</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-white text-lg font-bold mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 font-body text-sm">
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 mt-1 flex-shrink-0" />
                <span>Punjabi Bagh, Delhi NCR, India</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 flex-shrink-0" />
                <div>
                  <div>+91-11-78386344</div>
                  <div>+91-8811913675</div>
                </div>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-2 flex-shrink-0" />
                <a
                  href="mailto:info@defencecolonypl.com"
                  className="hover:text-primary transition-colors"
                >
                  info@defencecolonypl.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-body text-sm">
              &copy; {new Date().getFullYear()} Defence Colony Planning Studio. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0 font-body text-sm">
              <span>IIA Member</span>
              <span>IGBC Certified</span>
              <span>CA/32006/2007</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
