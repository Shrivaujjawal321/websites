import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-burgundy-900 text-light">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-heading text-2xl font-bold mb-4">
              Hauz Khas Urban Designers
            </h3>
            <p className="font-body text-light/80 mb-4">
              22 years of architectural excellence in Defence Colony, creating spaces that inspire, function flawlessly, and stand the test of time.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-light/80">
                <MapPin size={16} />
                <span className="font-body text-sm">Defence Colony, Delhi NCR, India</span>
              </div>
              <div className="flex items-center space-x-2 text-light/80">
                <Phone size={16} />
                <span className="font-body text-sm">+91-9836284776</span>
              </div>
              <div className="flex items-center space-x-2 text-light/80">
                <Mail size={16} />
                <span className="font-body text-sm">info@hauzkhasurbande.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="font-body text-light/80 hover:text-light transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="font-body text-light/80 hover:text-light transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="font-body text-light/80 hover:text-light transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="font-body text-light/80 hover:text-light transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="font-body text-light/80 hover:text-light transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="font-body text-light/80">Residential Design</li>
              <li className="font-body text-light/80">Landscape Architecture</li>
              <li className="font-body text-light/80">Educational Spaces</li>
            </ul>
            <div className="mt-6">
              <h5 className="font-body text-sm font-semibold mb-2">Professional Affiliations</h5>
              <ul className="space-y-1">
                <li className="font-body text-light/80 text-sm">IIA Member</li>
                <li className="font-body text-light/80 text-sm">IIID Member</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-light/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="font-body text-light/60 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Hauz Khas Urban Designers. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a
              href="https://linkedin.com/company/hauz-khas-urban-designers"
              target="_blank"
              rel="noopener noreferrer"
              className="text-light/60 hover:text-light transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://instagram.com/hauzkhasurbandesigners"
              target="_blank"
              rel="noopener noreferrer"
              className="text-light/60 hover:text-light transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://facebook.com/hauzkhasurbandesigners"
              target="_blank"
              rel="noopener noreferrer"
              className="text-light/60 hover:text-light transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
