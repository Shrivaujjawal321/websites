import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-heading font-bold mb-4 text-peach">
              Green Park Architects
            </h3>
            <p className="text-white/70 mb-4 font-body">
              Crafting architectural excellence since 2000. Neo-Classical design with a focus on human-centric experiences.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-peach transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-peach transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-peach transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-peach transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4 text-peach">
              Services
            </h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/services" className="text-white/70 hover:text-peach transition-colors">
                  Healthcare Architecture
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/70 hover:text-peach transition-colors">
                  Urban Planning
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/70 hover:text-peach transition-colors">
                  Hospitality Design
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/70 hover:text-peach transition-colors">
                  Residential Design
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4 text-peach">
              Quick Links
            </h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="text-white/70 hover:text-peach transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-white/70 hover:text-peach transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/70 hover:text-peach transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/70 hover:text-peach transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4 text-peach">
              Contact Us
            </h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start space-x-3 text-white/70">
                <MapPin size={20} className="mt-1 flex-shrink-0 text-peach" />
                <span>Janakpuri, Delhi NCR, India</span>
              </li>
              <li className="flex items-start space-x-3 text-white/70">
                <Phone size={20} className="mt-1 flex-shrink-0 text-peach" />
                <div>
                  <div>+91-11-95522087</div>
                  <div>+91-8731355518</div>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-white/70">
                <Mail size={20} className="mt-1 flex-shrink-0 text-peach" />
                <span className="break-all">contact@greenparkarchit@rediffmail.com</span>
              </li>
            </ul>
            <div className="mt-4 text-white/70 font-body text-sm">
              <p>Mon - Fri: 10:00 AM - 6:00 PM</p>
              <p>Sat: 10:00 AM - 2:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/60 font-body text-sm">
          <p>&copy; {new Date().getFullYear()} Green Park Architects. All rights reserved.</p>
          <p className="mt-2">25+ Years of Architectural Excellence</p>
        </div>
      </div>
    </footer>
  );
}
