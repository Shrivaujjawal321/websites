import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-darker text-metallic">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white font-poppins font-bold text-xl mb-4">
              Greater Kailash <span className="text-primary">Architectural Services</span>
            </h3>
            <p className="font-manrope text-sm mb-4">
              Designing Your Dreams with 8 years of architectural excellence in Defence Colony.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/greater-kailash-architectural-services"
                target="_blank"
                rel="noopener noreferrer"
                className="text-metallic hover:text-primary transition-colors duration-200"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/greaterkailasharchitecturalservices"
                target="_blank"
                rel="noopener noreferrer"
                className="text-metallic hover:text-primary transition-colors duration-200"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/greaterkailasharchitecturalservices"
                target="_blank"
                rel="noopener noreferrer"
                className="text-metallic hover:text-primary transition-colors duration-200"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-poppins font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-manrope">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors duration-200">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-primary transition-colors duration-200">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-poppins font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 font-manrope">
              <li>Commercial Spaces</li>
              <li>Landscape Architecture</li>
              <li>3D Visualization</li>
              <li>Project Supervision</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-poppins font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 font-manrope">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-primary" />
                <span className="text-sm">Defence Colony, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="flex-shrink-0 text-primary" />
                <a href="tel:+919839713722" className="text-sm hover:text-primary transition-colors duration-200">
                  +91-9839713722
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="flex-shrink-0 text-primary" />
                <a href="tel:+911152171766" className="text-sm hover:text-primary transition-colors duration-200">
                  +91-11-52171766
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={18} className="mt-1 flex-shrink-0 text-primary" />
                <a
                  href="mailto:contact@greaterkailasha@rediffmail.com"
                  className="text-sm hover:text-primary transition-colors duration-200 break-all"
                >
                  contact@greaterkailasha@rediffmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-metallic/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-manrope text-sm">
              &copy; {new Date().getFullYear()} Greater Kailash Architectural Services. All rights reserved.
            </p>
            <div className="flex items-center gap-4 font-manrope text-sm">
              <p>Council of Architecture: CA/79772/2015</p>
              <span className="text-metallic/40">|</span>
              <p>IIID Member since 2021</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
