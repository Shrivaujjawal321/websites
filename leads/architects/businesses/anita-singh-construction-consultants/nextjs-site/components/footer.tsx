import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-display font-bold bg-gradient-to-r from-orange-400 to-orange-300 text-transparent bg-clip-text">
              Anita Singh Construction Consultants
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Human-centric design focused on user experience. Creating spaces that inspire and endure.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-display font-semibold mb-4 text-orange-400">Quick Links</h4>
            <ul className="space-y-3">
              {["About", "Services", "Portfolio", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase()}`}
                    className="text-slate-400 hover:text-orange-400 transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-display font-semibold mb-4 text-orange-400">Services</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>Sustainable Architecture</li>
              <li>Hospitality Design</li>
              <li>Healthcare Architecture</li>
              <li>Educational Spaces</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-display font-semibold mb-4 text-orange-400">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <MapPin size={16} className="mt-1 flex-shrink-0 text-orange-400" />
                <span>Shahdara, Delhi NCR, India</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-400">
                <Phone size={16} className="flex-shrink-0 text-orange-400" />
                <a href="tel:+911152667417" className="hover:text-orange-400 transition-colors">
                  +91-11-52667417
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-400">
                <Mail size={16} className="flex-shrink-0 text-orange-400" />
                <a
                  href="mailto:contact@anitasinghconst@hotmail.com"
                  className="hover:text-orange-400 transition-colors break-all"
                >
                  contact@anitasinghconst@hotmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {currentYear} Anita Singh Construction Consultants. All rights reserved.
            </p>
            <p className="text-slate-500 text-sm">
              9 Years of Architectural Excellence | 72+ Projects
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
