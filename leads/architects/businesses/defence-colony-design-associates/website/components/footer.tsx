import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

const navigation = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "Commercial Spaces", href: "/services#commercial" },
    { name: "Interior Architecture", href: "/services#interior" },
    { name: "Urban Planning", href: "/services#urban" },
  ],
  social: [
    { name: "LinkedIn", href: "https://linkedin.com/company/defence-colony-design-associates", icon: Linkedin },
    { name: "Instagram", href: "https://instagram.com/defencecolonydesignassociates", icon: Instagram },
    { name: "Facebook", href: "https://facebook.com/defencecolonydesignassociates", icon: Facebook },
  ],
};

export function Footer() {
  return (
    <footer className="bg-graphite-900 border-t border-graphite-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-ash-light flex items-center justify-center font-heading font-bold text-graphite text-xl">
                DC
              </div>
              <div>
                <div className="font-heading text-ash-light text-base font-semibold">
                  Defence Colony
                </div>
                <div className="font-body text-ash-medium text-xs">
                  Design Associates
                </div>
              </div>
            </div>
            <p className="font-body text-ash-medium text-sm leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal. 10 years of architectural excellence in Model Town.
            </p>
            <div className="mt-4">
              <p className="font-body text-ash-medium text-xs">
                Member of IIID & IIA
              </p>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-heading text-ash-light text-sm font-semibold uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="font-body text-ash-medium text-sm hover:text-ash-light transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-heading text-ash-light text-sm font-semibold uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="font-body text-ash-medium text-sm hover:text-ash-light transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-ash-light text-sm font-semibold uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-ash-medium mt-0.5 flex-shrink-0" />
                <span className="font-body text-ash-medium text-sm">
                  Model Town, Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-ash-medium flex-shrink-0" />
                <a
                  href="tel:+911188474849"
                  className="font-body text-ash-medium text-sm hover:text-ash-light transition-colors duration-200"
                >
                  +91-11-88474849
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-ash-medium flex-shrink-0" />
                <a
                  href="tel:+918826024401"
                  className="font-body text-ash-medium text-sm hover:text-ash-light transition-colors duration-200"
                >
                  +91-8826024401
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-ash-medium flex-shrink-0" />
                <a
                  href="mailto:contact@defencecolonyde@outlook.com"
                  className="font-body text-ash-medium text-sm hover:text-ash-light transition-colors duration-200 break-all"
                >
                  contact@defencecolonyde@outlook.com
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-6 flex space-x-4">
              {navigation.social.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ash-medium hover:text-ash-light transition-colors duration-200"
                  >
                    <span className="sr-only">{item.name}</span>
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-graphite-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-body text-ash-medium text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Defence Colony Design Associates. All rights reserved.
            </p>
            <p className="font-body text-ash-medium text-xs">
              CA Registration: CA/78124/2006
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
