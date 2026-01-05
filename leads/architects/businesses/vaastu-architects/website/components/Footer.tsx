"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary-dark border-t border-falu-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h4 className="text-2xl font-heading font-bold text-white mb-4">
              Vaastu Architects
            </h4>
            <p className="text-falu-200 font-body">
              Innovative solutions for modern living challenges
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-falu-200 hover:text-white transition-colors font-body"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-falu-200 hover:text-white transition-colors font-body"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-falu-200 hover:text-white transition-colors font-body"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-falu-200 hover:text-white transition-colors font-body"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-white mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-falu-200 font-body">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <span>Paschim Vihar, Delhi NCR</span>
              </li>
              <li className="flex items-center gap-3 text-falu-200 font-body">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+911185918309" className="hover:text-white transition-colors">
                  +91-11-85918309
                </a>
              </li>
              <li className="flex items-center gap-3 text-falu-200 font-body">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:info@vaastuarchitect.com" className="hover:text-white transition-colors">
                  info@vaastuarchitect.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-falu-800 text-center">
          <p className="text-falu-200 font-body">
            &copy; 2025 Vaastu Architects. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
