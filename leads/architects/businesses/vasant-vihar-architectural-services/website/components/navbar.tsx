"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const links = [{href: "/", label: "Home"}, {href: "/about", label: "About"}, {href: "/services", label: "Services"}, {href: "/portfolio", label: "Portfolio"}, {href: "/contact", label: "Contact"}];
  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50 border-b border-bole-200/20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="text-2xl font-cardo font-bold text-bole-700">Vasant Vihar</Link>
          <div className="hidden md:flex items-center gap-8">
            {links.map(link => (<Link key={link.href} href={link.href} className="font-fira text-bole-800 hover:text-bole-500 transition-colors">{link.label}</Link>))}
            <Link href="/contact" className="bg-bole-600 text-white px-6 py-2 rounded-md hover:bg-bole-700 transition-colors font-fira">Get Started</Link>
          </div>
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-bole-700"><Menu className={isOpen ? "hidden" : "block"} /><X className={isOpen ? "block" : "hidden"} /></button>
        </div>
      </div>
      <AnimatePresence>{isOpen && (<motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-white border-t border-bole-200/20"><div className="container mx-auto px-4 py-4 flex flex-col gap-4">{links.map(link => (<Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="font-fira text-bole-800 hover:text-bole-500 py-2">{link.label}</Link>))}<Link href="/contact" onClick={() => setIsOpen(false)} className="bg-bole-600 text-white px-6 py-2 rounded-md hover:bg-bole-700 transition-colors font-fira text-center">Get Started</Link></div></motion.div>)}</AnimatePresence>
    </nav>
  );
}