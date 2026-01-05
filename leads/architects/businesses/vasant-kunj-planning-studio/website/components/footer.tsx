import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-sage-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              Vasant Kunj Planning Studio
            </h3>
            <p className="text-sage-100 mb-4">
              Innovative solutions for modern living challenges. Crafting architectural excellence since 2000.
            </p>
            <p className="text-sage-200 text-sm">
              25 years of transforming visions into reality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sage-100 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sage-100 hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-sage-100 hover:text-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sage-100 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-xl font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sage-100">
              <li>Hospitality Design</li>
              <li>Residential Design</li>
              <li>Interior Design</li>
              <li>Urban Planning</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-xl font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <span className="text-sage-100">Lajpat Nagar, Delhi NCR</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+911168809965" className="text-sage-100 hover:text-primary transition-colors">
                  +91-11-68809965
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <a href="mailto:contact@vasantkunjplann@hotmail.com" className="text-sage-100 hover:text-primary transition-colors break-all">
                  contact@vasantkunjplann@hotmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-sage-700 mt-12 pt-8 text-center">
          <p className="text-sage-200">
            &copy; 2025 Vasant Kunj Planning Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
