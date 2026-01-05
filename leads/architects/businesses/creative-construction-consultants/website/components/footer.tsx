import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-900 border-t border-charcoal-800">
      {/* Main Footer */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-coral-500 flex items-center justify-center">
                <span className="text-white font-cardo font-bold text-xl">C</span>
              </div>
              <span className="font-cardo font-bold text-lg text-white">
                Creative Construction
              </span>
            </div>
            <p className="text-charcoal-300 text-sm leading-relaxed">
              Timeless architecture rooted in contextual sensitivity. 22 years of excellence in Defence Colony.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/creative-construction-consultants"
                target="_blank"
                rel="noopener noreferrer"
                className="text-charcoal-400 hover:text-coral-500 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/creativeconstructionconsultants"
                target="_blank"
                rel="noopener noreferrer"
                className="text-charcoal-400 hover:text-coral-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/creativeconstructionconsultants"
                target="_blank"
                rel="noopener noreferrer"
                className="text-charcoal-400 hover:text-coral-500 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-cardo font-bold text-white text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about/", label: "About Us" },
                { href: "/services/", label: "Services" },
                { href: "/portfolio/", label: "Portfolio" },
                { href: "/contact/", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-charcoal-300 hover:text-coral-500 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-cardo font-bold text-white text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {[
                "Urban Planning",
                "Educational Spaces",
                "Heritage Conservation",
                "Landscape Architecture",
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="/services/"
                    className="text-charcoal-300 hover:text-coral-500 transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-cardo font-bold text-white text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-charcoal-300 text-sm">
                <MapPin size={18} className="text-coral-500 mt-1 flex-shrink-0" />
                <span>Defence Colony<br />Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-3 text-charcoal-300 text-sm">
                <Phone size={18} className="text-coral-500 flex-shrink-0" />
                <a href="tel:+919850346433" className="hover:text-coral-500 transition-colors">
                  +91-9850346433
                </a>
              </li>
              <li className="flex items-center space-x-3 text-charcoal-300 text-sm">
                <Mail size={18} className="text-coral-500 flex-shrink-0" />
                <a
                  href="mailto:contact@creativeconstru@yahoo.com"
                  className="hover:text-coral-500 transition-colors break-all"
                >
                  contact@creativeconstru@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-charcoal-800">
        <div className="container-custom px-6 md:px-12 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-charcoal-400 text-sm text-center md:text-left">
              &copy; {currentYear} Creative Construction Consultants. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy/" className="text-charcoal-400 hover:text-coral-500 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms/" className="text-charcoal-400 hover:text-coral-500 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
