import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

const navigation = {
  main: [
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
  ],
  social: [
    {
      name: "LinkedIn",
      href: "https://linkedin.com/company/neha-agarwal-design---build",
      icon: Linkedin,
    },
    {
      name: "Instagram",
      href: "https://instagram.com/nehaagarwaldesignbuild",
      icon: Instagram,
    },
    {
      name: "Facebook",
      href: "https://facebook.com/nehaagarwaldesignbuild",
      icon: Facebook,
    },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-marigold/20">
      <div className="mx-auto max-w-7xl overflow-hidden px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-xl text-marigold mb-4">
              Neha Agarwal Design & Build
            </h3>
            <p className="font-body text-sm text-neutral-300 mb-4">
              Creating spaces that blend functionality with aesthetic appeal.
              20 years of architectural excellence in Model Town.
            </p>
            <div className="space-y-2">
              <p className="font-body text-sm text-neutral-400">
                Council of Architecture: CA/77960/2002
              </p>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-lg text-marigold mb-4">
              Contact Us
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-marigold mt-0.5" />
                <p className="font-body text-sm text-neutral-300">
                  Model Town
                  <br />
                  Delhi NCR, India
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-marigold" />
                <a
                  href="tel:+911152211317"
                  className="font-body text-sm text-neutral-300 hover:text-marigold transition-colors"
                >
                  +91-11-52211317
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-marigold" />
                <a
                  href="tel:+919823901419"
                  className="font-body text-sm text-neutral-300 hover:text-marigold transition-colors"
                >
                  +91-9823901419
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-marigold" />
                <a
                  href="mailto:info@nehaagarwaldesi.com"
                  className="font-body text-sm text-neutral-300 hover:text-marigold transition-colors"
                >
                  info@nehaagarwaldesi.com
                </a>
              </div>
            </div>
          </div>

          {/* Professional Affiliations */}
          <div>
            <h3 className="font-heading text-lg text-marigold mb-4">
              Professional Affiliations
            </h3>
            <ul className="space-y-2 mb-6">
              <li className="font-body text-sm text-neutral-300">
                IIID - Member since 2015
              </li>
              <li className="font-body text-sm text-neutral-300">
                IGBC - Certified Professional since 2015
              </li>
            </ul>
            <div className="flex space-x-4">
              {navigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-marigold transition-colors"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <nav
          className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-8 pb-8 border-b border-marigold/20"
          aria-label="Footer"
        >
          {navigation.main.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="font-body text-sm leading-6 text-neutral-300 hover:text-marigold transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <p className="text-center font-body text-xs leading-5 text-neutral-400">
          &copy; {new Date().getFullYear()} Neha Agarwal Design & Build. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
