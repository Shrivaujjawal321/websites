import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-smoke border-t border-smoke/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <h3 className="font-display text-2xl text-white mb-4 tracking-wider">
              GAURAV KAPOOR
            </h3>
            <p className="font-sans text-sm text-smoke/80">
              Building With Passion
            </p>
            <p className="font-sans text-sm text-smoke/80 mt-2">
              16 years of architectural excellence in Saket
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans text-sm font-semibold text-white mb-4 uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="font-sans text-sm text-smoke/80 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="font-sans text-sm text-smoke/80 hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="font-sans text-sm text-smoke/80 hover:text-white transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-sans text-sm text-smoke/80 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-sans text-sm font-semibold text-white mb-4 uppercase tracking-wide">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-smoke/80 mt-1 flex-shrink-0" />
                <span className="font-sans text-sm text-smoke/80">
                  Saket, Delhi NCR, India
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="text-smoke/80 mt-1 flex-shrink-0" />
                <div className="font-sans text-sm text-smoke/80">
                  <div>+91-11-33383173</div>
                  <div>+91-9961910173</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="text-smoke/80 mt-1 flex-shrink-0" />
                <span className="font-sans text-sm text-smoke/80 break-all">
                  contact@gauravkapoorbui@gmail.com
                </span>
              </li>
            </ul>
          </div>

          {/* Affiliations */}
          <div>
            <h4 className="font-sans text-sm font-semibold text-white mb-4 uppercase tracking-wide">
              Professional Affiliations
            </h4>
            <ul className="space-y-2">
              <li className="font-sans text-sm text-smoke/80">IIID Member</li>
              <li className="font-sans text-sm text-smoke/80">IIA Associate</li>
              <li className="font-sans text-sm text-smoke/80">IGBC Certified</li>
            </ul>
            <div className="mt-4">
              <p className="font-sans text-xs text-smoke/60">
                COA Reg: CA/36599/2000
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-smoke/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-sans text-sm text-smoke/60">
              &copy; {new Date().getFullYear()} Gaurav Kapoor Building Designers. All rights reserved.
            </p>
            <p className="font-sans text-sm text-smoke/60">
              118+ Projects | 87,845 sq.ft Completed
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
