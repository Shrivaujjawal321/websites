import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold font-serif text-primary">Anita Mehta Design Associates</h3>
            <p className="text-gray-300 leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal for over 20 years.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 font-serif">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-300 hover:text-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 font-serif">Services</h4>
            <ul className="space-y-3">
              <li className="text-gray-300">Interior Architecture</li>
              <li className="text-gray-300">Educational Spaces</li>
              <li className="text-gray-300">Urban Planning</li>
              <li className="text-gray-300">Sustainable Architecture</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 font-serif">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-300">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary" />
                <span>Chanakyapuri, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Phone className="w-5 h-5 flex-shrink-0 text-primary" />
                <span>+91-11-53099039</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Mail className="w-5 h-5 flex-shrink-0 text-primary" />
                <span>contact@anitamehtadesig@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 text-center">
          <p className="text-gray-400">
            &copy; {currentYear} Anita Mehta Design Associates. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
