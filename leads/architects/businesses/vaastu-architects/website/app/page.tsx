"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { Boxes } from "@/components/ui/background-boxes";
import { ArrowRight, Building2, Hospital, Home } from "lucide-react";

const projects = [
  {
    title: "Modern Residence",
    category: "Residential",
    location: "Paschim Vihar",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    title: "Corporate Office",
    category: "Commercial",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    title: "Luxury Villa",
    category: "Residential",
    location: "Gurgaon",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
  },
];

const services = [
  {
    icon: Building2,
    title: "Hospitality Design",
    description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail.",
  },
  {
    icon: Hospital,
    title: "Healthcare Architecture",
    description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section with Vortex */}
      <section className="relative w-full h-screen overflow-hidden">
        <Vortex
          backgroundColor="#5A1010"
          rangeY={800}
          particleCount={500}
          baseHue={0}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white mb-6">
              Vaastu Architects
            </h1>
            <p className="text-xl md:text-2xl text-falu-200 mb-8 font-body">
              Designing Spaces That Inspire
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-primary hover:bg-falu-700 transition-all duration-300 rounded-lg text-white font-body font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                View Portfolio
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-primary transition-all duration-300 rounded-lg text-white font-body font-semibold"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* About Preview Section */}
      <section className="relative py-20 bg-primary overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
                About Vaastu Architects
              </h2>
              <p className="text-lg text-falu-200 mb-6 leading-relaxed">
                With 15 years of architectural excellence in Paschim Vihar, we transform visions into iconic structures.
                Specializing in Hospitality Design and Healthcare Architecture, we create spaces that inspire, function
                flawlessly, and stand the test of time.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-white hover:text-falu-300 transition-colors font-semibold group"
              >
                Learn More
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"
                alt="About Vaastu Architects"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section with Background Boxes */}
      <section className="relative py-20 bg-falu-950 overflow-hidden">
        <div className="absolute inset-0 w-full h-full bg-falu-950 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-30">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Featured Projects
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-primary-dark rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-heading font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-falu-200">
                    {project.category} • {project.location}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-falu-700 transition-all duration-300 rounded-lg text-white font-body font-semibold shadow-lg"
            >
              View All Projects
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Our Services
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-primary-dark p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-falu-700/30"
                >
                  <Icon className="w-12 h-12 text-falu-300 mb-4" />
                  <h3 className="text-2xl font-heading font-bold text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-falu-200 leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-white hover:text-falu-300 transition-colors font-semibold group"
            >
              View All Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-falu-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-falu-800 to-primary opacity-50" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-falu-200 mb-8">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary hover:bg-falu-100 transition-all duration-300 rounded-lg font-body font-semibold shadow-lg"
            >
              Get in Touch
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
