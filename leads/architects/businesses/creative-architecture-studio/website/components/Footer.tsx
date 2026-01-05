import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-deep-plum-950 border-t border-gold-600/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-gold-500 to-gold-700 rounded-lg flex items-center justify-center">
                <span className="text-deep-plum-950 font-vollkorn font-bold text-xl">C</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gold-500 font-vollkorn font-bold text-base leading-none">
                  Creative Architecture
                </span>
                <span className="text-gold-600/70 font-inter text-xs leading-none mt-0.5">
                  Studio
                </span>
              </div>
            </div>
            <p className="text-gold-200/70 font-inter text-sm leading-relaxed">
              11 years of architectural excellence in Preet Vihar, creating spaces that inspire and endure.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://linkedin.com/company/creative-architecture-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-deep-plum-900 hover:bg-gold-600 text-gold-400 hover:text-white rounded-md flex items-center justify-center transition-all"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://facebook.com/creativearchitecturestudio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-deep-plum-900 hover:bg-gold-600 text-gold-400 hover:text-white rounded-md flex items-center justify-center transition-all"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://instagram.com/creativearchitecturestudio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-deep-plum-900 hover:bg-gold-600 text-gold-400 hover:text-white rounded-md flex items-center justify-center transition-all"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold-400 font-vollkorn font-semibold text-lg mb-4">Quick Links</h3>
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
                    className="text-gold-200/70 hover:text-gold-400 font-inter text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-gold-400 font-vollkorn font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-gold-200/70 font-inter text-sm">Hospitality Design</li>
              <li className="text-gold-200/70 font-inter text-sm">Educational Spaces</li>
              <li className="text-gold-200/70 font-inter text-sm">Healthcare Architecture</li>
              <li className="text-gold-200/70 font-inter text-sm">3D Visualization</li>
              <li className="text-gold-200/70 font-inter text-sm">Project Management</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-gold-400 font-vollkorn font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-gold-500 flex-shrink-0 mt-0.5" />
                <span className="text-gold-200/70 font-inter text-sm">
                  Preet Vihar<br />Delhi NCR, India
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={18} className="text-gold-500 flex-shrink-0 mt-0.5" />
                <div className="text-gold-200/70 font-inter text-sm">
                  <div>+91-11-58265258</div>
                  <div>+91-8899576112</div>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-gold-500 flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:info@creativearchite.com"
                  className="text-gold-200/70 hover:text-gold-400 font-inter text-sm transition-colors"
                >
                  info@creativearchite.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gold-600/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gold-200/60 font-inter text-sm">
              &copy; {currentYear} Creative Architecture Studio. All rights reserved.
            </p>
            <div className="flex items-center space-x-4">
              <span className="text-gold-200/60 font-inter text-sm">
                IIA Member | CA Registered
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
