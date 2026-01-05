import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-4">Nexus Design Studio</h3>
            <p className="text-muted-foreground mb-4">
              Human-centric design focused on user experience. Creating architectural excellence since 2005.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-muted-foreground hover:text-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin size={20} className="mt-1 flex-shrink-0 text-primary" />
                <span>Gurugram DLF Phase 1, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone size={20} className="flex-shrink-0 text-primary" />
                <a href="tel:+911192771443" className="hover:text-primary transition-colors">
                  +91-11-92771443
                </a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone size={20} className="flex-shrink-0 text-primary" />
                <a href="tel:+918881634809" className="hover:text-primary transition-colors">
                  +91-8881634809
                </a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail size={20} className="flex-shrink-0 text-primary" />
                <a href="mailto:contact@nexusdesignstud@gmail.com" className="hover:text-primary transition-colors">
                  contact@nexusdesignstud@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
            <div className="mt-4">
              <p className="text-sm text-muted-foreground">
                <strong>Hours:</strong><br />
                Mon-Fri: 10AM - 6PM<br />
                Sat: 10AM - 2PM
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2025 Nexus Design Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
