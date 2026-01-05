import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-cadet-900 text-white">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4 text-cadet-100">
              Premium Planning Consultants
            </h3>
            <p className="font-body text-cadet-200 mb-6">
              Creating spaces that blend functionality with aesthetic appeal. Excellence in architecture since 2000.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-cadet-700 flex items-center justify-center hover:bg-cadet-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-cadet-700 flex items-center justify-center hover:bg-cadet-600 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-cadet-700 flex items-center justify-center hover:bg-cadet-600 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-cadet-700 flex items-center justify-center hover:bg-cadet-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-cadet-100">Quick Links</h4>
            <ul className="space-y-3 font-body">
              <li>
                <Link href="/about" className="text-cadet-200 hover:text-cadet-100 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-cadet-200 hover:text-cadet-100 transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-cadet-200 hover:text-cadet-100 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-cadet-200 hover:text-cadet-100 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-cadet-100">Our Services</h4>
            <ul className="space-y-3 font-body text-cadet-200">
              <li>Landscape Architecture</li>
              <li>Healthcare Architecture</li>
              <li>Hospitality Design</li>
              <li>Urban Planning</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-cadet-100">Contact Info</h4>
            <ul className="space-y-4 font-body">
              <li className="flex items-start text-cadet-200">
                <MapPin size={20} className="mr-3 mt-1 flex-shrink-0 text-cadet-400" />
                <span>Karol Bagh, Delhi NCR, India</span>
              </li>
              <li className="flex items-center text-cadet-200">
                <Phone size={20} className="mr-3 flex-shrink-0 text-cadet-400" />
                <span>+91-11-66178643</span>
              </li>
              <li className="flex items-center text-cadet-200">
                <Phone size={20} className="mr-3 flex-shrink-0 text-cadet-400" />
                <span>+91-8729605215</span>
              </li>
              <li className="flex items-center text-cadet-200">
                <Mail size={20} className="mr-3 flex-shrink-0 text-cadet-400" />
                <span className="break-all">contact@premiumplanning@rediffmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cadet-700 mt-12 pt-8 text-center">
          <p className="font-body text-cadet-300">
            &copy; {new Date().getFullYear()} Premium Planning Consultants. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
