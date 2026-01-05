"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Award, Users, Building2, CheckCircle2 } from "lucide-react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";

export default function Home() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise and attention to detail.",
      colors: [[50, 205, 50], [127, 255, 0]] as number[][],
    },
    {
      id: 2,
      title: "Interior Architecture",
      description: "Professional interior architecture services delivered with expertise and attention to detail.",
      colors: [[50, 205, 50]] as number[][],
    },
    {
      id: 3,
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      colors: [[127, 255, 0], [50, 205, 50]] as number[][],
    },
  ];

  const stats = [
    { icon: Building2, value: "49+", label: "Projects Completed" },
    { icon: Award, value: "4", label: "Industry Awards" },
    { icon: Users, value: "10+", label: "Years Experience" },
  ];

  return (
    <div className="bg-dark">
      {/* Hero Section with Canvas Reveal Effect */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-dark z-0">
          <CanvasRevealEffect
            animationSpeed={2.5}
            containerClassName="bg-dark"
            colors={[[50, 205, 50], [127, 255, 0]]}
            dotSize={3}
            showGradient={true}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading text-white mb-6"
          >
            <span className="text-primary">Innovative</span> Architect
            <br />
            <span className="text-chartreuse">& Associates</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto font-body"
          >
            Building Tomorrow's Landmarks
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-gray-400 mb-12 max-w-4xl mx-auto font-body leading-relaxed"
          >
            With 10 years of architectural excellence in Shahdara, we transform visions into iconic structures.
            Specializing in Educational Spaces, Interior Architecture, and Hospitality Design.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/contact"
              className="bg-primary text-dark px-8 py-4 rounded-none font-body font-semibold hover:bg-chartreuse transition-all duration-300 uppercase tracking-wider inline-flex items-center gap-2"
            >
              Start Your Project
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/portfolio"
              className="border-2 border-primary text-primary px-8 py-4 rounded-none font-body font-semibold hover:bg-primary hover:text-dark transition-all duration-300 uppercase tracking-wider"
            >
              View Portfolio
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-dark-light py-16 border-y border-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <stat.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <div className="text-4xl font-heading text-chartreuse mb-2">{stat.value}</div>
                <div className="text-gray-300 font-body uppercase tracking-wider text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section with Cards */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-4">
              What We <span className="text-primary">Do</span>
            </h2>
            <p className="text-xl text-gray-400 font-body">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
                className="relative border border-primary/20 group cursor-pointer h-[400px] overflow-hidden"
              >
                <AnimatePresence>
                  {hoveredService === service.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-0"
                    >
                      <CanvasRevealEffect
                        animationSpeed={3}
                        containerClassName="bg-dark"
                        colors={service.colors}
                        dotSize={2}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="relative z-10 p-8 h-full flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-heading text-white mb-4 group-hover:text-chartreuse transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 font-body leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <Link
                    href="/services"
                    className="text-primary hover:text-chartreuse transition-colors inline-flex items-center gap-2 font-body font-semibold uppercase tracking-wider text-sm"
                  >
                    Learn More
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="text-primary hover:text-chartreuse transition-colors inline-flex items-center gap-2 font-body font-semibold uppercase tracking-wider"
            >
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-4">
              Why <span className="text-chartreuse">Choose Us?</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "10+ Years Experience",
                description: "Proven track record with 49+ successful projects across Shahdara and beyond.",
              },
              {
                title: "Award-Winning Design",
                description: "Recognized with 4 industry awards for design excellence and innovation.",
              },
              {
                title: "Expert Team",
                description: "4 dedicated professionals including 3 licensed architects working on your project.",
              },
              {
                title: "Client-Centric Approach",
                description: "Creating spaces that blend functionality with aesthetic appeal.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-4"
              >
                <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-heading text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 font-body leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-12">
              What Our <span className="text-primary">Clients Say</span>
            </h2>
            <blockquote className="text-2xl text-gray-300 font-body italic leading-relaxed mb-8">
              "Working with Innovative Architect & Associates was an exceptional experience. Their attention to detail
              and understanding of our vision resulted in a space that exceeded our expectations."
            </blockquote>
            <div className="text-chartreuse font-body font-semibold">
              Satisfied Client
            </div>
            <div className="text-gray-400 font-body text-sm">
              Residential Project, Shahdara
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-dark via-dark-light to-dark border-y border-primary/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-6">
              Ready to Start Your <span className="text-primary">Project?</span>
            </h2>
            <p className="text-xl text-gray-400 font-body mb-8">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="bg-primary text-dark px-8 py-4 rounded-none font-body font-semibold hover:bg-chartreuse transition-all duration-300 uppercase tracking-wider inline-flex items-center gap-2"
            >
              Schedule a Consultation
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
