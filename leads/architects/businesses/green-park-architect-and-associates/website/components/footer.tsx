import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";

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
      href: "https://linkedin.com/company/green-park-architect---associates",
      icon: Linkedin,
    },
    {
      name: "Instagram",
      href: "https://instagram.com/greenparkarchitectassociates",
      icon: Instagram,
    },
    {
      name: "Facebook",
      href: "https://facebook.com/greenparkarchitectassociates",
      icon: Facebook,
    },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-2xl font-bold font-montserrat mb-4">
              Green Park Architect & Associates
            </h3>
            <p className="text-white/80 mb-4 font-source">
              Excellence In Every Blueprint. With 17 years of architectural excellence in Pitampura,
              we transform visions into iconic structures.
            </p>
            <div className="flex space-x-4">
              {navigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold font-montserrat mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-white/80 hover:text-white transition-colors font-source"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold font-montserrat mb-4">Contact Info</h4>
            <ul className="space-y-3 text-white/80 font-source">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>Pitampura, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a href="tel:+911122799675" className="hover:text-white transition-colors">
                  +91-11-22799675
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a href="tel:+917020419347" className="hover:text-white transition-colors">
                  +91-7020419347
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <a href="mailto:info@greenparkarchit.com" className="hover:text-white transition-colors">
                  info@greenparkarchit.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/60 font-source">
              &copy; {new Date().getFullYear()} Green Park Architect & Associates. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-white/60 font-source">
              <span>Council of Architecture: CA/92380/2010</span>
              <span className="hidden md:inline">|</span>
              <span>IGBC Certified | IIID Member</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
