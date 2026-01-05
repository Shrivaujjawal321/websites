import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary-800 text-primary-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold font-rokkitt mb-4">
              Manish Reddy Planning Consultants
            </h3>
            <p className="text-primary-100 font-oxygen mb-4">
              Sustainable design that respects environment and culture
            </p>
            <p className="text-sm text-primary-200">
              25 years of architectural excellence in Greater Kailash
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold font-rokkitt mb-4">Quick Links</h4>
            <ul className="space-y-2 font-oxygen">
              <li>
                <Link href="/about" className="text-primary-100 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-primary-100 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-primary-100 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-primary-100 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold font-rokkitt mb-4">Services</h4>
            <ul className="space-y-2 font-oxygen text-primary-100">
              <li>Hospitality Design</li>
              <li>Healthcare Architecture</li>
              <li>Educational Spaces</li>
              <li>Sustainable Design</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold font-rokkitt mb-4">Contact Us</h4>
            <ul className="space-y-3 font-oxygen">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-primary-300 mt-0.5 flex-shrink-0" />
                <span className="text-primary-100">Greater Kailash, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary-300 flex-shrink-0" />
                <a href="tel:+911185486490" className="text-primary-100 hover:text-white transition-colors">
                  +91-11-85486490
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary-300 flex-shrink-0" />
                <a href="mailto:info@manishreddyplan.com" className="text-primary-100 hover:text-white transition-colors">
                  info@manishreddyplan.com
                </a>
              </li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-primary-100 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-100 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-100 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-700 mt-8 pt-8 text-center">
          <p className="text-primary-200 font-oxygen text-sm">
            &copy; 2025 Manish Reddy Planning Consultants. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
