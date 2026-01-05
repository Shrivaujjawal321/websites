"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Palette, TreePine, Hotel, ArrowRight, CheckCircle2 } from "lucide-react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { BackgroundPaths } from "@/components/ui/background-paths";

const services = [
  {
    title: "Educational Spaces",
    description: "Innovative learning environments that inspire and educate",
    icon: Building2,
    colors: [[215, 59, 62], [168, 44, 47]] as number[][],
  },
  {
    title: "Landscape Architecture",
    description: "Harmonious outdoor spaces that blend nature and design",
    icon: TreePine,
    colors: [[168, 44, 47], [126, 33, 35]] as number[][],
  },
  {
    title: "Hospitality Design",
    description: "Welcoming spaces that create memorable experiences",
    icon: Hotel,
    colors: [[215, 59, 62], [229, 107, 109]] as number[][],
  },
  {
    title: "Urban Planning",
    description: "Strategic development for sustainable communities",
    icon: Palette,
    colors: [[126, 33, 35], [215, 59, 62]] as number[][],
  },
];

const teamMembers = [
  {
    id: 1,
    name: "Sunita Verma",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Design Team Lead",
    designation: "Senior Designer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Project Manager",
    designation: "Operations Head",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Urban Planner",
    designation: "Planning Specialist",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
];

const stats = [
  { value: "66+", label: "Projects Completed" },
  { value: "13", label: "Years Experience" },
  { value: "11", label: "Team Members" },
  { value: "95%", label: "Client Satisfaction" },
];

const projects = [
  {
    title: "Modern Educational Complex",
    category: "Educational Spaces",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
  },
  {
    title: "Luxury Resort Design",
    category: "Hospitality Design",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
  },
  {
    title: "Urban Park Development",
    category: "Landscape Architecture",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop",
  },
];

export default function HomePage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Paths */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 to-white">
        <div className="absolute inset-0 opacity-30">
          <BackgroundPaths title="Design Excellence" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-arvo mb-6 text-transparent bg-clip-text bg-gradient-to-r from-jasper-700 via-jasper-600 to-jasper-500">
              Sunita Verma
              <br />
              Design & Build
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 mb-8 max-w-3xl mx-auto font-lato">
              Transforming Spaces with Human-Centric Design
            </p>
            <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto font-lato">
              13 years of architectural excellence in Vasant Kunj, Delhi NCR
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/portfolio"
                className="bg-jasper-600 text-white px-8 py-4 rounded-lg hover:bg-jasper-700 transition-all font-lato font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                View Our Work
              </Link>
              <Link
                href="/contact"
                className="border-2 border-jasper-600 text-jasper-700 px-8 py-4 rounded-lg hover:bg-jasper-50 transition-all font-lato font-semibold text-lg"
              >
                Start Your Project
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-lato">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <div
                key={service.title}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative border border-gray-200 rounded-xl overflow-hidden group h-80 bg-white shadow-sm hover:shadow-xl transition-shadow"
              >
                <AnimatePresence>
                  {hoveredIndex === idx && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0"
                    >
                      <CanvasRevealEffect
                        animationSpeed={3}
                        containerClassName="bg-jasper-600"
                        colors={service.colors}
                        dotSize={2}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="relative z-20 h-full flex flex-col items-center justify-center p-6 text-center">
                  <service.icon className="h-16 w-16 text-jasper-600 mb-4 group-hover:text-white transition-colors" />
                  <h3 className="text-xl font-bold font-arvo mb-2 group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-white/90 transition-colors font-lato">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-jasper-700 hover:text-jasper-600 font-lato font-semibold text-lg"
            >
              Explore All Services <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-jasper-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-bold font-arvo mb-2">
                  {stat.value}
                </div>
                <div className="text-jasper-100 font-lato text-lg">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo text-gray-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-lato">
              Explore our portfolio of award-winning designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="text-sm text-jasper-300 mb-2 font-lato">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-bold font-arvo">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-jasper-600 text-white px-8 py-4 rounded-lg hover:bg-jasper-700 transition-all font-lato font-semibold text-lg shadow-lg"
            >
              View All Projects <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltip */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-lato mb-8">
              11 dedicated professionals bringing your vision to life
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-jasper-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo text-gray-900 mb-4">
              Why Choose Us
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              "13 years of proven excellence",
              "66+ successful projects",
              "Human-centric design approach",
              "Expert team of 11 professionals",
              "Based in Vasant Kunj, Delhi NCR",
              "95% client satisfaction rate",
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2 className="h-6 w-6 text-jasper-600 flex-shrink-0 mt-1" />
                <span className="text-gray-700 font-lato text-lg">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-jasper-700 via-jasper-600 to-jasper-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-jasper-100 mb-8 max-w-2xl mx-auto font-lato">
              Let's collaborate to bring your architectural vision to life
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-jasper-700 px-8 py-4 rounded-lg hover:bg-gray-100 transition-all font-lato font-semibold text-lg shadow-lg"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911172504667"
                className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white/10 transition-all font-lato font-semibold text-lg"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
