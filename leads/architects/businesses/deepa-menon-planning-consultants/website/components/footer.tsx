import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-gold">
              Deepa Menon
            </h3>
            <p className="font-sans text-sm text-cream/80 leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal.
              20+ years of architectural excellence in Punjabi Bagh.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/deepa-menon-planning-consultants"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/70 hover:text-gold transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/deepamenonplanningconsultants"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/70 hover:text-gold transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/deepamenonplanningconsultants"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/70 hover:text-gold transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold text-gold">Quick Links</h4>
            <ul className="space-y-2 font-sans text-sm">
              <li>
                <Link href="/about" className="text-cream/80 hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-cream/80 hover:text-gold transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-cream/80 hover:text-gold transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-cream/80 hover:text-gold transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold text-gold">Our Services</h4>
            <ul className="space-y-2 font-sans text-sm text-cream/80">
              <li>Healthcare Architecture</li>
              <li>Sustainable Architecture</li>
              <li>Design Consultation</li>
              <li>Project Management</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold text-gold">Contact Us</h4>
            <ul className="space-y-3 font-sans text-sm">
              <li className="flex items-start space-x-3 text-cream/80">
                <MapPin size={18} className="mt-0.5 flex-shrink-0 text-gold" />
                <span>Punjabi Bagh<br />Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3 text-cream/80">
                <Phone size={18} className="flex-shrink-0 text-gold" />
                <a href="tel:+919857607736" className="hover:text-gold transition-colors">
                  +91-9857607736
                </a>
              </li>
              <li className="flex items-center space-x-3 text-cream/80">
                <Mail size={18} className="flex-shrink-0 text-gold" />
                <a href="mailto:contact@deepamenonplann@gmail.com" className="hover:text-gold transition-colors break-all">
                  contact@deepamenonplann@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-cream/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-sans text-sm text-cream/60">
              {currentYear} Deepa Menon Planning Consultants. All rights reserved.
            </p>
            <div className="flex space-x-6 font-sans text-sm text-cream/60">
              <span>COA Reg: CA/96986/2018</span>
              <span>IIID Member</span>
              <span>IGBC Certified</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
