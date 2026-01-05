"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle, Award, Users, Building2 } from "lucide-react";
import { Vortex } from "@/components/ui/vortex";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Vortex
          backgroundColor="#FFFEF7"
          rangeY={800}
          particleCount={500}
          baseHue={15}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <div className="max-w-5xl mx-auto text-center pt-20">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-copper-900 mb-6"
            >
              Shweta Reddy Urban Designers
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl lg:text-3xl text-gray-700 mb-8 max-w-3xl mx-auto"
            >
              Sustainable design that respects environment and culture
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                href="/portfolio"
                className="group bg-copper-600 text-white px-8 py-4 rounded-full hover:bg-copper-700 transition-all hover:shadow-xl hover:scale-105 flex items-center gap-2 text-lg font-semibold"
              >
                View Our Work
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="bg-white text-copper-600 px-8 py-4 rounded-full border-2 border-copper-600 hover:bg-copper-50 transition-all hover:shadow-xl hover:scale-105 text-lg font-semibold"
              >
                Get Started
              </Link>
            </motion.div>
          </div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-copper-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-heading font-bold mb-2">25+</div>
              <div className="text-copper-100">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading font-bold mb-2">150+</div>
              <div className="text-copper-100">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading font-bold mb-2">40+</div>
              <div className="text-copper-100">Awards Won</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading font-bold mb-2">95%</div>
              <div className="text-copper-100">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-copper-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard
              title="Landscape Architecture"
              description="Creating harmonious outdoor spaces that blend nature with design"
              icon={<Building2 className="w-8 h-8" />}
            />
            <ServiceCard
              title="Urban Planning"
              description="Designing sustainable and livable urban environments"
              icon={<Users className="w-8 h-8" />}
            />
            <ServiceCard
              title="Commercial Spaces"
              description="Modern commercial designs that inspire productivity"
              icon={<Award className="w-8 h-8" />}
            />
            <ServiceCard
              title="Educational Spaces"
              description="Learning environments that foster growth and creativity"
              icon={<CheckCircle className="w-8 h-8" />}
            />
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-copper-600 text-white px-8 py-4 rounded-full hover:bg-copper-700 transition-all hover:shadow-xl hover:scale-105 text-lg font-semibold"
            >
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-copper-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              title="Urban Innovation Center"
              category="Commercial"
              year="2024"
              image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop"
            />
            <ProjectCard
              title="Green Valley Residence"
              category="Residential"
              year="2024"
              image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop"
            />
            <ProjectCard
              title="Modern Education Hub"
              category="Educational"
              year="2023"
              image="https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop"
            />
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-copper-600 text-white px-8 py-4 rounded-full hover:bg-copper-700 transition-all hover:shadow-xl hover:scale-105 text-lg font-semibold"
            >
              View All Projects
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-copper-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 text-copper-100">
            Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-copper-800 px-8 py-4 rounded-full hover:bg-gray-100 transition-all hover:shadow-xl hover:scale-105 text-lg font-semibold"
            >
              Schedule Consultation
            </Link>
            <a
              href="tel:+919999999999"
              className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-copper-800 transition-all text-lg font-semibold"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function ServiceCard({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-gray-200 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-6 relative h-80 rounded-xl overflow-hidden bg-white hover:shadow-2xl transition-shadow"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-copper-600"
              colors={[[203, 109, 81]]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center">
        <div className="text-center group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200 w-full mx-auto flex items-center justify-center text-copper-600">
          {icon}
        </div>
        <h3 className="text-xl font-heading font-bold opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-white mt-4 group-hover/canvas-card:-translate-y-2 transition duration-200">
          {title}
        </h3>
        <p className="text-sm opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-white mt-2 group-hover/canvas-card:-translate-y-2 transition duration-200">
          {description}
        </p>
      </div>
    </div>
  );
}

function ProjectCard({ title, category, year, image }: { title: string; category: string; year: string; image: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-heading font-bold text-copper-900 mb-2">{title}</h3>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-copper-100 text-copper-800 rounded-full text-sm font-medium">
            {category}
          </span>
          <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
            {year}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
