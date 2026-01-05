import Link from "next/link";
import { Phone, Mail, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-raisin-dark border-t border-raisin-light/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-lora font-bold text-gold mb-4">
              Saket Design Consultancy
            </h3>
            <p className="text-cream/80 mb-4 font-barlow">
              With 19 years of architectural excellence in South Extension, we transform visions into iconic structures through human-centric design.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-cream hover:text-gold transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-cream hover:text-gold transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-cream hover:text-gold transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-lora font-semibold text-gold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 font-barlow">
              <li>
                <Link href="/about" className="text-cream/80 hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-cream/80 hover:text-gold transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-cream/80 hover:text-gold transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-cream/80 hover:text-gold transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-lora font-semibold text-gold mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 font-barlow">
              <li className="flex items-start space-x-2 text-cream/80">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>South Extension, Delhi NCR</span>
              </li>
              <li className="flex items-start space-x-2 text-cream/80">
                <Phone size={18} className="mt-1 flex-shrink-0" />
                <div>
                  <div>+91-11-63727239</div>
                  <div>+91-8884470985</div>
                </div>
              </li>
              <li className="flex items-start space-x-2 text-cream/80">
                <Mail size={18} className="mt-1 flex-shrink-0" />
                <span className="break-all">contact@saketdesigncons@yahoo.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Professional Affiliations */}
        <div className="mt-8 pt-8 border-t border-raisin-light/20">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-cream/60 text-sm font-barlow mb-4 md:mb-0">
              <p>Council of Architecture Registration: CA/46537/2014</p>
              <p className="mt-1">Member: IIA | IIID | IGBC</p>
            </div>
            <div className="text-cream/60 text-sm font-barlow">
              © {new Date().getFullYear()} Saket Design Consultancy. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
