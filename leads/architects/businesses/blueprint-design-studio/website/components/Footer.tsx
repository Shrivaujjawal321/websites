import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-stone-800 text-stone-100">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-xl font-cormorant font-bold mb-4 text-bronze-400">
              Blueprint Design Studio
            </h4>
            <p className="text-stone-300 font-karla">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </div>

          <div>
            <h4 className="text-xl font-cormorant font-bold mb-4 text-bronze-400">
              Quick Links
            </h4>
            <ul className="space-y-2 font-karla">
              <li>
                <Link
                  href="/about"
                  className="text-stone-300 hover:text-bronze-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-stone-300 hover:text-bronze-400 transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-stone-300 hover:text-bronze-400 transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-stone-300 hover:text-bronze-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-cormorant font-bold mb-4 text-bronze-400">
              Contact
            </h4>
            <ul className="space-y-2 font-karla text-stone-300">
              <li>Vasant Vihar, Delhi NCR</li>
              <li>+91-11-61989362</li>
              <li>info@blueprintdesign.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-700 mt-8 pt-8 text-center">
          <p className="text-stone-400 font-karla">
            &copy; 2025 Blueprint Design Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
