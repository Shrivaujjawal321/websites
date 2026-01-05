import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-viridian-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">Pooja Khanna Design Workshop</h3>
            <p className="font-body text-viridian-100 mb-4">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
            <p className="font-body text-sm text-viridian-200">
              Crafting architectural excellence since 2010
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="text-viridian-100 hover:text-viridian-300 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-viridian-100 hover:text-viridian-300 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-viridian-100 hover:text-viridian-300 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-viridian-100 hover:text-viridian-300 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 font-body text-viridian-100">
              <li>Hospitality Design</li>
              <li>Landscape Architecture</li>
              <li>Green Architecture</li>
              <li>Sustainable Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start gap-2 text-viridian-100">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span>Rajouri Garden, Delhi NCR</span>
              </li>
              <li className="flex items-center gap-2 text-viridian-100">
                <Phone size={20} />
                <a href="tel:+911185522618" className="hover:text-viridian-300 transition-colors">
                  +91-11-85522618
                </a>
              </li>
              <li className="flex items-center gap-2 text-viridian-100">
                <Mail size={20} />
                <a href="mailto:info@poojakhannadesi.com" className="hover:text-viridian-300 transition-colors">
                  info@poojakhannadesi.com
                </a>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-viridian-100 hover:text-viridian-300 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-viridian-100 hover:text-viridian-300 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-viridian-100 hover:text-viridian-300 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-viridian-100 hover:text-viridian-300 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-viridian-700 mt-8 pt-6 text-center font-body">
          <p className="text-viridian-200">
            &copy; 2025 Pooja Khanna Design Workshop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
