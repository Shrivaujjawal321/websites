"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { ArrowRight, CheckCircle2, Building2, Home, Users, Award } from "lucide-react";

export default function HomePage() {
  return (
    <div className="pt-20">
      {/* Hero Section with Canvas Reveal */}
      <HeroSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Featured Projects */}
      <FeaturedProjects />

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}

function HeroSection() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      className="relative h-screen flex items-center justify-center overflow-hidden bg-navy"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-navy"
              colors={[
                [0, 0, 128],
                [25, 25, 112],
              ]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/40 to-navy/80" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6"
        >
          Modern Planning Studio
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-xl md:text-2xl lg:text-3xl text-light-100 mb-8 max-w-3xl mx-auto"
        >
          Innovative solutions for modern living challenges
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-body text-base md:text-lg text-light-200 mb-10 max-w-2xl mx-auto"
        >
          19 years of architectural excellence in Healthcare Architecture, Interior Architecture, Urban Planning, and Commercial Spaces
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-navy font-body font-semibold rounded-md hover:bg-light-100 transition-colors duration-200 gap-2"
          >
            View Our Work
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-body font-semibold rounded-md hover:bg-white/10 transition-colors duration-200"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise and innovation",
      icon: Building2,
    },
    {
      title: "Interior Architecture",
      description: "Transforming interior spaces with thoughtful design and meticulous execution",
      icon: Home,
    },
    {
      title: "Urban Planning",
      description: "Comprehensive urban planning solutions for sustainable development",
      icon: Users,
    },
    {
      title: "Commercial Spaces",
      description: "Creating functional and inspiring commercial environments",
      icon: Award,
    },
  ];

  return (
    <section className="py-24 bg-light-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-4">
            Our Services
          </h2>
          <p className="font-body text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive architectural solutions tailored to meet your unique requirements
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="w-16 h-16 bg-navy/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-navy transition-colors duration-300">
                <service.icon className="h-8 w-8 text-navy group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-navy mb-3">
                {service.title}
              </h3>
              <p className="font-body text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center justify-center px-8 py-4 bg-navy text-white font-body font-semibold rounded-md hover:bg-midnight transition-colors duration-200 gap-2"
          >
            View All Services
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { value: "78+", label: "Projects Completed" },
    { value: "19", label: "Years Experience" },
    { value: "14", label: "Team Members" },
    { value: "95%", label: "Client Satisfaction" },
  ];

  return (
    <section className="py-20 bg-midnight text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="font-heading text-4xl md:text-5xl font-bold mb-2">
                {stat.value}
              </div>
              <div className="font-body text-light-100 text-sm md:text-base">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const projects = [
    {
      title: "Commercial Excellence",
      category: "Commercial",
      year: "2024",
      description: "Modern commercial space with sustainable design principles",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    },
    {
      title: "Healthcare Innovation",
      category: "Healthcare",
      year: "2024",
      description: "State-of-the-art medical facility design",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
    },
    {
      title: "Urban Development",
      category: "Urban Planning",
      year: "2023",
      description: "Contemporary urban development with smart integration",
      image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-4">
            Featured Projects
          </h2>
          <p className="font-body text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our portfolio of award-winning architectural designs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 bg-white">
                <h3 className="font-heading text-xl font-semibold text-navy mb-2">
                  {project.title}
                </h3>
                <p className="font-body text-gray-600 text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 text-xs font-body bg-light-100 text-navy rounded-full">
                    {project.category}
                  </span>
                  <span className="px-3 py-1 text-xs font-body bg-navy text-white rounded-full">
                    {project.year}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center px-8 py-4 bg-navy text-white font-body font-semibold rounded-md hover:bg-midnight transition-colors duration-200 gap-2"
          >
            View All Projects
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-midnight to-navy opacity-50" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl md:text-5xl font-bold mb-6"
        >
          Ready to Start Your Project?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-body text-lg md:text-xl text-light-100 mb-10"
        >
          Let&apos;s collaborate to bring your architectural vision to life. Contact us today for a free consultation.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-navy font-body font-semibold rounded-md hover:bg-light-100 transition-colors duration-200 gap-2"
          >
            Schedule Consultation
            <ArrowRight className="h-5 w-5" />
          </Link>
          <a
            href="tel:+911132377609"
            className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-body font-semibold rounded-md hover:bg-white/10 transition-colors duration-200"
          >
            Call Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
