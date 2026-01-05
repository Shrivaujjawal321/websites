import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-earth-900 text-earth-50 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h3 className="font-heading text-2xl text-rust-400 mb-4">
              Deepa Jain Architecture Studio
            </h3>
            <p className="text-earth-200 text-sm leading-relaxed">
              Timeless architecture rooted in contextual sensitivity. 10+ years of excellence in Punjabi Bagh.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg text-rust-400 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-earth-200 hover:text-rust-400 transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about/" className="text-earth-200 hover:text-rust-400 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services/" className="text-earth-200 hover:text-rust-400 transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio/" className="text-earth-200 hover:text-rust-400 transition-colors text-sm">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="text-earth-200 hover:text-rust-400 transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg text-rust-400 mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin size={16} className="text-rust-400 mt-1 flex-shrink-0" />
                <span className="text-earth-200 text-sm">Punjabi Bagh, Delhi NCR</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-rust-400 flex-shrink-0" />
                <span className="text-earth-200 text-sm">+91-7017408330</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-rust-400 flex-shrink-0" />
                <span className="text-earth-200 text-sm break-all">contact@deepajainarchit@hotmail.com</span>
              </li>
            </ul>
          </div>

          {/* Professional Affiliations */}
          <div>
            <h4 className="font-heading text-lg text-rust-400 mb-4">Affiliations</h4>
            <ul className="space-y-2">
              <li className="text-earth-200 text-sm">IGBC - Certified Professional</li>
              <li className="text-earth-200 text-sm">IIID - Member</li>
              <li className="text-earth-200 text-sm">IIA - Associate Member</li>
            </ul>
            <div className="mt-4">
              <p className="text-earth-200 text-xs">
                Council of Architecture<br />
                Reg. No: CA/38886/2001
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-earth-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-earth-300 text-sm">
              &copy; {currentYear} Deepa Jain Architecture Studio. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="#" className="text-earth-300 hover:text-rust-400 transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="#" className="text-earth-300 hover:text-rust-400 transition-colors text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
