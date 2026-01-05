import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-claret text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              Nehru Place Interior Architects
            </h3>
            <p className="font-body text-cream-dark mb-4">
              Architecture With Purpose
            </p>
            <p className="font-body text-sm text-cream-dark">
              20 years of architectural excellence in Kalkaji
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="text-cream-dark hover:text-cream transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-cream-dark hover:text-cream transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-cream-dark hover:text-cream transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-cream-dark hover:text-cream transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 font-body text-cream-dark">
              <li className="flex items-start gap-2">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span>Kalkaji, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={20} className="flex-shrink-0" />
                <span>+91-9894100554</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={20} className="flex-shrink-0" />
                <span>info@nehruplaceinter.com</span>
              </li>
            </ul>
          </div>

          {/* Professional Affiliations */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Affiliations</h4>
            <ul className="space-y-2 font-body text-cream-dark mb-4">
              <li>IIA - Associate Member</li>
              <li>IIID - Member</li>
              <li>IGBC - Certified Professional</li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-cream-dark hover:text-cream transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="#" className="text-cream-dark hover:text-cream transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-cream-dark hover:text-cream transition-colors">
                <Instagram size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-wine mt-8 pt-8 text-center font-body text-sm text-cream-dark">
          <p>
            &copy; {new Date().getFullYear()} Nehru Place Interior Architects. All rights reserved.
          </p>
          <p className="mt-2">
            Council of Architecture Registration: CA/16564/2006
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
