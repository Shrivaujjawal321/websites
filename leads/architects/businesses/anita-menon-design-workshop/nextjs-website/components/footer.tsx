import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="text-2xl font-display font-bold mb-4">
              Anita Menon Design Workshop
            </h3>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed">
              Sustainable design that respects environment and culture
            </p>
            <p className="text-secondary-foreground/70 text-sm mt-4">
              23 years of architectural excellence
            </p>
          </div>

          <div>
            <h4 className="text-lg font-display font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                  Sustainable Architecture
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                  Interior Architecture
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                  Urban Planning
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-display font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-display font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-secondary-foreground/70">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
                <span>Preet Vihar, Delhi NCR, India</span>
              </li>
              <li className="flex items-start gap-3 text-secondary-foreground/70">
                <Phone className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
                <div className="flex flex-col">
                  <a href="tel:+911168527181" className="hover:text-primary transition-colors">
                    +91-11-68527181
                  </a>
                  <a href="tel:+918763028470" className="hover:text-primary transition-colors">
                    +91-8763028470
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 text-secondary-foreground/70">
                <Mail className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
                <a
                  href="mailto:contact@anitamenondesig@gmail.com"
                  className="hover:text-primary transition-colors break-all"
                >
                  contact@anitamenondesig@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 mt-12 pt-8 text-center text-sm text-secondary-foreground/60">
          <p>&copy; 2025 Anita Menon Design Workshop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
