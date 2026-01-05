"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Heart, Lightbulb, Users, Award, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

const services = [
  {
    title: "Heritage Conservation",
    description: "Preserving architectural history with modern expertise and deep respect for cultural heritage.",
    icon: Building2,
  },
  {
    title: "Hospitality Design",
    description: "Creating memorable spaces that blend functionality with exceptional guest experiences.",
    icon: Heart,
  },
  {
    title: "Healthcare Architecture",
    description: "Designing healing environments that prioritize patient comfort and operational efficiency.",
    icon: Lightbulb,
  },
];

const stats = [
  { value: "65+", label: "Projects Completed" },
  { value: "25", label: "Years Experience" },
  { value: "11", label: "Team Members" },
  { value: "95%", label: "Client Satisfaction" },
];

const teamMembers = [
  {
    id: 1,
    name: "Pooja Arora",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    designation: "Senior Architect",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Priya Sharma",
    designation: "Design Lead",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Amit Singh",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop",
  },
];

const projects = [
  {
    title: "Heritage Villa Restoration",
    category: "Heritage Conservation",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    year: "2024",
  },
  {
    title: "Boutique Hotel Design",
    category: "Hospitality Design",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
  year: "2024",
  },
  {
    title: "Modern Healthcare Facility",
    category: "Healthcare Architecture",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    year: "2023",
  },
];

export default function HomePage() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section with Pulse Beams Effect */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-carmine-50 via-white to-carmine-50">
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-carmine-100 rounded-full opacity-10 blur-3xl"></div>
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-carmine-200 rounded-full opacity-10 blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-carmine-900 mb-6 leading-tight">
              Pooja Arora
              <br />
              <span className="text-carmine-600">Planning Studio</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-sans mb-12 max-w-3xl mx-auto">
              Timeless architecture rooted in contextual sensitivity
            </p>

            {/* Team Members with Animated Tooltip */}
            <div className="flex justify-center mb-12">
              <AnimatedTooltip items={teamMembers} />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/portfolio"
                className="group bg-carmine-800 text-white px-8 py-4 rounded-full hover:bg-carmine-900 transition-all duration-300 font-sans font-semibold shadow-xl hover:shadow-2xl flex items-center gap-2"
              >
                View Our Work
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="bg-white text-carmine-800 px-8 py-4 rounded-full border-2 border-carmine-800 hover:bg-carmine-50 transition-all duration-300 font-sans font-semibold shadow-lg"
              >
                Schedule Consultation
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        >
          <div className="w-6 h-10 border-2 border-carmine-800 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-carmine-800 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-carmine-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-serif font-bold mb-2">{stat.value}</div>
                <div className="text-carmine-200 font-sans">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-carmine-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 font-sans max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className="group relative border-2 border-carmine-100 rounded-2xl overflow-hidden h-[400px] cursor-pointer"
                >
                  <AnimatePresence>
                    {hoveredCard === index && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0"
                      >
                        <CanvasRevealEffect
                          animationSpeed={3}
                          containerClassName="bg-carmine-900"
                          colors={[
                            [150, 0, 24],
                            [92, 0, 14],
                          ]}
                          dotSize={2}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="relative z-20 h-full flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-16 h-16 bg-carmine-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-white transition-colors">
                      <Icon className="w-8 h-8 text-carmine-800 group-hover:text-carmine-800" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-carmine-900 group-hover:text-white mb-4 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 group-hover:text-carmine-100 font-sans transition-colors">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-carmine-800 hover:text-carmine-900 font-sans font-semibold text-lg group"
            >
              Explore All Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-gradient-to-br from-carmine-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-carmine-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 font-sans max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-carmine-900 via-carmine-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-sm font-sans text-carmine-200 mb-2">{project.category}</div>
                  <h3 className="text-2xl font-serif font-bold mb-2">{project.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-carmine-200">
                    <Award className="w-4 h-4" />
                    <span>{project.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="bg-carmine-800 text-white px-8 py-4 rounded-full hover:bg-carmine-900 transition-all duration-300 font-sans font-semibold shadow-xl inline-flex items-center gap-2"
            >
              View All Projects
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-carmine-900 via-carmine-800 to-carmine-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-carmine-100 font-sans mb-12 max-w-2xl mx-auto">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-carmine-800 px-8 py-4 rounded-full hover:bg-carmine-50 transition-all duration-300 font-sans font-semibold shadow-xl"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911172156383"
                className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-carmine-800 transition-all duration-300 font-sans font-semibold"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
