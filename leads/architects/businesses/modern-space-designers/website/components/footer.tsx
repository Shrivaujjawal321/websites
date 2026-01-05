import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const navigation = {
  main: [
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <h4 className="font-unna text-2xl font-bold mb-4 text-sage">
              Modern Space Designers
            </h4>
            <p className="font-poppins text-sm text-white/80 leading-relaxed">
              Timeless architecture rooted in contextual sensitivity. 23 years
              of excellence in creating spaces that inspire.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-unna text-xl font-bold mb-4 text-sage">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="font-poppins text-sm text-white/80 hover:text-sage transition-colors inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-unna text-xl font-bold mb-4 text-sage">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sage mt-0.5 flex-shrink-0" />
                <span className="font-poppins text-sm text-white/80">
                  Defence Colony, Delhi NCR
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sage mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+911144275103"
                  className="font-poppins text-sm text-white/80 hover:text-sage transition-colors"
                >
                  +91-11-44275103
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-sage mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:info@modernspacedesi.com"
                  className="font-poppins text-sm text-white/80 hover:text-sage transition-colors"
                >
                  info@modernspacedesi.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center">
          <p className="font-poppins text-sm text-white/60">
            &copy; 2025 Modern Space Designers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
