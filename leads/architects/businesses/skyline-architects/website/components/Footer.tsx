import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-900 text-charcoal-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-typewriter font-bold text-white">
              Skyline Architects
            </h3>
            <p className="text-charcoal-300 text-sm leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal.
              14 years of architectural excellence in South Extension.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-typewriter font-semibold text-white">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-charcoal-300 hover:text-white transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-charcoal-300 hover:text-white transition-colors text-sm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-charcoal-300 hover:text-white transition-colors text-sm"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-charcoal-300 hover:text-white transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-typewriter font-semibold text-white">
              Our Services
            </h4>
            <ul className="space-y-2 text-sm text-charcoal-300">
              <li>Commercial Spaces</li>
              <li>Hospitality Design</li>
              <li>Educational Spaces</li>
              <li>3D Visualizations</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-typewriter font-semibold text-white">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-charcoal-300">
                <MapPin className="h-5 w-5 text-charcoal-400 flex-shrink-0 mt-0.5" />
                <span>South Extension, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-charcoal-300">
                <Phone className="h-5 w-5 text-charcoal-400 flex-shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+911137491087" className="hover:text-white transition-colors">
                    +91-11-37491087
                  </a>
                  <a href="tel:+918890770762" className="hover:text-white transition-colors">
                    +91-8890770762
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3 text-sm text-charcoal-300">
                <Mail className="h-5 w-5 text-charcoal-400 flex-shrink-0" />
                <a
                  href="mailto:contact@skylinearchitec@outlook.com"
                  className="hover:text-white transition-colors break-all"
                >
                  contact@skylinearchitec@outlook.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-charcoal-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-charcoal-400">
              &copy; {currentYear} Skyline Architects. All rights reserved.
            </p>
            <p className="text-sm text-charcoal-400">
              123+ Projects Delivered | 13 Team Members | 14 Years Experience
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
