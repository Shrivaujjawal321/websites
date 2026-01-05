import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <h3 className="font-aleo text-2xl font-bold text-white mb-4">
              Karan Verma
            </h3>
            <p className="font-mukta text-gray-400 text-sm leading-relaxed">
              With 9 years of architectural excellence in Shahdara, we transform visions into iconic structures.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-aleo text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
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
                    className="font-mukta text-gray-400 hover:text-vermillion transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-aleo text-lg font-semibold text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {[
                "Healthcare Architecture",
                "Urban Planning",
                "Residential Design",
                "Commercial Projects",
                "Interior Design",
              ].map((service) => (
                <li key={service}>
                  <span className="font-mukta text-gray-400 text-sm">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-aleo text-lg font-semibold text-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="text-vermillion mt-1 flex-shrink-0" size={18} />
                <span className="font-mukta text-gray-400 text-sm">
                  Shahdara, Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-vermillion flex-shrink-0" size={18} />
                <a
                  href="tel:+919993496717"
                  className="font-mukta text-gray-400 hover:text-vermillion transition-colors text-sm"
                >
                  +91-9993496717
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-vermillion flex-shrink-0" size={18} />
                <a
                  href="mailto:contact@karanvermabuild@yahoo.com"
                  className="font-mukta text-gray-400 hover:text-vermillion transition-colors text-sm break-all"
                >
                  contact@karanvermabuild@yahoo.com
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://facebook.com/karanvermabuildingdesigners"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-vermillion transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://linkedin.com/company/karan-verma-building-designers"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-vermillion transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com/karanvermabuildingdesigners"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-vermillion transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-dark-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-mukta text-gray-500 text-sm">
              © {new Date().getFullYear()} Karan Verma Building Designers. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <span className="font-mukta text-gray-500 text-xs">
                IIA Member
              </span>
              <span className="font-mukta text-gray-500 text-xs">
                IIID Member
              </span>
              <span className="font-mukta text-gray-500 text-xs">
                IGBC Certified
              </span>
              <span className="font-mukta text-gray-500 text-xs">
                CA/53584/2012
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
