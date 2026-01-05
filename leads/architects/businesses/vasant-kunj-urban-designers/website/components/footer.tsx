import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4 text-primary">
              Vasant Kunj Urban Designers
            </h3>
            <p className="font-body text-background/80 mb-4">
              Innovative solutions for modern living challenges
            </p>
            <p className="font-body text-background/70 text-sm">
              24 years of architectural excellence
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-background">
              Quick Links
            </h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="text-background/80 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-background/80 hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-background/80 hover:text-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-background/80 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-background">
              Our Services
            </h4>
            <ul className="space-y-2 font-body text-background/80">
              <li>Sustainable Architecture</li>
              <li>Healthcare Architecture</li>
              <li>Urban Planning</li>
              <li>Interior Design</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-background">
              Contact Us
            </h4>
            <ul className="space-y-3 font-body">
              <li className="flex items-start gap-2 text-background/80">
                <MapPin size={20} className="mt-1 flex-shrink-0 text-primary" />
                <span>Mayur Vihar, Delhi NCR</span>
              </li>
              <li className="flex items-center gap-2 text-background/80">
                <Phone size={20} className="flex-shrink-0 text-primary" />
                <a href="tel:+911198218282" className="hover:text-primary transition-colors">
                  +91-11-98218282
                </a>
              </li>
              <li className="flex items-start gap-2 text-background/80">
                <Mail size={20} className="mt-1 flex-shrink-0 text-primary" />
                <a href="mailto:contact@vasantkunjurban@gmail.com" className="hover:text-primary transition-colors break-all">
                  contact@vasantkunjurban@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center">
          <p className="font-body text-background/70">
            &copy; {new Date().getFullYear()} Vasant Kunj Urban Designers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
