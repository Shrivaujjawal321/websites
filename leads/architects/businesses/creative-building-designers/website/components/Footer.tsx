import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const footerLinks = {
  services: [
    { name: "Healthcare Architecture", href: "/services#healthcare" },
    { name: "Landscape Architecture", href: "/services#landscape" },
    { name: "Commercial Design", href: "/services#commercial" },
    { name: "Residential Projects", href: "/services#residential" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
    { name: "Careers", href: "/contact" },
  ],
  contact: [
    { icon: MapPin, text: "Noida Sector 18, India" },
    { icon: Phone, text: "+91 (999) 999-9999" },
    { icon: Mail, text: "info@creativebuilding.com" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-sand-900 text-sand-100">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-gradient-ocean rounded-lg flex items-center justify-center">
                <span className="text-white font-heading text-2xl font-bold">CB</span>
              </div>
              <span className="font-heading text-xl font-bold">
                Creative Building Designers
              </span>
            </div>
            <p className="text-sand-400 text-sm leading-relaxed">
              Sustainable design that respects environment and culture.
              Specializing in Industrial Chic architecture with 8 years of excellence.
            </p>
            <div className="flex space-x-4 pt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-sand-800 hover:bg-ocean-500 flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sand-400 hover:text-ocean-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sand-400 hover:text-ocean-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-4">
              {footerLinks.contact.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <item.icon className="w-5 h-5 text-ocean-400 mt-0.5 flex-shrink-0" />
                  <span className="text-sand-400 text-sm">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-sand-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sand-400 text-sm">
              © {currentYear} Creative Building Designers. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="#" className="text-sand-400 hover:text-ocean-400 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sand-400 hover:text-ocean-400 text-sm transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-sand-400 hover:text-ocean-400 text-sm transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
