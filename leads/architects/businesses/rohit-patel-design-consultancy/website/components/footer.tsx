import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="font-cormorant text-2xl font-bold mb-4">Rohit Patel Design Consultancy</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Innovative solutions for modern living challenges. Creating architectural excellence for over 19 years.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-cormorant text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-primary-light transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-primary-light transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-300 hover:text-primary-light transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-primary-light transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-cormorant text-xl font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Educational Spaces</li>
              <li>Landscape Architecture</li>
              <li>Heritage Conservation</li>
              <li>Design Consultation</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-cormorant text-xl font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-primary-light" />
                <span>Karol Bagh, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="flex-shrink-0 text-primary-light" />
                <a href="tel:+911189195152" className="hover:text-primary-light transition-colors">
                  +91-11-89195152
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="flex-shrink-0 text-primary-light" />
                <a href="tel:+919955349318" className="hover:text-primary-light transition-colors">
                  +91-99553-49318
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="flex-shrink-0 text-primary-light" />
                <a href="mailto:contact@rohitpateldesig@yahoo.com" className="hover:text-primary-light transition-colors break-all">
                  contact@rohitpateldesig@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-primary-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-300 text-sm">
            © 2025 Rohit Patel Design Consultancy. All rights reserved.
          </p>

          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-primary-800 hover:bg-primary-light flex items-center justify-center transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-primary-800 hover:bg-primary-light flex items-center justify-center transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={20} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-primary-800 hover:bg-primary-light flex items-center justify-center transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-primary-800 hover:bg-primary-light flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
