import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-purple-900 text-slate-purple-50">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 font-sora text-white">
              Defence Colony Urban Designers
            </h3>
            <p className="text-slate-purple-200 mb-4 font-mulish">
              Shaping Spaces, Shaping Lives. 14 years of architectural excellence in Connaught Place.
            </p>
            <div className="flex flex-col space-y-2 text-slate-purple-200">
              <div className="flex items-center space-x-2">
                <MapPin size={18} />
                <span className="font-mulish">Connaught Place, Delhi NCR</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={18} />
                <span className="font-mulish">+91-8849036576</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={18} />
                <span className="font-mulish">contact@defencecolonyur@rediffmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 font-sora text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-slate-purple-200 hover:text-amethyst-300 transition-colors font-mulish"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-slate-purple-200 hover:text-amethyst-300 transition-colors font-mulish"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-slate-purple-200 hover:text-amethyst-300 transition-colors font-mulish"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-purple-200 hover:text-amethyst-300 transition-colors font-mulish"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 font-sora text-white">Services</h4>
            <ul className="space-y-2 text-slate-purple-200 font-mulish">
              <li>Hospitality Design</li>
              <li>Sustainable Architecture</li>
              <li>Commercial Spaces</li>
              <li>Healthcare Architecture</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-purple-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-purple-300 text-sm font-mulish">
              &copy; {currentYear} Defence Colony Urban Designers. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <p className="text-slate-purple-300 text-sm font-mulish">
                IIA Member | IGBC Certified
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
