import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-dark-950 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="font-heading text-2xl font-bold text-sky mb-4">
              Karan Mehta Interior Architects
            </h3>
            <p className="font-body text-sky-200 mb-4">
              Timeless architecture rooted in contextual sensitivity
            </p>
            <div className="space-y-2 font-body text-sky-200">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-azure" />
                <span>Defence Colony, Delhi NCR, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 flex-shrink-0 text-azure" />
                <span>+91-11-37235692</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 flex-shrink-0 text-azure" />
                <span>contact@karanmehtainter@outlook.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold text-sky mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body">
              <li>
                <Link href="/about" className="text-sky-200 hover:text-azure transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sky-200 hover:text-azure transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-sky-200 hover:text-azure transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sky-200 hover:text-azure transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold text-sky mb-4">Services</h4>
            <ul className="space-y-2 font-body text-sky-200">
              <li>Interior Architecture</li>
              <li>Landscape Architecture</li>
              <li>Heritage Conservation</li>
              <li>Commercial Spaces</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-sky/20 mt-8 pt-8 text-center font-body text-sky-200">
          <p>&copy; 2025 Karan Mehta Interior Architects. All rights reserved.</p>
          <p className="mt-2 text-sm">
            <span className="text-azure">56+</span> Completed Projects |{" "}
            <span className="text-azure">11</span> Years Experience |{" "}
            <span className="text-azure">9</span> Team Members
          </p>
        </div>
      </div>
    </footer>
  );
}
