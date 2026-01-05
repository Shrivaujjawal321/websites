import Link from 'next/link';
import { Building2, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-fuchsia-950 to-magenta-950 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Building2 className="w-8 h-8 text-fuchsia-400" />
              <h3 className="text-xl font-display font-bold">Arjun Malhotra</h3>
            </div>
            <p className="font-body text-sm text-gray-300">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body text-sm">
              <li><Link href="/about/" className="text-gray-300 hover:text-fuchsia-400 transition-colors">About Us</Link></li>
              <li><Link href="/services/" className="text-gray-300 hover:text-fuchsia-400 transition-colors">Services</Link></li>
              <li><Link href="/portfolio/" className="text-gray-300 hover:text-fuchsia-400 transition-colors">Portfolio</Link></li>
              <li><Link href="/contact/" className="text-gray-300 hover:text-fuchsia-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2 font-body text-sm text-gray-300">
              <li>Urban Planning</li>
              <li>Healthcare Architecture</li>
              <li>Residential Design</li>
              <li>Commercial Projects</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3 font-body text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-fuchsia-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300">Civil Lines, Delhi NCR, India</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-fuchsia-400 flex-shrink-0" />
                <span className="text-gray-300">+91-11-36435435</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-fuchsia-400 flex-shrink-0" />
                <span className="text-gray-300">contact@arjunmalhotrapl@hotmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-fuchsia-900/30 mt-12 pt-8 text-center">
          <p className="font-body text-sm text-gray-400">
            &copy; 2025 Arjun Malhotra Planning Consultants. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
