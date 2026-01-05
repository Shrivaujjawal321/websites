import Link from "next/link";
import { Building2, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Building2 className="text-primary-500" size={32} />
              <h3 className="font-display text-xl font-bold text-gradient">
                Amit Bhatia
              </h3>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Crafting architectural excellence for 14 years. Human-centric design focused on user experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {["About", "Services", "Portfolio", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase()}`}
                    className="text-neutral-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>Residential Design</li>
              <li>Interior Architecture</li>
              <li>Urban Planning</li>
              <li>Commercial Spaces</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li className="flex items-start space-x-2">
                <MapPin size={16} className="text-primary-500 mt-1 flex-shrink-0" />
                <span>Kalkaji, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-primary-500 flex-shrink-0" />
                <a href="tel:+911125161749" className="hover:text-primary-400 transition-colors">
                  +91-11-25161749
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-primary-500 flex-shrink-0" />
                <a href="tel:+917028879265" className="hover:text-primary-400 transition-colors">
                  +91-7028879265
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-primary-500 flex-shrink-0" />
                <a href="mailto:contact@amitbhatiabuild@yahoo.com" className="hover:text-primary-400 transition-colors break-all">
                  contact@amitbhatiabuild@yahoo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800 mt-12 pt-8 text-center">
          <p className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} Amit Bhatia Building Designers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
