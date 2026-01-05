import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-olive text-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="font-libre text-xl font-bold">Dwarka Interior Architects</h3>
            <p className="font-rubik text-beige/80 text-sm">
              Creating timeless spaces with 9 years of architectural excellence in Mayur Vihar.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-libre text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="font-rubik text-beige/80 hover:text-beige transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="font-rubik text-beige/80 hover:text-beige transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="font-rubik text-beige/80 hover:text-beige transition-colors text-sm">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-rubik text-beige/80 hover:text-beige transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-libre text-lg font-semibold">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="font-rubik text-beige/80 text-sm">
                  Mayur Vihar, Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} className="flex-shrink-0" />
                <a
                  href="tel:+917025374757"
                  className="font-rubik text-beige/80 hover:text-beige transition-colors text-sm"
                >
                  +91-7025374757
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} className="flex-shrink-0" />
                <a
                  href="mailto:contact@dwarkainteriora@gmail.com"
                  className="font-rubik text-beige/80 hover:text-beige transition-colors text-sm"
                >
                  contact@dwarkainteriora@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Professional Affiliations */}
          <div className="space-y-4">
            <h4 className="font-libre text-lg font-semibold">Affiliations</h4>
            <ul className="space-y-2">
              <li className="font-rubik text-beige/80 text-sm">IIID Member</li>
              <li className="font-rubik text-beige/80 text-sm">IIA Associate</li>
              <li className="font-rubik text-beige/80 text-sm">IGBC Certified</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-beige/20 mt-8 pt-8 text-center">
          <p className="font-rubik text-beige/60 text-sm">
            &copy; {new Date().getFullYear()} Dwarka Interior Architects. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
