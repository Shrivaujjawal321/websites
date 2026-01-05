import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-bronze-900 text-bronze-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bodoni font-bold text-bronze-400 mb-4">
              Nikhil Chopra
            </h3>
            <p className="text-bronze-200 mb-4">
              Human-centric design focused on user experience
            </p>
            <p className="text-bronze-300 text-sm">
              Crafting architectural excellence since 2000
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bodoni font-semibold text-bronze-400 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-bronze-200 hover:text-bronze-400 transition-colors duration-300"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-bronze-200 hover:text-bronze-400 transition-colors duration-300"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-bronze-200 hover:text-bronze-400 transition-colors duration-300"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-bronze-200 hover:text-bronze-400 transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bodoni font-semibold text-bronze-400 mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              <li className="text-bronze-200">Sustainable Architecture</li>
              <li className="text-bronze-200">Hospitality Design</li>
              <li className="text-bronze-200">Landscape Architecture</li>
              <li className="text-bronze-200">Project Consultation</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bodoni font-semibold text-bronze-400 mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-bronze-200">
                <MapPin size={20} className="text-bronze-400 flex-shrink-0 mt-0.5" />
                <span>Noida Sector 18, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2 text-bronze-200">
                <Phone size={20} className="text-bronze-400" />
                <span>+91-11-44784319</span>
              </li>
              <li className="flex items-center gap-2 text-bronze-200">
                <Mail size={20} className="text-bronze-400" />
                <span>info@nikhilchopracon.com</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="text-bronze-400 hover:text-bronze-200 transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-bronze-400 hover:text-bronze-200 transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-bronze-400 hover:text-bronze-200 transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="text-bronze-400 hover:text-bronze-200 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-bronze-700 mt-8 pt-8 text-center text-bronze-300 text-sm">
          <p>
            &copy; {new Date().getFullYear()} Nikhil Chopra Construction Consultants. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
