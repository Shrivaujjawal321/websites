import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

const services = [
  "Commercial Spaces",
  "Landscape Architecture",
  "Hospitality Design",
  "Heritage Conservation",
];

const affiliations = [
  { name: "IIA", full: "Indian Institute of Architects" },
  { name: "IIID", full: "Institute of Indian Interior Designers" },
  { name: "IGBC", full: "Indian Green Building Council" },
];

export function Footer() {
  return (
    <footer className="bg-dark-950 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-copper to-bronze rounded-lg flex items-center justify-center">
                <span className="text-white font-fraunces font-bold text-xl">E</span>
              </div>
              <div className="flex flex-col">
                <span className="font-fraunces font-bold text-lg leading-tight">
                  Elite Architecture
                </span>
                <span className="text-xs text-copper-300">Studio</span>
              </div>
            </div>
            <p className="text-dark-200 mb-6 font-sans leading-relaxed">
              21 years of architectural excellence in Nehru Place. Creating spaces that inspire, function flawlessly, and stand the test of time.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com/elitearchitecturestudio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-dark-800 hover:bg-copper flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://instagram.com/elitearchitecturestudio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-dark-800 hover:bg-copper flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://linkedin.com/company/elite-architecture-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-dark-800 hover:bg-copper flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-fraunces font-bold text-lg mb-6 text-copper-300">Quick Links</h3>
            <ul className="space-y-3 font-sans">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-dark-200 hover:text-copper-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-fraunces font-bold text-lg mb-6 text-copper-300">Our Services</h3>
            <ul className="space-y-3 font-sans">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-dark-200">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-fraunces font-bold text-lg mb-6 text-copper-300">Contact Us</h3>
            <ul className="space-y-4 font-sans">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-copper-300 mt-1 flex-shrink-0" />
                <span className="text-dark-200">
                  Nehru Place<br />
                  Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-copper-300 flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+911196116044" className="text-dark-200 hover:text-copper-300 transition-colors">
                    +91-11-96116044
                  </a>
                  <a href="tel:+918875293486" className="text-dark-200 hover:text-copper-300 transition-colors">
                    +91-8875293486
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={20} className="text-copper-300 mt-1 flex-shrink-0" />
                <a
                  href="mailto:contact@elitearchitectu@rediffmail.com"
                  className="text-dark-200 hover:text-copper-300 transition-colors break-all"
                >
                  contact@elitearchitectu@rediffmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Professional Affiliations */}
        <div className="mt-12 pt-8 border-t border-dark-800">
          <h4 className="font-fraunces font-semibold text-center mb-6 text-copper-300">
            Professional Affiliations
          </h4>
          <div className="flex flex-wrap justify-center gap-8">
            {affiliations.map((affiliation) => (
              <div key={affiliation.name} className="text-center">
                <div className="w-16 h-16 rounded-full bg-dark-800 flex items-center justify-center mx-auto mb-2">
                  <span className="font-fraunces font-bold text-copper-300 text-lg">
                    {affiliation.name}
                  </span>
                </div>
                <span className="text-xs text-dark-300 font-sans">{affiliation.full}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-dark-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-dark-300 text-sm font-sans">
            © {new Date().getFullYear()} Elite Architecture Studio. All rights reserved.
          </p>
          <p className="text-dark-400 text-xs font-sans">
            COA Registration: CA/53294/2005
          </p>
        </div>
      </div>
    </footer>
  );
}
