import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-midnight-dark border-t border-midnight-light/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-spectral font-bold text-light mb-4">
              Hauz Khas Architecture Studio
            </h3>
            <p className="text-light-dark font-jost mb-4">
              Innovative solutions for modern living challenges
            </p>
            <div className="space-y-2 text-light-dark font-jost text-sm">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-midnight-light" />
                <span>Vasant Vihar, Delhi NCR, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-midnight-light" />
                <span>+91-11-94282031</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-midnight-light" />
                <span>contact@hauzkhasarchite@hotmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-spectral font-semibold text-light mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 font-jost text-light-dark text-sm">
              <li>
                <Link href="/about" className="hover:text-light transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-light transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-light transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-light transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-spectral font-semibold text-light mb-4">
              Services
            </h4>
            <ul className="space-y-2 font-jost text-light-dark text-sm">
              <li>Commercial Spaces</li>
              <li>Healthcare Architecture</li>
              <li>Interior Architecture</li>
              <li>Design Consultation</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-midnight-light/20">
          <p className="text-center text-light-dark font-jost text-sm">
            &copy; 2025 Hauz Khas Architecture Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
