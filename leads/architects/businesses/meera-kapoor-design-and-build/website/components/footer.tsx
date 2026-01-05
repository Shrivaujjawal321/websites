import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-dark border-t border-cyan/20">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-heading font-bold text-cyan">
              Meera Kapoor Design & Build
            </h3>
            <p className="text-white/70 font-body text-sm leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal. 15 years of architectural excellence in Janakpuri.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/meera-kapoor-design---build"
                target="_blank"
                rel="noopener noreferrer"
                className="text-aquamarine hover:text-cyan transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/meerakapoordesignbuild"
                target="_blank"
                rel="noopener noreferrer"
                className="text-aquamarine hover:text-cyan transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/meerakapoordesignbuild"
                target="_blank"
                rel="noopener noreferrer"
                className="text-aquamarine hover:text-cyan transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-heading font-bold text-aquamarine">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-cyan transition-colors font-body text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-heading font-bold text-aquamarine">Services</h4>
            <ul className="space-y-2">
              <li className="text-white/70 font-body text-sm">Hospitality Design</li>
              <li className="text-white/70 font-body text-sm">Educational Spaces</li>
              <li className="text-white/70 font-body text-sm">Residential Projects</li>
              <li className="text-white/70 font-body text-sm">Commercial Design</li>
              <li className="text-white/70 font-body text-sm">Institutional Projects</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-heading font-bold text-aquamarine">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-white/70 font-body text-sm">
                <MapPin size={18} className="text-cyan mt-0.5 flex-shrink-0" />
                <span>Janakpuri, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3 text-white/70 font-body text-sm">
                <Phone size={18} className="text-cyan flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+911149138960" className="hover:text-cyan transition-colors">
                    +91-11-49138960
                  </a>
                  <a href="tel:+919884893428" className="hover:text-cyan transition-colors">
                    +91-9884893428
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-3 text-white/70 font-body text-sm">
                <Mail size={18} className="text-cyan flex-shrink-0" />
                <a href="mailto:contact@meerakapoordesi@yahoo.com" className="hover:text-cyan transition-colors break-all">
                  contact@meerakapoordesi@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Professional Affiliations */}
        <div className="mt-12 pt-8 border-t border-cyan/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-white/70 font-body text-sm">
                Professional Memberships: IIID | IGBC | IIA
              </p>
              <p className="text-white/70 font-body text-sm mt-1">
                Council of Architecture Registration: CA/73428/1998
              </p>
            </div>
            <p className="text-white/60 font-body text-sm">
              © {new Date().getFullYear()} Meera Kapoor Design & Build. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
