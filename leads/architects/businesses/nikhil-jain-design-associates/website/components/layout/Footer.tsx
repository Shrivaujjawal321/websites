import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-byzantium-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="font-italiana text-2xl mb-4">
              Nikhil Jain Design Associates
            </h3>
            <p className="font-karla text-byzantium-100 text-sm leading-relaxed">
              Crafting architectural excellence with sustainable design that respects environment and culture.
            </p>
            <div className="mt-4 text-xs text-byzantium-200">
              <p>COA Reg: CA/7154/2019</p>
              <p>IIID Member since 2016</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-italiana text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 font-karla text-sm">
              <li>
                <Link href="/about" className="text-byzantium-100 hover:text-byzantium-300 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-byzantium-100 hover:text-byzantium-300 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-byzantium-100 hover:text-byzantium-300 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-byzantium-100 hover:text-byzantium-300 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-italiana text-lg mb-4">Our Services</h4>
            <ul className="space-y-2 font-karla text-sm text-byzantium-100">
              <li>Residential Design</li>
              <li>Healthcare Architecture</li>
              <li>Landscape Architecture</li>
              <li>Commercial Spaces</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-italiana text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3 font-karla text-sm">
              <li className="flex items-start gap-2 text-byzantium-100">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Hauz Khas, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2 text-byzantium-100">
                <Phone size={16} className="flex-shrink-0" />
                <a href="tel:+918764978262" className="hover:text-byzantium-300 transition-colors">
                  +91-8764978262
                </a>
              </li>
              <li className="flex items-center gap-2 text-byzantium-100">
                <Phone size={16} className="flex-shrink-0" />
                <a href="tel:+911178831394" className="hover:text-byzantium-300 transition-colors">
                  +91-11-78831394
                </a>
              </li>
              <li className="flex items-start gap-2 text-byzantium-100">
                <Mail size={16} className="mt-1 flex-shrink-0" />
                <a href="mailto:contact@nikhiljaindesig@yahoo.com" className="hover:text-byzantium-300 transition-colors break-all">
                  contact@nikhiljaindesig@yahoo.com
                </a>
              </li>
            </ul>

            {/* Social Media */}
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-byzantium-100 hover:text-byzantium-300 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-byzantium-100 hover:text-byzantium-300 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-byzantium-100 hover:text-byzantium-300 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-byzantium-700 mt-8 pt-8 text-center">
          <p className="font-karla text-sm text-byzantium-200">
            &copy; {new Date().getFullYear()} Nikhil Jain Design Associates. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
