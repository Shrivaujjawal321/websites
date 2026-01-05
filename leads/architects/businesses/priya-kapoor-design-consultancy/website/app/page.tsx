"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Boxes } from "@/components/ui/background-boxes";
import { ArrowRight, Building2, Leaf, GraduationCap, TreePine } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Interior Architecture",
    description: "Expert interior architecture solutions for your project with meticulous attention to detail and innovative design.",
  },
  {
    icon: TreePine,
    title: "Landscape Architecture",
    description: "Creating harmonious outdoor spaces that blend natural beauty with functional design excellence.",
  },
  {
    icon: GraduationCap,
    title: "Educational Spaces",
    description: "Designing inspiring learning environments that foster creativity and academic excellence.",
  },
  {
    icon: Leaf,
    title: "Sustainable Architecture",
    description: "Eco-friendly architectural solutions that minimize environmental impact while maximizing aesthetics.",
  },
];

const projects = [
  {
    title: "Modern Residential Complex",
    category: "Residential",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    title: "Green Office Campus",
    category: "Commercial",
    year: "2024",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    title: "Educational Institute",
    category: "Educational",
    year: "2023",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
  },
];

const stats = [
  { value: "112+", label: "Projects Completed" },
  { value: "23", label: "Years Experience" },
  { value: "10", label: "Team Members" },
  { value: "95%", label: "Client Satisfaction" },
];

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-rifle-dark">
        <div className="absolute inset-0 w-full h-full bg-rifle-dark z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-stone-50 mb-6">
              Priya Kapoor Design Consultancy
            </h1>
            <p className="text-xl md:text-2xl text-stone-200 mb-8 max-w-3xl mx-auto">
              Transforming Spaces with Sustainable Green Architecture Design
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/portfolio">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-rifle-light text-stone-50 rounded-md font-medium hover:bg-rifle transition-colors flex items-center justify-center gap-2"
                >
                  View Projects
                  <ArrowRight size={20} />
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-transparent border-2 border-stone-50 text-stone-50 rounded-md font-medium hover:bg-stone-50 hover:text-rifle-dark transition-colors"
                >
                  Contact Us
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30"
        >
          <div className="w-6 h-10 border-2 border-stone-50 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1.5 h-1.5 bg-stone-50 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-rifle-dark mb-4">Our Services</h2>
            <p className="text-lg text-rifle-light max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group p-8 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-rifle-light/10"
              >
                <div className="w-16 h-16 bg-rifle-light/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-rifle group-hover:text-stone-50 transition-colors">
                  <service.icon size={32} />
                </div>
                <h3 className="text-xl font-heading text-rifle-dark mb-3">
                  {service.title}
                </h3>
                <p className="text-rifle-light">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-rifle text-stone-50 rounded-md font-medium hover:bg-rifle-dark transition-colors"
              >
                All Services
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-rifle-dark mb-4">Featured Projects</h2>
            <p className="text-lg text-rifle-light max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg mb-4 h-64">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-rifle-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-xl font-heading text-rifle-dark mb-2">
                  {project.title}
                </h3>
                <div className="flex items-center gap-3 text-sm text-rifle-light">
                  <span className="px-3 py-1 bg-rifle-light/10 rounded-full">
                    {project.category}
                  </span>
                  <span>{project.year}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/portfolio">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-rifle text-stone-50 rounded-md font-medium hover:bg-rifle-dark transition-colors flex items-center gap-2 mx-auto"
              >
                View All Projects
                <ArrowRight size={20} />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 animated-gradient text-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-heading mb-2">
                  {stat.value}
                </div>
                <div className="text-stone-200 text-lg">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-rifle-dark mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-rifle-light mb-8 max-w-2xl mx-auto">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-rifle text-stone-50 rounded-md font-medium hover:bg-rifle-dark transition-colors text-lg"
              >
                Schedule Consultation
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
