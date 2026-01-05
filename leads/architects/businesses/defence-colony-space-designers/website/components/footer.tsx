import React from "react";
import Link from "next/link";
import { Building2, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-text text-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Building2 className="text-accent-bronze" size={32} />
              <div className="text-xl font-playfair font-bold">
                Defence Colony Space Designers
              </div>
            </div>
            <p className="text-warm-white/80 font-worksans text-sm mb-4 max-w-md">
              With 20 years of architectural excellence in South Extension, we
              transform visions into iconic structures through sustainable
              design that respects environment and culture.
            </p>
            <div className="flex space-x-4">
              <div className="text-xs font-worksans text-warm-white/60">
                <div>IGBC Certified</div>
                <div className="mt-1">IIA Member</div>
                <div className="mt-1">CA/38887/2000</div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair font-semibold text-lg mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 font-worksans text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-warm-white/80 hover:text-accent-bronze transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-warm-white/80 hover:text-accent-bronze transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-warm-white/80 hover:text-accent-bronze transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-warm-white/80 hover:text-accent-bronze transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-playfair font-semibold text-lg mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 font-worksans text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="text-accent-bronze mt-1" size={16} />
                <span className="text-warm-white/80">
                  South Extension
                  <br />
                  Delhi NCR, India
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="text-accent-bronze" size={16} />
                <a
                  href="tel:+911135856449"
                  className="text-warm-white/80 hover:text-accent-bronze transition-colors"
                >
                  +91-11-35856449
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="text-accent-bronze" size={16} />
                <a
                  href="tel:+919894090773"
                  className="text-warm-white/80 hover:text-accent-bronze transition-colors"
                >
                  +91-9894090773
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="text-accent-bronze" size={16} />
                <a
                  href="mailto:contact@defencecolonysp@gmail.com"
                  className="text-warm-white/80 hover:text-accent-bronze transition-colors text-xs"
                >
                  contact@defencecolonysp@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-warm-white/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-warm-white/60 font-worksans text-xs">
              &copy; {new Date().getFullYear()} Defence Colony Space Designers.
              All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <span className="text-warm-white/60 font-worksans text-xs">
                148+ Projects Completed
              </span>
              <span className="text-warm-white/60 font-worksans text-xs">
                20 Years Experience
              </span>
              <span className="text-warm-white/60 font-worksans text-xs">
                87,622 sq.ft Designed
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
