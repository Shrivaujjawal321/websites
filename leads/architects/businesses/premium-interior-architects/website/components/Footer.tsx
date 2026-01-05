import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-bistre-dark text-[#FBF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-2xl mb-4 text-[#FBF8F3]">Premium Interior Architects</h3>
            <p className="text-bistre-light mb-6 font-body">
              Timeless architecture rooted in contextual sensitivity. Crafting spaces that enrich lives since 2016.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-bistre-light hover:text-bistre-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-bistre-light hover:text-bistre-accent transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-bistre-light hover:text-bistre-accent transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-bistre-light hover:text-bistre-accent transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xl mb-4 text-[#FBF8F3]">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="text-bistre-light hover:text-bistre-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-bistre-light hover:text-bistre-accent transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-bistre-light hover:text-bistre-accent transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-bistre-light hover:text-bistre-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-xl mb-4 text-[#FBF8F3]">Our Services</h4>
            <ul className="space-y-2 font-body text-bistre-light">
              <li>Landscape Architecture</li>
              <li>Residential Design</li>
              <li>Commercial Projects</li>
              <li>Interior Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-xl mb-4 text-[#FBF8F3]">Contact Us</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-bistre-accent mt-1 flex-shrink-0" />
                <span className="text-bistre-light">Karol Bagh, Delhi NCR</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-bistre-accent flex-shrink-0" />
                <a href="tel:+911127151716" className="text-bistre-light hover:text-bistre-accent transition-colors">
                  +91-11-27151716
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-bistre-accent flex-shrink-0" />
                <a href="mailto:contact@premiuminterior@outlook.com" className="text-bistre-light hover:text-bistre-accent transition-colors break-all">
                  contact@premiuminterior@outlook.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-bistre/30 mt-12 pt-8 text-center">
          <p className="text-bistre-light font-body">
            &copy; {new Date().getFullYear()} Premium Interior Architects. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
