import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-bole-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-cardo font-bold mb-4">Vasant Vihar Architectural Services</h3>
            <p className="font-fira text-clay-light mb-4">Innovative solutions for modern living challenges</p>
            <p className="font-fira text-clay-light">18 years of architectural excellence</p>
          </div>
          <div>
            <h4 className="text-lg font-cardo font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-fira">
              <li><Link href="/about" className="text-clay-light hover:text-terracotta-light transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-clay-light hover:text-terracotta-light transition-colors">Services</Link></li>
              <li><Link href="/portfolio" className="text-clay-light hover:text-terracotta-light transition-colors">Portfolio</Link></li>
              <li><Link href="/contact" className="text-clay-light hover:text-terracotta-light transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-cardo font-bold mb-4">Contact</h4>
            <ul className="space-y-3 font-fira">
              <li className="flex items-center gap-2 text-clay-light"><MapPin className="w-4 h-4" /><span>Janakpuri, Delhi NCR</span></li>
              <li className="flex items-center gap-2 text-clay-light"><Phone className="w-4 h-4" /><span>+91-11-78642888</span></li>
              <li className="flex items-center gap-2 text-clay-light"><Mail className="w-4 h-4" /><span>info@vasantvihararch.com</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-bole-600 mt-8 pt-8 text-center font-fira text-clay-light">
          <p>&copy; 2025 Vasant Vihar Architectural Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}