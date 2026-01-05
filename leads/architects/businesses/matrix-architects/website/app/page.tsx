"use client";

import Link from "next/link";
import { Boxes } from "@/components/ui/background-boxes";
import { Building2, Leaf, Home, MapPin, Award, Users, Briefcase, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <>
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark">
        {/* Background Boxes */}
        <div className="absolute inset-0 w-full h-full bg-dark z-0">
          <Boxes />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 w-full h-full bg-dark z-10 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading text-platinum mb-6"
          >
            Matrix Architects
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-silver mb-8 max-w-3xl mx-auto"
          >
            Transforming Spaces with Sustainable Green Architecture Design
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/portfolio"
              className="px-8 py-4 bg-platinum text-dark font-heading text-lg rounded-sm hover:bg-silver transition-colors"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border-2 border-platinum text-platinum font-heading text-lg rounded-sm hover:bg-platinum/10 transition-colors"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark-700 border-y border-platinum/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-heading text-platinum mb-2">131+</div>
              <div className="text-silver">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading text-platinum mb-2">14</div>
              <div className="text-silver">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading text-platinum mb-2">13</div>
              <div className="text-silver">Team Members</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading text-platinum mb-2">95%</div>
              <div className="text-silver">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading text-platinum mb-4">
              Our Services
            </h2>
            <p className="text-lg text-silver max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Landscape Architecture */}
            <div className="group bg-dark-700 border border-platinum/10 p-8 rounded-sm hover:border-platinum/30 transition-all duration-300">
              <div className="w-16 h-16 bg-platinum/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-platinum/20 transition-colors">
                <Leaf className="text-platinum" size={32} />
              </div>
              <h3 className="text-xl font-heading text-platinum mb-3">
                Landscape Architecture
              </h3>
              <p className="text-silver text-sm">
                Professional landscape architecture services delivered with expertise and innovation.
              </p>
            </div>

            {/* Heritage Conservation */}
            <div className="group bg-dark-700 border border-platinum/10 p-8 rounded-sm hover:border-platinum/30 transition-all duration-300">
              <div className="w-16 h-16 bg-platinum/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-platinum/20 transition-colors">
                <Building2 className="text-platinum" size={32} />
              </div>
              <h3 className="text-xl font-heading text-platinum mb-3">
                Heritage Conservation
              </h3>
              <p className="text-silver text-sm">
                Expert heritage conservation services preserving architectural legacy.
              </p>
            </div>

            {/* Residential Design */}
            <div className="group bg-dark-700 border border-platinum/10 p-8 rounded-sm hover:border-platinum/30 transition-all duration-300">
              <div className="w-16 h-16 bg-platinum/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-platinum/20 transition-colors">
                <Home className="text-platinum" size={32} />
              </div>
              <h3 className="text-xl font-heading text-platinum mb-3">
                Residential Design
              </h3>
              <p className="text-silver text-sm">
                Creating beautiful, functional living spaces that feel like home.
              </p>
            </div>

            {/* Urban Planning */}
            <div className="group bg-dark-700 border border-platinum/10 p-8 rounded-sm hover:border-platinum/30 transition-all duration-300">
              <div className="w-16 h-16 bg-platinum/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-platinum/20 transition-colors">
                <MapPin className="text-platinum" size={32} />
              </div>
              <h3 className="text-xl font-heading text-platinum mb-3">
                Urban Planning
              </h3>
              <p className="text-silver text-sm">
                Strategic urban planning solutions for sustainable city development.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block px-8 py-4 border-2 border-platinum text-platinum font-heading text-lg rounded-sm hover:bg-platinum/10 transition-colors"
            >
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading text-platinum mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-silver max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <div className="group bg-dark border border-platinum/10 rounded-sm overflow-hidden hover:border-platinum/30 transition-all duration-300">
              <div className="h-64 bg-platinum/5 flex items-center justify-center">
                <Building2 className="text-platinum/20" size={80} />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading text-platinum mb-2">
                  Commercial Excellence
                </h3>
                <p className="text-silver text-sm mb-4">
                  Modern commercial space with sustainable design principles
                </p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-platinum/10 text-platinum text-xs rounded-sm">
                    Commercial
                  </span>
                  <span className="px-3 py-1 bg-platinum/10 text-platinum text-xs rounded-sm">
                    2024
                  </span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group bg-dark border border-platinum/10 rounded-sm overflow-hidden hover:border-platinum/30 transition-all duration-300">
              <div className="h-64 bg-platinum/5 flex items-center justify-center">
                <Home className="text-platinum/20" size={80} />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading text-platinum mb-2">
                  Residential Harmony
                </h3>
                <p className="text-silver text-sm mb-4">
                  Luxurious family home blending comfort with elegance
                </p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-platinum/10 text-platinum text-xs rounded-sm">
                    Residential
                  </span>
                  <span className="px-3 py-1 bg-platinum/10 text-platinum text-xs rounded-sm">
                    2024
                  </span>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="group bg-dark border border-platinum/10 rounded-sm overflow-hidden hover:border-platinum/30 transition-all duration-300">
              <div className="h-64 bg-platinum/5 flex items-center justify-center">
                <MapPin className="text-platinum/20" size={80} />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading text-platinum mb-2">
                  Urban Innovation
                </h3>
                <p className="text-silver text-sm mb-4">
                  Contemporary urban development with smart integration
                </p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-platinum/10 text-platinum text-xs rounded-sm">
                    Mixed Use
                  </span>
                  <span className="px-3 py-1 bg-platinum/10 text-platinum text-xs rounded-sm">
                    2023
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-block px-8 py-4 bg-platinum text-dark font-heading text-lg rounded-sm hover:bg-silver transition-colors"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark border-t border-platinum/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading text-platinum mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-silver mb-8">
            Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-platinum text-dark font-heading text-lg rounded-sm hover:bg-silver transition-colors"
            >
              Schedule Consultation
            </Link>
            <a
              href="tel:+911131091170"
              className="px-8 py-4 border-2 border-platinum text-platinum font-heading text-lg rounded-sm hover:bg-platinum/10 transition-colors"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
