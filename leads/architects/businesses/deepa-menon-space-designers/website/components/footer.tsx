import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-moss-800 text-cream pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="font-bitter text-2xl font-bold mb-4">Deepa Menon</h3>
            <p className="font-karla text-cream/80 mb-4">
              Space Designers specializing in Landscape Architecture, Commercial Spaces, and Hospitality Design.
            </p>
            <p className="font-karla text-cream/80 text-sm">
              9+ years of excellence in Noida Sector 18
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bitter text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-karla">
              <li>
                <Link href="/about" className="text-cream/80 hover:text-cream transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-cream/80 hover:text-cream transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-cream/80 hover:text-cream transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-cream/80 hover:text-cream transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bitter text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 font-karla text-cream/80">
              <li>Landscape Architecture</li>
              <li>Commercial Spaces</li>
              <li>Hospitality Design</li>
              <li>Interior Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bitter text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 font-karla">
              <li className="flex items-start text-cream/80">
                <MapPin size={18} className="mr-2 mt-1 flex-shrink-0" />
                <span>Noida Sector 18, Delhi NCR</span>
              </li>
              <li className="flex items-center text-cream/80">
                <Phone size={18} className="mr-2 flex-shrink-0" />
                <span>+91-8835365881</span>
              </li>
              <li className="flex items-center text-cream/80">
                <Mail size={18} className="mr-2 flex-shrink-0" />
                <span>info@deepamenonspace.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-karla text-cream/60 text-sm mb-4 md:mb-0">
              2024 Deepa Menon Space Designers. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/deepa-menon-space-designers"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 hover:text-cream transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/deepamenonspacedesigners"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 hover:text-cream transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/deepamenonspacedesigners"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 hover:text-cream transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>

            {/* Affiliations */}
            <div className="font-karla text-cream/60 text-sm mt-4 md:mt-0">
              Member: IGBC
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
