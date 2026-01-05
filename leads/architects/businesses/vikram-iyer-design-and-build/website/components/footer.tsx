import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="font-prata text-2xl font-bold mb-4">
              Vikram Iyer
              <br />
              Design & Build
            </h3>
            <p className="font-mulish text-sm text-secondary-foreground/80 leading-relaxed">
              Timeless architecture rooted in contextual sensitivity
            </p>
            <div className="mt-6">
              <p className="font-mulish text-sm font-semibold">21 Years of Excellence</p>
              <p className="font-mulish text-sm text-secondary-foreground/80">119+ Projects Completed</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-prata text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-mulish text-sm text-secondary-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-prata text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              {[
                "Heritage Conservation",
                "Landscape Architecture",
                "Educational Spaces",
                "Design & Build",
              ].map((service) => (
                <li key={service}>
                  <span className="font-mulish text-sm text-secondary-foreground/80">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-prata text-lg font-bold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="font-mulish text-sm text-secondary-foreground/80">
                  Civil Lines, Delhi NCR
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <div className="font-mulish text-sm text-secondary-foreground/80">
                  <div>+91-11-48193073</div>
                  <div>+91-7047926323</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="font-mulish text-sm text-secondary-foreground/80 break-all">
                  contact@vikramiyerdesig@rediffmail.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-mulish text-sm text-secondary-foreground/70">
              © 2025 Vikram Iyer Design & Build. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="font-mulish text-sm text-secondary-foreground/70 hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="font-mulish text-sm text-secondary-foreground/70 hover:text-primary transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
