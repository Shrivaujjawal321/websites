import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

const footerLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-dark text-white/90">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* About Section */}
          <div>
            <h3 className="font-sanchez text-xl font-bold text-white mb-4">
              Modern Design Associates
            </h3>
            <p className="font-ruda text-sm text-white/70 mb-4">
              Innovative solutions for modern living challenges. 24 years of architectural excellence in Green Park.
            </p>
            <div className="space-y-2">
              <p className="font-ruda text-xs text-white/60">
                Professional Affiliations:
              </p>
              <div className="flex gap-4 text-xs text-white/70">
                <span>IIID</span>
                <span>IIA</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sanchez text-lg font-bold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-ruda text-sm text-white/70 hover:text-brick transition-colors inline-flex items-center group"
                  >
                    <span className="w-0 h-px bg-brick group-hover:w-4 mr-0 group-hover:mr-2 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-sanchez text-lg font-bold text-white mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brick mt-0.5 flex-shrink-0" />
                <span className="font-ruda text-sm text-white/70">
                  Green Park<br />Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brick flex-shrink-0" />
                <div className="font-ruda text-sm text-white/70">
                  <div>+91-11-72096956</div>
                  <div>+91-8776649548</div>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brick flex-shrink-0" />
                <a
                  href="mailto:info@moderndesignass.com"
                  className="font-ruda text-sm text-white/70 hover:text-brick transition-colors"
                >
                  info@moderndesignass.com
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-6">
              <h5 className="font-ruda text-sm text-white/60 mb-3">Follow Us</h5>
              <div className="flex gap-4">
                <a
                  href="https://linkedin.com/company/modern-design-associates"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-brick transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="https://instagram.com/moderndesignassociates"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-brick transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://facebook.com/moderndesignassociates"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-brick transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-ruda text-sm text-white/60 text-center md:text-left">
              &copy; {new Date().getFullYear()} Modern Design Associates. All rights reserved.
            </p>
            <p className="font-ruda text-xs text-white/50">
              Registration: CA/54955/2001
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
