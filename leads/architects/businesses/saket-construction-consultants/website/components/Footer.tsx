import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bitter font-bold">
              <span className="text-moonstone-primary">Saket</span>
              <br />
              Construction
            </h3>
            <p className="font-hind text-neutral-400">
              Creating Timeless Spaces
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/saket-construction-consultants"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-moonstone-primary transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/saketconstructionconsultants"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-moonstone-primary transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/saketconstructionconsultants"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-moonstone-primary transition-colors"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bitter font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 font-hind">
              <li>
                <Link
                  href="/about"
                  className="text-neutral-400 hover:text-moonstone-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-neutral-400 hover:text-moonstone-primary transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-neutral-400 hover:text-moonstone-primary transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-neutral-400 hover:text-moonstone-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bitter font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-2 font-hind">
              <li className="text-neutral-400">Sustainable Architecture</li>
              <li className="text-neutral-400">Landscape Architecture</li>
              <li className="text-neutral-400">Heritage Conservation</li>
            </ul>
            <div className="mt-6">
              <p className="text-sm text-neutral-400 mb-2">Member of</p>
              <p className="text-moonstone-primary font-semibold">IIA</p>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bitter font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3 font-hind text-neutral-400">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-moonstone-primary" />
                <span>Malviya Nagar, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} className="flex-shrink-0 text-moonstone-primary" />
                <div className="flex flex-col">
                  <a href="tel:+911182097553" className="hover:text-moonstone-primary">
                    +91-11-82097553
                  </a>
                  <a href="tel:+918893042958" className="hover:text-moonstone-primary">
                    +91-8893042958
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <Mail size={18} className="mt-1 flex-shrink-0 text-moonstone-primary" />
                <a
                  href="mailto:contact@saketconstructi@outlook.com"
                  className="hover:text-moonstone-primary break-all"
                >
                  contact@saketconstructi@outlook.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="font-hind text-neutral-400 text-sm">
            &copy; {new Date().getFullYear()} Saket Construction Consultants. All rights
            reserved.
          </p>
          <p className="font-hind text-neutral-400 text-sm mt-4 md:mt-0">
            Council of Architecture Registration: CA/29135/2005
          </p>
        </div>
      </div>
    </footer>
  );
}
