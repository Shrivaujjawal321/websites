import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-sapphire-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h4 className="font-lora text-xl font-bold mb-4">Canvas Design Studio</h4>
            <p className="text-sapphire-200 leading-relaxed">
              Human-centric design focused on user experience. Creating spaces that inspire, function flawlessly, and stand the test of time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-lora text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sapphire-200 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sapphire-200 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-sapphire-200 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sapphire-200 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-lora text-xl font-bold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sapphire-300 mt-0.5 flex-shrink-0" />
                <span className="text-sapphire-200">Vasant Vihar, Delhi NCR</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sapphire-300 mt-0.5 flex-shrink-0" />
                <span className="text-sapphire-200">+91-11-59421574</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-sapphire-300 mt-0.5 flex-shrink-0" />
                <span className="text-sapphire-200">info@canvasdesignstu.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sapphire-800 mt-8 pt-8 text-center">
          <p className="text-sapphire-300">
            &copy; 2025 Canvas Design Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
